"use client";

import { useMemo, useState } from "react";

export default function Home() {
  const telefono = "51950767266";

  const modelosPorMarca: Record<string, string[]> = {
    Toyota: ["Agya", "Yaris", "Corolla", "Corolla Cross", "Camry", "Raize", "Rush", "RAV4", "Fortuner", "Hilux", "Hiace", "Land Cruiser Prado"],
    Kia: ["Picanto", "Rio", "Soluto", "Cerato", "K3", "K5", "Sonet", "Seltos", "Sportage", "Sorento", "Carnival"],
    Hyundai: ["Grand i10", "Accent", "Elantra", "Tucson", "Santa Fe", "Creta", "Venue", "Palisade", "H-1", "Staria"],
    Chevrolet: ["Spark", "Sail", "Aveo", "Onix", "Tracker", "Groove", "Captiva", "Equinox", "S10", "Colorado"],
    Nissan: ["March", "Versa", "Sentra", "Kicks", "Qashqai", "X-Trail", "Pathfinder", "Frontier", "NP300", "Urvan"],
    Suzuki: ["Alto", "S-Presso", "Celerio", "Swift", "Baleno", "Dzire", "Vitara", "Grand Vitara", "Jimny", "Ertiga"],
    Mitsubishi: ["Mirage", "Lancer", "ASX", "Eclipse Cross", "Outlander", "Montero", "Montero Sport", "L200", "Triton", "Xpander"],
    Mazda: ["Mazda 2", "Mazda 3", "Mazda 6", "CX-3", "CX-30", "CX-5", "CX-50", "CX-60", "CX-90", "BT-50"],
    Volkswagen: ["Gol", "Voyage", "Polo", "Virtus", "Vento", "Jetta", "Golf", "T-Cross", "Nivus", "Taos", "Tiguan", "Amarok"],
    Honda: ["Fit", "City", "Civic", "Accord", "HR-V", "BR-V", "WR-V", "CR-V", "Pilot"],
    Renault: ["Kwid", "Logan", "Sandero", "Stepway", "Duster", "Oroch", "Koleos", "Captur", "Kangoo", "Master"],
    Ford: ["Fiesta", "Focus", "Fusion", "EcoSport", "Territory", "Escape", "Explorer", "Everest", "Ranger", "F-150", "Mustang"],
    Changan: ["Alsvin", "CS15", "CS35 Plus", "CS55 Plus", "CS75 Plus", "UNI-T", "UNI-K", "Hunter", "New Van"],
    Chery: ["Arrizo 5", "Arrizo 6", "Tiggo 2", "Tiggo 4 Pro", "Tiggo 7 Pro", "Tiggo 8", "Tiggo 8 Pro", "Omoda 5"],
    JAC: ["JS2", "JS3", "JS4", "JS6", "JS8", "T6", "T8", "T9", "Sunray", "Refine"],
    DFSK: ["Glory 330", "Glory 370", "Glory 500", "Glory 560", "Glory 580", "C31", "C32", "C35", "C37"],
    Peugeot: ["206", "207", "208", "301", "308", "408", "2008", "3008", "5008", "Partner", "Expert", "Boxer"],
    BMW: ["Serie 1", "Serie 2", "Serie 3", "Serie 4", "Serie 5", "Serie 7", "X1", "X2", "X3", "X4", "X5", "X6", "X7"],
    Audi: ["A1", "A3", "A4", "A5", "A6", "A7", "A8", "Q2", "Q3", "Q5", "Q7", "Q8"],
    Mercedes: ["Clase A", "Clase C", "Clase E", "Clase S", "CLA", "GLA", "GLB", "GLC", "GLE", "GLS", "Sprinter"],
  };

  const categoriasFormulario = [
    "Exterior y carrocería",
    "Faros, luces y neblineros",
    "Espejos y componentes",
    "Manijas, logos y detalles exteriores",
    "Interior y accesorios",
    "Suspensión y frenos",
    "Producto especial por validar",
  ];

  const productosPorCategoria: Record<string, string[]> = {
    "Exterior y carrocería": [
      "Parachoques delantero",
      "Parachoques posterior",
      "Capot",
      "Guardafango derecho",
      "Guardafango izquierdo",
      "Parrilla delantera",
      "Parrilla deportiva",
      "Spoiler",
      "Molduras exteriores",
      "Kit exterior",
      "Radiador",
      "Parabrisas",
      "Luna lateral",
      "Luna posterior",
    ],
    "Faros, luces y neblineros": [
      "Faro delantero derecho",
      "Faro delantero izquierdo",
      "Juego de faros delanteros",
      "Faro posterior derecho",
      "Faro posterior izquierdo",
      "Juego de faros posteriores",
      "Neblinero derecho",
      "Neblinero izquierdo",
      "Juego de neblineros",
      "Tapa de neblinero",
      "Barra LED",
      "Focos LED",
    ],
    "Espejos y componentes": [
      "Espejo completo derecho",
      "Espejo completo izquierdo",
      "Juego de espejos",
      "Luna de espejo derecho",
      "Luna de espejo izquierdo",
      "Tapa de espejo derecha",
      "Tapa de espejo izquierda",
    ],
    "Manijas, logos y detalles exteriores": [
      "Manija exterior derecha",
      "Manija exterior izquierda",
      "Juego de manijas",
      "Logo delantero",
      "Logo posterior",
      "Emblema de marca",
      "Letras del modelo",
      "Accesorios cromados",
    ],
    "Interior y accesorios": [
      "Fundas de asiento",
      "Alfombras",
      "Parasol",
      "Cobertor para vehículo",
      "Consola interior",
      "Molduras interiores",
      "Organizador para vehículo",
      "Accesorio interior",
    ],
    "Suspensión y frenos": [
      "Amortiguador delantero",
      "Amortiguador posterior",
      "Juego de amortiguadores",
      "Pastillas de freno delanteras",
      "Pastillas de freno posteriores",
      "Discos de freno delanteros",
      "Discos de freno posteriores",
    ],
    "Producto especial por validar": [
      "Producto solicitado por foto",
      "Producto solicitado por código",
      "Producto solicitado por número de parte",
      "Repuesto no listado",
      "Accesorio no listado",
    ],
  };

  const lados = [
    "No aplica",
    "Derecho",
    "Izquierdo",
    "Delantero",
    "Posterior",
    "Delantero derecho",
    "Delantero izquierdo",
    "Posterior derecho",
    "Posterior izquierdo",
    "Superior",
    "Inferior",
    "Interior",
    "Exterior",
    "Juego completo",
  ];

  const tiposProducto = ["Original", "Alternativo", "Por validar"];

  const marcas = Object.keys(modelosPorMarca);

  const anios = useMemo(() => {
    const lista: string[] = [];
    for (let year = 2027; year >= 1990; year--) {
      lista.push(String(year));
    }
    lista.push("Antes de 1990");
    return lista;
  }, []);

  const [marca, setMarca] = useState("");
  const [modelo, setModelo] = useState("");
  const [anio, setAnio] = useState("");
  const [categoria, setCategoria] = useState("");
  const [producto, setProducto] = useState("");
  const [lado, setLado] = useState("");
  const [tipoProducto, setTipoProducto] = useState("");
  const [descripcion, setDescripcion] = useState("");
  const [nombreCliente, setNombreCliente] = useState("");
  const [telefonoCliente, setTelefonoCliente] = useState("");
  const [observaciones, setObservaciones] = useState("");
  const [fotoReferencia, setFotoReferencia] = useState("");

  const modelosDisponibles = marca ? modelosPorMarca[marca] || [] : [];
  const productosDisponibles = categoria ? productosPorCategoria[categoria] || [] : [];

  const formularioCompleto =
    marca &&
    modelo &&
    anio &&
    categoria &&
    producto &&
    lado &&
    tipoProducto;

  const limpiarDesdeMarca = (value: string) => {
    setMarca(value);
    setModelo("");
    setAnio("");
    setCategoria("");
    setProducto("");
    setLado("");
    setTipoProducto("");
    setDescripcion("");
    setNombreCliente("");
    setTelefonoCliente("");
    setObservaciones("");
    setFotoReferencia("");
  };

  const limpiarDesdeModelo = (value: string) => {
    setModelo(value);
    setAnio("");
    setCategoria("");
    setProducto("");
    setLado("");
    setTipoProducto("");
    setDescripcion("");
    setObservaciones("");
  };

  const limpiarDesdeAnio = (value: string) => {
    setAnio(value);
    setCategoria("");
    setProducto("");
    setLado("");
    setTipoProducto("");
    setDescripcion("");
    setObservaciones("");
  };

  const limpiarDesdeCategoria = (value: string) => {
    setCategoria(value);
    setProducto("");
    setLado("");
    setTipoProducto("");
    setDescripcion("");
    setObservaciones("");
  };

  const abrirWhatsApp = (mensaje: string) => {
    const texto = encodeURIComponent(mensaje);
    const esMovil =
      typeof navigator !== "undefined" &&
      /Android|iPhone|iPad|iPod/i.test(navigator.userAgent);

    if (esMovil) {
      window.location.href = `whatsapp://send?phone=${telefono}&text=${texto}`;
      return;
    }

    window.open(
      `https://web.whatsapp.com/send?phone=${telefono}&text=${texto}`,
      "_blank",
      "noopener,noreferrer"
    );
  };

  const mensajeSimple = () => {
    abrirWhatsApp("Necesito información sobre repuestos y accesorios en MALU IMPORT.");
  };

  const enviarCotizacion = () => {
    if (!formularioCompleto) {
      alert("Completa marca, modelo, año, categoría, producto, lado y tipo de producto antes de enviar la cotización.");
      return;
    }

    const mensaje = `Solicitud de cotización - MALU IMPORT

👤 Nombre del cliente: ${nombreCliente || "No indicado"}
📱 Teléfono de contacto: ${telefonoCliente || "No indicado"}
🚗 Marca del vehículo: ${marca}
🚘 Modelo del vehículo: ${modelo}
📅 Año del vehículo: ${anio}
📦 Categoría del producto: ${categoria}
🧩 Producto específico: ${producto}
📍 Lado y ubicación: ${lado}
✅ Tipo de producto: ${tipoProducto}
📝 Descripción adicional: ${descripcion || "Sin descripción adicional"}
📷 Foto de referencia: ${fotoReferencia || "No adjuntada. La enviaré por WhatsApp si es necesario."}
💬 Observaciones: ${observaciones || "Sin observaciones"}

Por favor, indíqueme precio, disponibilidad y tiempo de entrega.`;

    abrirWhatsApp(mensaje);
  };

  return (
    <main className="min-h-screen bg-[#061124] text-white overflow-hidden font-sans">
      {/* HEADER */}
      <header className="fixed top-0 left-0 w-full z-50 bg-[#061124]/90 backdrop-blur-xl border-b border-white/10">
        <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
          <a href="#inicio" className="flex items-center gap-3">
            <img
              src="/logo-malu-import.jpg"
              alt="MALU IMPORT"
              className="w-28 md:w-36 h-auto object-contain bg-white/90 rounded-xl p-2"
            />
          </a>

          <nav className="hidden md:flex gap-8 font-bold text-sm">
            <a href="#inicio" className="hover:text-[#d4a12a] transition-all">Inicio</a>
            <a href="#servicios" className="hover:text-[#d4a12a] transition-all">Servicios</a>
            <a href="#cotizador" className="hover:text-[#d4a12a] transition-all">Cotizador</a>
            <a href="#contacto" className="hover:text-[#d4a12a] transition-all">Contacto</a>
          </nav>

          <a
            href="#cotizador"
            className="bg-[#d4a12a] hover:bg-[#e0b13d] text-black font-black px-6 py-3 rounded-xl transition-all hover:scale-105"
          >
            Cotizar
          </a>
        </div>
      </header>

      {/* HERO */}
      <section
        id="inicio"
        className="relative min-h-screen flex items-center overflow-hidden"
        style={{
          backgroundImage: "url('/banner-malu.jpg')",
          backgroundSize: "cover",
          backgroundPosition: "center",
          backgroundRepeat: "no-repeat",
        }}
      >
        <div className="absolute inset-0 bg-gradient-to-r from-[#061124]/95 via-[#061124]/75 to-black/20"></div>

        <div className="relative z-10 max-w-7xl mx-auto px-8 md:px-20 pt-32 pb-20 w-full">
          <div className="max-w-4xl">
            <div className="mb-8">
              <img
                src="/logo-malu-import.jpg"
                alt="MALU IMPORT"
                className="w-64 md:w-[420px] h-auto object-contain bg-white/90 rounded-3xl p-5 shadow-[0_20px_60px_rgba(0,0,0,0.45)]"
              />
            </div>

            <span className="inline-block bg-white/10 border border-[#d4a12a]/40 text-[#f5d27a] px-6 py-3 rounded-full font-bold backdrop-blur-md">
              Cotización de repuestos automotrices
            </span>

            <h1 className="mt-8 text-5xl md:text-8xl font-black leading-tight text-white drop-shadow-2xl">
              MALU IMPORT
              <br />
              <span className="text-[#d4a12a] drop-shadow-xl">
                repuestos y accesorios.
              </span>
            </h1>

            <p className="mt-8 text-xl md:text-2xl text-slate-200 leading-relaxed max-w-3xl">
              Te ayudamos a encontrar repuestos y accesorios para tu vehículo
              con atención directa, cotización rápida y asesoría personalizada.
            </p>

            <div className="mt-10 flex flex-wrap gap-5">
              <a
                href="#cotizador"
                className="bg-[#d4a12a] hover:bg-[#e0b13d] text-black font-black px-10 py-5 rounded-2xl transition-all text-lg shadow-[0_15px_40px_rgba(212,161,42,0.45)] hover:scale-105"
              >
                COTIZAR AHORA
              </a>

              <a
                href="#servicios"
                className="border-2 border-white/40 text-white font-black px-10 py-5 rounded-2xl hover:bg-white hover:text-[#061124] transition-all text-lg"
              >
                VER SERVICIOS
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* SERVICIOS */}
      <section id="servicios" className="py-24 px-6 bg-white text-[#061124]">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-20">
            <p className="text-[#d4a12a] font-black tracking-[4px] mb-4">
              SERVICIOS
            </p>

            <h2 className="text-5xl md:text-6xl font-black">
              Soluciones rápidas para tu vehículo
            </h2>

            <p className="mt-5 text-xl text-slate-600">
              Cotizamos repuestos y accesorios con atención personalizada.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-10">
            <div className="bg-[#061124] text-white p-10 rounded-3xl shadow-2xl">
              <h3 className="text-3xl font-black mb-5">Repuestos</h3>
              <p className="text-lg text-slate-300 leading-relaxed">
                Buscamos repuestos para diferentes marcas, modelos y años de vehículo.
              </p>
            </div>

            <div className="bg-[#d4a12a] text-black p-10 rounded-3xl shadow-2xl">
              <h3 className="text-3xl font-black mb-5">Accesorios</h3>
              <p className="text-lg leading-relaxed">
                Cotizamos accesorios interiores, exteriores y detalles especiales.
              </p>
            </div>

            <div className="bg-[#061124] text-white p-10 rounded-3xl shadow-2xl">
              <h3 className="text-3xl font-black mb-5">Atención directa</h3>
              <p className="text-lg text-slate-300 leading-relaxed">
                Recibe atención por WhatsApp con precio, disponibilidad y tiempo de entrega.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* COTIZADOR */}
      <section id="cotizador" className="py-24 px-6 bg-slate-100 text-[#061124]">
        <div className="max-w-7xl mx-auto grid lg:grid-cols-[0.85fr_1.15fr] gap-12 items-start">
          <div>
            <p className="text-[#d4a12a] font-black tracking-[4px] mb-4">
              COTIZADOR
            </p>

            <h2 className="text-5xl md:text-6xl font-black leading-tight">
              Completa los datos
              <span className="block text-[#d4a12a]">y cotiza por WhatsApp.</span>
            </h2>

            <p className="mt-6 text-xl text-slate-700 leading-relaxed">
              El formulario enviará tu solicitud ordenada directamente al WhatsApp de MALU IMPORT.
            </p>

            <div className="mt-8 rounded-3xl bg-white border border-slate-200 p-6 shadow-xl">
              <h3 className="font-black text-xl mb-3">Campos obligatorios</h3>
              <p className="text-slate-600">
                Solo son obligatorios: marca, modelo, año, categoría, producto, lado y tipo de producto.
              </p>
            </div>
          </div>

          <div className="bg-white border border-slate-200 rounded-[36px] p-7 md:p-10 shadow-[0_30px_100px_rgba(6,17,36,0.12)]">
            <h2 className="text-4xl font-black mb-3">
              Formulario de cotización
            </h2>

            <p className="text-slate-500 mb-8">
              Llena cada campo obligatorio antes de enviar tu cotización.
            </p>

            <div className="space-y-6">
              <div>
                <label className="block font-black mb-2">Campo 1: Marca del vehículo</label>
                <select
                  value={marca}
                  onChange={(e) => limpiarDesdeMarca(e.target.value)}
                  className="w-full bg-slate-50 border border-slate-200 rounded-2xl px-5 py-4 outline-none focus:border-[#d4a12a]"
                >
                  <option value="">Selecciona una marca</option>
                  {marcas.map((item) => (
                    <option key={item} value={item}>{item}</option>
                  ))}
                </select>
              </div>

              {marca && (
                <div>
                  <label className="block font-black mb-2">Campo 2: Modelo del vehículo</label>
                  <select
                    value={modelo}
                    onChange={(e) => limpiarDesdeModelo(e.target.value)}
                    className="w-full bg-slate-50 border border-slate-200 rounded-2xl px-5 py-4 outline-none focus:border-[#d4a12a]"
                  >
                    <option value="">Selecciona un modelo de {marca}</option>
                    {modelosDisponibles.map((item) => (
                      <option key={item} value={item}>{item}</option>
                    ))}
                  </select>
                </div>
              )}

              {modelo && (
                <div>
                  <label className="block font-black mb-2">Campo 3: Año del vehículo</label>
                  <select
                    value={anio}
                    onChange={(e) => limpiarDesdeAnio(e.target.value)}
                    className="w-full bg-slate-50 border border-slate-200 rounded-2xl px-5 py-4 outline-none focus:border-[#d4a12a]"
                  >
                    <option value="">Selecciona el año</option>
                    {anios.map((item) => (
                      <option key={item} value={item}>{item}</option>
                    ))}
                  </select>
                </div>
              )}

              {anio && (
                <div>
                  <label className="block font-black mb-2">Campo 4: Categoría del producto</label>
                  <select
                    value={categoria}
                    onChange={(e) => limpiarDesdeCategoria(e.target.value)}
                    className="w-full bg-slate-50 border border-slate-200 rounded-2xl px-5 py-4 outline-none focus:border-[#d4a12a]"
                  >
                    <option value="">Selecciona una categoría</option>
                    {categoriasFormulario.map((item) => (
                      <option key={item} value={item}>{item}</option>
                    ))}
                  </select>
                </div>
              )}

              {categoria && (
                <div>
                  <label className="block font-black mb-2">Campo 5: Producto específico</label>
                  <select
                    value={producto}
                    onChange={(e) => setProducto(e.target.value)}
                    className="w-full bg-slate-50 border border-slate-200 rounded-2xl px-5 py-4 outline-none focus:border-[#d4a12a]"
                  >
                    <option value="">Selecciona el producto</option>
                    {productosDisponibles.map((item) => (
                      <option key={item} value={item}>{item}</option>
                    ))}
                  </select>
                </div>
              )}

              {producto && (
                <div>
                  <label className="block font-black mb-2">Campo 6: Lado y ubicación</label>
                  <select
                    value={lado}
                    onChange={(e) => setLado(e.target.value)}
                    className="w-full bg-slate-50 border border-slate-200 rounded-2xl px-5 py-4 outline-none focus:border-[#d4a12a]"
                  >
                    <option value="">Selecciona lado o ubicación</option>
                    {lados.map((item) => (
                      <option key={item} value={item}>{item}</option>
                    ))}
                  </select>
                </div>
              )}

              {lado && (
                <div>
                  <label className="block font-black mb-2">Campo 7: Tipo de producto</label>
                  <select
                    value={tipoProducto}
                    onChange={(e) => setTipoProducto(e.target.value)}
                    className="w-full bg-slate-50 border border-slate-200 rounded-2xl px-5 py-4 outline-none focus:border-[#d4a12a]"
                  >
                    <option value="">Selecciona tipo de producto</option>
                    {tiposProducto.map((item) => (
                      <option key={item} value={item}>{item}</option>
                    ))}
                  </select>
                </div>
              )}

              {tipoProducto && (
                <>
                  <div>
                    <label className="block font-black mb-2">Campo 8: Descripción adicional opcional</label>
                    <textarea
                      value={descripcion}
                      onChange={(e) => setDescripcion(e.target.value)}
                      placeholder="Opcional: color, versión, código de pieza, medida o característica especial."
                      className="w-full min-h-[120px] bg-slate-50 border border-slate-200 rounded-2xl px-5 py-4 outline-none focus:border-[#d4a12a]"
                    />
                  </div>

                  <div>
                    <label className="block font-black mb-2">Foto de referencia opcional</label>
                    <input
                      type="file"
                      accept="image/*"
                      onChange={(e) => setFotoReferencia(e.target.files?.[0]?.name || "")}
                      className="w-full bg-slate-50 border border-slate-200 rounded-2xl px-5 py-4 outline-none focus:border-[#d4a12a]"
                    />
                    <p className="text-sm text-slate-500 mt-2">
                      La foto no se adjunta automáticamente al link; el mensaje indicará que será enviada por WhatsApp.
                    </p>
                  </div>

                  <div className="grid md:grid-cols-2 gap-5">
                    <div>
                      <label className="block font-black mb-2">Nombre del cliente opcional</label>
                      <input
                        value={nombreCliente}
                        onChange={(e) => setNombreCliente(e.target.value)}
                        placeholder="Pon tu nombre aquí"
                        className="w-full bg-slate-50 border border-slate-200 rounded-2xl px-5 py-4 outline-none focus:border-[#d4a12a]"
                      />
                    </div>

                    <div>
                      <label className="block font-black mb-2">Teléfono del cliente opcional</label>
                      <input
                        value={telefonoCliente}
                        onChange={(e) => setTelefonoCliente(e.target.value)}
                        placeholder="Pon tu número aquí"
                        className="w-full bg-slate-50 border border-slate-200 rounded-2xl px-5 py-4 outline-none focus:border-[#d4a12a]"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block font-black mb-2">Observaciones opcionales</label>
                    <textarea
                      value={observaciones}
                      onChange={(e) => setObservaciones(e.target.value)}
                      placeholder="Opcional. Detalles adicionales o indicaciones de entrega."
                      className="w-full min-h-[100px] bg-slate-50 border border-slate-200 rounded-2xl px-5 py-4 outline-none focus:border-[#d4a12a]"
                    />
                  </div>
                </>
              )}

              {tipoProducto && (
                <button
                  onClick={enviarCotizacion}
                  className={`w-full rounded-3xl py-5 font-black text-xl transition-all ${
                    formularioCompleto
                      ? "bg-green-500 hover:bg-green-400 text-white hover:scale-105"
                      : "bg-slate-300 text-slate-600 cursor-not-allowed"
                  }`}
                >
                  Enviar cotización por WhatsApp
                </button>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* CONTACTO */}
      <section id="contacto" className="py-24 px-6 bg-[#061124] text-white">
        <div className="max-w-5xl mx-auto text-center">
          <h2 className="text-5xl md:text-6xl font-black">
            ¿Necesitas ayuda?
          </h2>

          <p className="mt-6 text-xl text-slate-300">
            Escríbenos por WhatsApp y solicita el repuesto o accesorio que necesitas.
          </p>

          <button
            onClick={mensajeSimple}
            className="mt-10 bg-green-500 hover:bg-green-400 text-white font-black px-12 py-5 rounded-3xl text-xl transition-all hover:scale-105"
          >
            Enviar mensaje por WhatsApp
          </button>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="bg-[#030814] text-slate-300 py-10 px-6 text-center border-t border-white/10">
        <img
          src="/logo-malu-import.jpg"
          alt="MALU IMPORT"
          className="w-40 h-auto object-contain mx-auto mb-5 bg-white/90 rounded-2xl p-3"
        />

        <p className="text-lg">
          © 2026 MALU IMPORT | Todos los derechos reservados
        </p>

        <p className="mt-3 text-slate-400">
          Trujillo - Perú
        </p>
      </footer>

      {/* BOTÓN WHATSAPP FLOTANTE */}
      <button
        onClick={mensajeSimple}
        className="fixed bottom-8 right-8 bg-green-500 hover:bg-green-600 text-white w-20 h-20 rounded-full shadow-2xl text-4xl transition-all hover:scale-110"
      >
        ☎
      </button>
    </main>
  );
}
