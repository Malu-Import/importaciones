'use client';

import { useMemo, useState } from 'react';

export default function Home() {
  const telefono = '51950767266';

  const modelosPorMarca: Record<string, string[]> = {
    Toyota: [
      'Agya',
      'Yaris',
      'Yaris Cross',
      'Corolla',
      'Corolla Cross',
      'Camry',
      'Prius',
      'Raize',
      'Rush',
      'RAV4',
      'Avanza',
      'Fortuner',
      'Hilux',
      'Hiace',
      'Coaster',
      '4Runner',
      'Land Cruiser Prado',
      'Land Cruiser 300',
      'FJ Cruiser',
      'Etios',
      'Tercel',
    ],
    Kia: [
      'Picanto',
      'Rio',
      'Soluto',
      'Cerato',
      'K3',
      'K3 Cross',
      'K4',
      'K5',
      'Stonic',
      'Sonet',
      'Seltos',
      'Sportage',
      'Sorento',
      'Carens',
      'Carnival',
      'Niro',
      'EV5',
      'EV6',
      'EV9',
    ],
    Hyundai: [
      'Grand i10',
      'Grand i10 Sedán',
      'i10',
      'i20',
      'Accent',
      'Elantra',
      'Sonata',
      'Venue',
      'Creta',
      'Creta Grand',
      'Tucson',
      'Santa Fe',
      'Palisade',
      'Kona',
      'Ioniq',
      'Ioniq 5',
      'Staria',
      'H-1',
      'H-100',
      'Porter',
      'County',
    ],
    Changan: [
      'Alsvin',
      'CS15',
      'CS35 Plus',
      'CS35 Max',
      'CS55 Plus',
      'CS75 Plus',
      'CS95',
      'UNI-T',
      'UNI-K',
      'X7 Plus',
      'F70',
      'Hunter',
      'Honor S',
      'New Van',
      'Grand Supervan',
      'Deepal S07',
      'Deepal S05',
    ],
    Chevrolet: [
      'Spark',
      'Sail',
      'Aveo',
      'Onix',
      'Prisma',
      'Cobalt',
      'Cruze',
      'Tracker',
      'Groove',
      'Captiva',
      'Equinox',
      'Trailblazer',
      'Tahoe',
      'Suburban',
      'Orlando',
      'N300',
      'S10',
      'Colorado',
      'Silverado',
      'Montana',
      'Camaro',
    ],
    Jetour: [
      'X50',
      'X70',
      'X70 Plus',
      'X70S',
      'X90',
      'X90 Plus',
      'X95',
      'Dashing',
      'Traveller',
      'T2',
    ],
    Ford: [
      'Fiesta',
      'Focus',
      'Fusion',
      'EcoSport',
      'Territory',
      'Escape',
      'Edge',
      'Explorer',
      'Everest',
      'Bronco Sport',
      'Bronco',
      'Ranger',
      'Maverick',
      'F-150',
      'Mustang',
      'Transit',
    ],
    Geely: [
      'GX3 Pro',
      'Emgrand',
      'Coolray',
      'Azkarra',
      'Okavango',
      'Monjaro',
      'Tugella',
      'Geometry C',
      'Geometry E',
      'EX5',
    ],
    JAC: [
      'JS2',
      'JS3',
      'JS4',
      'JS6',
      'JS8',
      'JS8 Pro',
      'T6',
      'T8',
      'T8 Pro',
      'T9',
      'X200',
      'Sunray',
      'Refine',
      'Nueva Refine',
      'e30X',
      'E-JS4',
    ],
    DFSK: [
      'Glory 330',
      'Glory 370',
      'Glory 500',
      'Glory 560',
      'Glory 580',
      'Glory 600',
      'C31',
      'C32',
      'C35',
      'C37',
      'K01',
      'K02',
      'K05',
      'D1',
      'Seres 3',
    ],
    Nissan: [
      'March',
      'Versa',
      'Sentra',
      'Altima',
      'Tiida',
      'Sunny',
      'Kicks',
      'Juke',
      'Qashqai',
      'X-Trail',
      'Pathfinder',
      'Murano',
      'Patrol',
      'Frontier',
      'NP300',
      'Navara',
      'Titan',
      'Urvan',
    ],
    Suzuki: [
      'Alto K10',
      'S-Presso',
      'Celerio',
      'Swift',
      'Baleno',
      'Dzire',
      'Ciaz',
      'Vitara',
      'Grand Vitara',
      'S-Cross',
      'Jimny',
      'Ertiga',
      'XL7',
      'APV Van',
      'APV Furgón',
    ],
    Mitsubishi: [
      'Mirage',
      'Lancer',
      'ASX',
      'Eclipse Cross',
      'Outlander',
      'Outlander PHEV',
      'Montero',
      'Montero Sport',
      'Pajero',
      'L200',
      'Triton',
      'Xpander',
    ],
    Chery: [
      'Arrizo 3',
      'Arrizo 5',
      'Arrizo 6',
      'Arrizo 8',
      'Tiggo 2',
      'Tiggo 2 Pro',
      'Tiggo 3',
      'Tiggo 4 Pro',
      'Tiggo 7 Pro',
      'Tiggo 8',
      'Tiggo 8 Pro',
      'Tiggo 8 Pro Max',
      'Tiggo 9',
      'Omoda 5',
    ],
    'Great Wall': [
      'Wingle 5',
      'Wingle 7',
      'Poer',
      'Poer Mecánica',
      'Poer Automática',
      'Poer 2.4 AT',
      'Cannon',
      'Deer',
    ],
    Mazda: [
      'Mazda 2',
      'Mazda 3 Sedán',
      'Mazda 3 Hatchback',
      'Mazda 6',
      'CX-3',
      'CX-30',
      'CX-5',
      'CX-50',
      'CX-60',
      'CX-90',
      'MX-5',
      'BT-50',
    ],
    Volkswagen: [
      'Gol',
      'Voyage',
      'Polo',
      'Virtus',
      'Vento',
      'Jetta',
      'Bora',
      'Passat',
      'Golf',
      'T-Cross',
      'Nivus',
      'Taos',
      'Tiguan',
      'Teramont',
      'Amarok',
      'Saveiro',
      'Tera',
      'Beetle',
    ],
    Honda: [
      'Fit',
      'City',
      'Civic',
      'Accord',
      'HR-V',
      'BR-V',
      'WR-V',
      'CR-V',
      'Pilot',
      'Odyssey',
      'Ridgeline',
    ],
    Renault: [
      'Kwid',
      'Logan',
      'Sandero',
      'Stepway',
      'Duster',
      'Oroch',
      'Koleos',
      'Kardian',
      'Captur',
      'Clio',
      'Megane',
      'Kangoo',
      'Master Furgón',
      'Master Minibus',
    ],
    BYD: [
      'Dolphin',
      'Dolphin Mini',
      'Seagull',
      'Seal',
      'Sealion 6',
      'Sealion 7',
      'Song Plus',
      'Song Pro',
      'Yuan Plus',
      'Atto 3',
      'Tang',
      'Han',
      'Qin Plus',
      'D1',
    ],
    MG: [
      'MG3',
      'MG4',
      'MG5',
      'MG6',
      'ZS',
      'ZS EV',
      'HS',
      'RX5',
      'RX8',
      'One',
      'Marvel R',
      'Cyberster',
    ],
    Jeep: [
      'Renegade',
      'Compass',
      'Cherokee',
      'Grand Cherokee',
      'Wrangler',
      'Gladiator',
      'Commander',
      'Avenger',
    ],
    Fiat: [
      'Mobi',
      'Argo',
      'Cronos',
      'Pulse',
      'Fastback',
      'Strada',
      'Toro',
      'Fiorino',
      'Ducato',
      'Uno',
      'Palio',
      'Siena',
      '500',
      'Punto',
    ],
    Peugeot: [
      '206',
      '207',
      '208',
      '301',
      '308',
      '408',
      '2008',
      '3008',
      '5008',
      'Partner',
      'Expert',
      'Boxer',
      'Landtrek',
    ],
    Citroën: [
      'C3',
      'C4',
      'C4 Cactus',
      'C5 Aircross',
      'Berlingo',
      'Jumpy',
      'Jumper',
      'C-Elysée',
    ],
    Haval: [
      'Jolion',
      'Jolion Pro',
      'H6',
      'H6 Hybrid',
      'H6 GT',
      'H7',
      'H9',
      'Dargo',
      'Tank 300',
    ],
    Subaru: [
      'Impreza',
      'Legacy',
      'WRX',
      'BRZ',
      'XV',
      'Crosstrek',
      'Forester',
      'Outback',
      'Ascent',
      'Tribeca',
    ],
    'Mercedes-Benz': [
      'Clase A',
      'Clase B',
      'Clase C',
      'Clase E',
      'Clase S',
      'CLA',
      'CLS',
      'GLA',
      'GLB',
      'GLC',
      'GLE',
      'GLS',
      'Clase G',
      'Clase V',
      'Sprinter',
      'EQB',
      'EQC',
      'EQE',
      'EQS',
      'AMG GT',
    ],
    BMW: [
      'Serie 1',
      'Serie 2',
      'Serie 3',
      'Serie 4',
      'Serie 5',
      'Serie 7',
      'Serie 8',
      'X1',
      'X2',
      'X3',
      'X4',
      'X5',
      'X6',
      'X7',
      'Z4',
      'i3',
      'i4',
      'i5',
      'i7',
      'iX1',
      'iX3',
      'iX',
    ],
    Audi: [
      'A1 Sportback',
      'A3 Sedán',
      'A3 Sportback',
      'A4',
      'A5',
      'A6',
      'A7 Sportback',
      'A8',
      'Q2',
      'Q3',
      'Q5',
      'Q7',
      'Q8',
      'e-tron',
      'Q4 e-tron',
      'TT',
      'R8',
    ],
    Lexus: [
      'CT',
      'IS',
      'ES',
      'GS',
      'LS',
      'UX',
      'NX',
      'RX',
      'GX',
      'LX',
      'LM',
      'RC',
      'LC',
      'RZ',
    ],
    Volvo: [
      'S60',
      'S90',
      'V60',
      'V90',
      'XC40',
      'XC60',
      'XC90',
      'C40',
      'EX30',
      'EX40',
      'EX90',
    ],
  };

  const categoriasFormulario = [
    'Exterior y carrocería',
    'Faros, luces y neblineros',
    'Espejos y componentes',
    'Manijas, logos y detalles exteriores',
    'Interior y accesorios',
    'Suspensión y frenos bajo pedido',
    'Importación especial validada',
  ];

  const productosPorCategoria: Record<string, string[]> = {
    'Exterior y carrocería': [
      'Parachoques delantero',
      'Parachoques posterior',
      'Capot',
      'Puerta delantera derecha',
      'Puerta delantera izquierda',
      'Puerta posterior derecha',
      'Puerta posterior izquierda',
      'Parrilla delantera',
      'Parrilla deportiva / especial',
      'Guardafangos plástico / cubreguardafango',
      'Deflectores de ventana',
      'Protector de parachoque',
      'Spoiler',
      'Kit exterior completo',
      'Parabrisas',
      'Luna lateral',
      'Luna posterior',
      'Radiador completo',
    ],
    'Faros, luces y neblineros': [
      'Faro delantero derecho',
      'Faro delantero izquierdo',
      'Juego de faros delanteros',
      'Faro posterior derecho',
      'Faro posterior izquierdo',
      'Juego de faros posteriores',
      'Neblinero derecho',
      'Neblinero izquierdo',
      'Juego de neblineros',
      'Tapa de neblinero derecha',
      'Tapa de neblinero izquierda',
      'Juego de tapas de neblinero',
      'Barra LED',
      'Tira LED',
      'Juego de luces LED delanteras',
      'Focos LED para faros',
      'Faros deportivos / especiales',
    ],
    'Espejos y componentes': [
      'Espejo completo derecho',
      'Espejo completo izquierdo',
      'Juego de espejos completos',
      'Luna de espejo derecho',
      'Luna de espejo izquierdo',
      'Juego de lunas de espejo',
      'Tapa de espejo derecha',
      'Tapa de espejo izquierda',
      'Juego de tapas de espejo',
    ],
    'Manijas, logos y detalles exteriores': [
      'Juego completo de manijas exteriores',
      'Emblema de marca',
      'Logo delantero',
      'Logo posterior',
      'Letras / insignias del modelo',
      'Accesorios cromados exteriores',
      'Molduras exteriores',
      'Detalles deportivos exteriores',
    ],
    'Interior y accesorios': [
      'Fundas de asiento',
      'Cobertores completos de interior',
      'Cubierta exterior para vehículo',
      'Parasol tipo sombrilla',
      'Alfombras completas',
      'Rejillas de aire',
      'Molduras interiores grandes',
      'Consola interior',
      'Accesorios estéticos interiores',
      'Organizadores premium para vehículo',
    ],
    'Suspensión y frenos bajo pedido': [
      'Juego de amortiguadores delanteros',
      'Juego de amortiguadores posteriores',
      'Juego completo de amortiguadores',
      'Juego de pastillas de freno delanteras',
      'Juego de pastillas de freno posteriores',
      'Discos de freno delanteros por juego',
      'Discos de freno posteriores por juego',
    ],
    'Importación especial validada': [
      'Pieza exterior especial no listada',
      'Faro especial no listado',
      'Parrilla especial no listada',
      'Accesorio exterior premium',
      'Pieza con código específico',
      'Producto solicitado por foto',
      'Producto solicitado por número de parte',
      'Repuesto sujeto a validación técnica',
    ],
  };

  const anios = useMemo(() => {
    const lista: string[] = [];
    for (let year = 2027; year >= 1990; year--) lista.push(String(year));
    lista.push('Antes de 1990');
    return lista;
  }, []);

  const lados = [
    'No aplica',
    'Delantero',
    'Posterior',
    'Derecho',
    'Izquierdo',
    'Delantero derecho',
    'Delantero izquierdo',
    'Posterior derecho',
    'Posterior izquierdo',
    'Superior',
    'Inferior',
    'Interior',
    'Exterior',
    'Juego completo',
  ];

  const tiposProducto = ['Original', 'Alternativo'];
  const marcas = Object.keys(modelosPorMarca);

  const categoriasVisuales = [
    [
      'Inyección',
      'https://images.unsplash.com/photo-1486262715619-67b85e0b08d3?q=80&w=1400',
    ],
    [
      'Suspensión',
      'https://images.unsplash.com/photo-1517524008697-84bbe3c3fd98?q=80&w=1400',
    ],
    [
      'Dirección',
      'https://images.unsplash.com/photo-1503376780353-7e6692767b70?q=80&w=1400',
    ],
    [
      'Eléctricos',
      'https://images.unsplash.com/photo-1581092918056-0c4c3acd3789?q=80&w=1400',
    ],
    [
      'Electrónicos',
      'https://images.unsplash.com/photo-1518770660439-4636190af475?q=80&w=1400',
    ],
    [
      'Carrocería',
      'https://images.unsplash.com/photo-1493238792000-8113da705763?q=80&w=1400',
    ],
    [
      'Frenos',
      'https://images.unsplash.com/photo-1599256872237-5dcc0fbe9668?q=80&w=1400',
    ],
    [
      'Embrague',
      'https://images.unsplash.com/photo-1503376780353-7e6692767b70?q=80&w=1400',
    ],
    [
      'Refrigeración',
      'https://images.unsplash.com/photo-1486262715619-67b85e0b08d3?q=80&w=1400',
    ],
    [
      'Lubricantes y aditivos',
      'https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?q=80&w=1400',
    ],
    [
      'Accesorios',
      'https://images.unsplash.com/photo-1502877338535-766e1452684a?q=80&w=1400',
    ],
    [
      'Importaciones especiales',
      'https://images.unsplash.com/photo-1586528116493-6f7e58f6e85b?q=80&w=1400',
    ],
  ];

  const beneficios = [
    'Atención personalizada',
    'Cotización rápida',
    'Importaciones bajo pedido',
    'Repuestos y accesorios de calidad',
    'Asesoría directa',
    'Confianza y compromiso',
  ];

  const marcasAliadas = [
    'Toyota',
    'Kia',
    'Hyundai',
    'Changan',
    'Chevrolet',
    'Ford',
    'Nissan',
    'Suzuki',
    'Mitsubishi',
    'Chery',
    'Mazda',
    'Volkswagen',
    'Honda',
    'Renault',
    'BYD',
    'MG',
    'Jeep',
    'BMW',
    'Audi',
    'Lexus',
    'Volvo',
    'Mercedes-Benz',
    'Peugeot',
    'Subaru',
  ];

  const [marca, setMarca] = useState('');
  const [modelo, setModelo] = useState('');
  const [anio, setAnio] = useState('');
  const [categoria, setCategoria] = useState('');
  const [producto, setProducto] = useState('');
  const [lado, setLado] = useState('');
  const [tipoProducto, setTipoProducto] = useState('');
  const [nombreCliente, setNombreCliente] = useState('');
  const [telefonoCliente, setTelefonoCliente] = useState('');
  const [descripcion, setDescripcion] = useState('');
  const [fotoReferencia, setFotoReferencia] = useState('');
  const [observaciones, setObservaciones] = useState('');

  const modelosDisponibles = marca ? modelosPorMarca[marca] || [] : [];
  const productosDisponibles = categoria
    ? productosPorCategoria[categoria] || []
    : [];

  const resetDesdeMarca = (value: string) => {
    setMarca(value);
    setModelo('');
    setAnio('');
    setCategoria('');
    setProducto('');
    setLado('');
    setTipoProducto('');
    setDescripcion('');
    setFotoReferencia('');
    setObservaciones('');
  };

  const resetDesdeModelo = (value: string) => {
    setModelo(value);
    setAnio('');
    setCategoria('');
    setProducto('');
    setLado('');
    setTipoProducto('');
    setDescripcion('');
    setFotoReferencia('');
    setObservaciones('');
  };

  const resetDesdeAnio = (value: string) => {
    setAnio(value);
    setCategoria('');
    setProducto('');
    setLado('');
    setTipoProducto('');
    setDescripcion('');
    setFotoReferencia('');
    setObservaciones('');
  };

  const resetDesdeCategoria = (value: string) => {
    setCategoria(value);
    setProducto('');
    setLado('');
    setTipoProducto('');
    setDescripcion('');
    setFotoReferencia('');
    setObservaciones('');
  };

  const resetDesdeProducto = (value: string) => {
    setProducto(value);
    setLado('');
    setTipoProducto('');
    setDescripcion('');
    setFotoReferencia('');
    setObservaciones('');
  };

  const resetDesdeLado = (value: string) => {
    setLado(value);
    setTipoProducto('');
    setDescripcion('');
    setFotoReferencia('');
    setObservaciones('');
  };

  const formularioCompleto =
    marca && modelo && anio && categoria && producto && lado && tipoProducto;

  const whatsappSimple = () => {
    const mensaje =
      'Hola, deseo cotizar un repuesto o accesorio con MALU IMPORT.';
    return `https://wa.me/${telefono}?text=${encodeURIComponent(mensaje)}`;
  };

  const enviarCotizacion = () => {
    if (!formularioCompleto) {
      alert(
        'Completa marca, modelo, año, categoría, producto, lado y tipo de producto antes de enviar la cotización.'
      );
      return;
    }

    const mensaje = `Hola, deseo cotizar un producto en MALU IMPORT.

👤 Nombre del cliente: ${nombreCliente || 'No indicado'}
📱 Teléfono de contacto: ${telefonoCliente || 'No indicado'}
🚗 Marca del vehículo: ${marca}
📌 Modelo del vehículo: ${modelo}
📅 Año del vehículo: ${anio}
📦 Categoría del producto: ${categoria}
🧩 Producto específico: ${producto}
📍 Lado y ubicación: ${lado}
✅ Tipo de producto: ${tipoProducto}
📝 Descripción adicional: ${descripcion || 'Sin descripción adicional'}
📷 Foto de referencia: ${
      fotoReferencia || 'No adjuntada. La enviaré por WhatsApp si es necesario.'
    }
💬 Observaciones: ${observaciones || 'Sin observaciones'}

Por favor, indíqueme precio, disponibilidad y tiempo de entrega.`;

    const url = `https://wa.me/${telefono}?text=${encodeURIComponent(mensaje)}`;
    window.open(url, '_blank');
  };

  return (
    <main className="min-h-screen bg-[#061124] text-slate-900 overflow-hidden font-sans">
      {/* BARRA SUPERIOR */}
      <section className="bg-[#061124] text-white border-b border-white/10">
        <div className="max-w-7xl mx-auto px-6 py-3 flex flex-col md:flex-row items-center justify-between gap-3 text-sm">
          <p className="font-semibold">
            📞 WhatsApp: +51 950 767 266 | Cotización rápida de repuestos,
            accesorios e importaciones
          </p>
          <div className="flex gap-4">
            <a
              href={whatsappSimple()}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[#d6a632]"
            >
              WhatsApp directo
            </a>
            <a href="#cotizador" className="hover:text-[#d6a632]">
              Cotizar ahora
            </a>
          </div>
        </div>
      </section>

      {/* HEADER */}
      <header className="sticky top-0 z-50 bg-white/95 backdrop-blur-xl border-b border-slate-200 shadow-sm">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <a href="#inicio" className="flex items-center gap-4">
            <img
              src="/malu-logo-oficial.png"
              alt="MALU IMPORT"
              className="w-16 h-16 md:w-20 md:h-20 object-contain"
            />
            <div>
              <h1 className="text-3xl md:text-4xl font-black leading-none tracking-[3px] text-[#061124]">
                MALU
              </h1>
              <p className="text-[#c6962c] font-black tracking-[8px] text-xs md:text-sm mt-1">
                IMPORT
              </p>
            </div>
          </a>

          <nav className="hidden lg:flex gap-8 text-sm font-bold tracking-wide text-[#061124]">
            <a href="#inicio" className="hover:text-[#c6962c] transition-all">
              Inicio
            </a>
            <a
              href="#servicios"
              className="hover:text-[#c6962c] transition-all"
            >
              Servicios
            </a>
            <a
              href="#categorias"
              className="hover:text-[#c6962c] transition-all"
            >
              Categorías
            </a>
            <a
              href="#cotizador"
              className="hover:text-[#c6962c] transition-all"
            >
              Cotizador
            </a>
            <a href="#nosotros" className="hover:text-[#c6962c] transition-all">
              Nosotros
            </a>
            <a href="#contacto" className="hover:text-[#c6962c] transition-all">
              Contacto
            </a>
          </nav>

          <a
            href="#cotizador"
            className="hidden md:inline-flex bg-[#061124] hover:bg-[#0d1e3d] text-white px-7 py-3 rounded-2xl font-black transition-all hover:scale-105"
          >
            Cotizar
          </a>
        </div>
      </header>

      {/* HERO */}
      <section id="inicio" className="relative bg-white">
        <div className="relative w-full overflow-hidden bg-white">
          <img
            src="/malu-banner-oficial.png"
            alt="Banner MALU IMPORT"
            className="w-full min-h-[390px] md:min-h-[560px] object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-white/95 via-white/65 to-transparent"></div>

          <div className="absolute inset-0 flex items-center">
            <div className="max-w-7xl mx-auto px-6 w-full">
              <div className="max-w-2xl">
                <p className="inline-flex bg-[#061124] text-white px-5 py-2 rounded-full font-bold mb-6">
                  Importación y cotización de repuestos automotrices
                </p>

                <h2 className="text-5xl md:text-7xl font-black leading-tight text-[#061124]">
                  MALU IMPORT
                  <span className="block text-[#c6962c]">
                    repuestos, accesorios e importaciones.
                  </span>
                </h2>

                <p className="mt-6 text-lg md:text-xl text-slate-700 leading-relaxed">
                  Te ayudamos a encontrar repuestos, accesorios e importaciones
                  para tu vehículo con atención directa, cotización rápida y
                  asesoría personalizada.
                </p>

                <div className="mt-8 flex flex-wrap gap-4">
                  <a
                    href="#cotizador"
                    className="bg-[#c6962c] hover:bg-[#d8ad45] text-black px-9 py-5 rounded-2xl font-black transition-all hover:scale-105"
                  >
                    COTIZAR AHORA
                  </a>
                  <a
                    href="#categorias"
                    className="bg-white border border-[#061124]/20 hover:bg-slate-100 text-[#061124] px-9 py-5 rounded-2xl font-black transition-all"
                  >
                    VER CATEGORÍAS
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ACCESO RÁPIDO */}
      <section className="bg-[#061124] text-white py-10">
        <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-4 gap-5">
          {[
            ['⚡', 'Cotización rápida', 'Respuesta directa por WhatsApp'],
            ['🚗', 'Marcas variadas', 'Trabajamos con múltiples modelos'],
            ['📦', 'Importación bajo pedido', 'Productos especiales validados'],
            ['🛡️', 'Confianza comercial', 'Atención ordenada y profesional'],
          ].map(([icon, title, text]) => (
            <div
              key={title}
              className="bg-white/5 border border-white/10 rounded-3xl p-6"
            >
              <div className="text-3xl mb-3">{icon}</div>
              <h3 className="font-black text-xl text-[#d6a632]">{title}</h3>
              <p className="text-slate-300 mt-2">{text}</p>
            </div>
          ))}
        </div>
      </section>

      {/* COTIZADOR */}
      <section id="cotizador" className="py-24 bg-slate-50">
        <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-[0.85fr_1.15fr] gap-12 items-start">
          <div>
            <p className="text-[#c6962c] font-black tracking-[4px] mb-4">
              COTIZADOR INTELIGENTE
            </p>
            <h2 className="text-5xl md:text-6xl font-black leading-tight text-[#061124]">
              Completa tus datos
              <span className="block text-[#c6962c]">
                y cotiza por WhatsApp.
              </span>
            </h2>
            <p className="mt-6 text-xl text-slate-700 leading-relaxed">
              Completa los datos de tu vehículo y te responderemos con precio,
              disponibilidad y tiempo de entrega.
            </p>
            <div className="mt-8 rounded-3xl bg-white border border-slate-200 p-6 shadow-xl">
              <h3 className="font-black text-[#061124] text-xl mb-3">
                Campos obligatorios
              </h3>
              <p className="text-slate-600">
                Solo son obligatorios: marca, modelo, año, categoría, producto,
                lado y tipo de producto.
              </p>
            </div>
          </div>

          <div className="bg-white border border-slate-200 rounded-[36px] p-7 md:p-10 shadow-[0_30px_100px_rgba(6,17,36,0.12)]">
            <h2 className="text-4xl font-black text-[#061124] mb-3">
              Formulario de cotización
            </h2>
            <p className="text-slate-500 mb-8">
              Llena cada campo obligatorio antes de enviar tu cotización.
            </p>

            <div className="space-y-6">
              <div>
                <label className="block text-[#061124] font-black mb-2">
                  Campo 1: Marca del vehículo
                </label>
                <select
                  value={marca}
                  onChange={(e) => resetDesdeMarca(e.target.value)}
                  className="w-full bg-slate-50 border border-slate-200 rounded-2xl px-5 py-4 outline-none focus:border-[#c6962c]"
                >
                  <option value="">Selecciona una marca</option>
                  {marcas.map((item) => (
                    <option key={item} value={item}>
                      {item}
                    </option>
                  ))}
                </select>
              </div>

              {marca && (
                <div>
                  <label className="block text-[#061124] font-black mb-2">
                    Campo 2: Modelo del vehículo
                  </label>
                  <select
                    value={modelo}
                    onChange={(e) => resetDesdeModelo(e.target.value)}
                    className="w-full bg-slate-50 border border-slate-200 rounded-2xl px-5 py-4 outline-none focus:border-[#c6962c]"
                  >
                    <option value="">Selecciona un modelo de {marca}</option>
                    {modelosDisponibles.map((item) => (
                      <option key={item} value={item}>
                        {item}
                      </option>
                    ))}
                  </select>
                </div>
              )}

              {modelo && (
                <div>
                  <label className="block text-[#061124] font-black mb-2">
                    Campo 3: Año del vehículo
                  </label>
                  <select
                    value={anio}
                    onChange={(e) => resetDesdeAnio(e.target.value)}
                    className="w-full bg-slate-50 border border-slate-200 rounded-2xl px-5 py-4 outline-none focus:border-[#c6962c]"
                  >
                    <option value="">Selecciona el año</option>
                    {anios.map((item) => (
                      <option key={item} value={item}>
                        {item}
                      </option>
                    ))}
                  </select>
                </div>
              )}

              {anio && (
                <div>
                  <label className="block text-[#061124] font-black mb-2">
                    Campo 4: Categoría del producto
                  </label>
                  <select
                    value={categoria}
                    onChange={(e) => resetDesdeCategoria(e.target.value)}
                    className="w-full bg-slate-50 border border-slate-200 rounded-2xl px-5 py-4 outline-none focus:border-[#c6962c]"
                  >
                    <option value="">Selecciona una categoría</option>
                    {categoriasFormulario.map((item) => (
                      <option key={item} value={item}>
                        {item}
                      </option>
                    ))}
                  </select>
                </div>
              )}

              {categoria && (
                <div>
                  <label className="block text-[#061124] font-black mb-2">
                    Campo 5: Nombre del repuesto o accesorio
                  </label>
                  <select
                    value={producto}
                    onChange={(e) => resetDesdeProducto(e.target.value)}
                    className="w-full bg-slate-50 border border-slate-200 rounded-2xl px-5 py-4 outline-none focus:border-[#c6962c]"
                  >
                    <option value="">Selecciona el producto específico</option>
                    {productosDisponibles.map((item) => (
                      <option key={item} value={item}>
                        {item}
                      </option>
                    ))}
                  </select>
                </div>
              )}

              {producto && (
                <div>
                  <label className="block text-[#061124] font-black mb-2">
                    Campo 6: Lado y ubicación
                  </label>
                  <select
                    value={lado}
                    onChange={(e) => resetDesdeLado(e.target.value)}
                    className="w-full bg-slate-50 border border-slate-200 rounded-2xl px-5 py-4 outline-none focus:border-[#c6962c]"
                  >
                    <option value="">Selecciona lado o ubicación</option>
                    {lados.map((item) => (
                      <option key={item} value={item}>
                        {item}
                      </option>
                    ))}
                  </select>
                </div>
              )}

              {lado && (
                <div>
                  <label className="block text-[#061124] font-black mb-2">
                    Campo 7: Tipo de producto
                  </label>
                  <select
                    value={tipoProducto}
                    onChange={(e) => setTipoProducto(e.target.value)}
                    className="w-full bg-slate-50 border border-slate-200 rounded-2xl px-5 py-4 outline-none focus:border-[#c6962c]"
                  >
                    <option value="">Selecciona tipo de producto</option>
                    {tiposProducto.map((item) => (
                      <option key={item} value={item}>
                        {item}
                      </option>
                    ))}
                  </select>
                </div>
              )}

              {tipoProducto && (
                <>
                  <div>
                    <label className="block text-[#061124] font-black mb-2">
                      Campo 8: Descripción adicional opcional
                    </label>
                    <textarea
                      value={descripcion}
                      onChange={(e) => setDescripcion(e.target.value)}
                      placeholder="Opcional: color, versión del vehículo, código de pieza, medida o característica especial."
                      className="w-full min-h-[120px] bg-slate-50 border border-slate-200 rounded-2xl px-5 py-4 outline-none focus:border-[#c6962c]"
                    />
                  </div>

                  <div>
                    <label className="block text-[#061124] font-black mb-2">
                      Foto de referencia opcional
                    </label>
                    <input
                      type="file"
                      accept="image/*"
                      onChange={(e) =>
                        setFotoReferencia(e.target.files?.[0]?.name || '')
                      }
                      className="w-full bg-slate-50 border border-slate-200 rounded-2xl px-5 py-4 outline-none focus:border-[#c6962c]"
                    />
                    <p className="text-sm text-slate-500 mt-2">
                      La foto no se adjunta automáticamente al link; el mensaje
                      indicará que será enviada por WhatsApp.
                    </p>
                  </div>

                  <div className="grid md:grid-cols-2 gap-5">
                    <div>
                      <label className="block text-[#061124] font-black mb-2">
                        Nombre del cliente opcional
                      </label>
                      <input
                        value={nombreCliente}
                        onChange={(e) => setNombreCliente(e.target.value)}
                        placeholder="Pon tu nombre aquí"
                        className="w-full bg-slate-50 border border-slate-200 rounded-2xl px-5 py-4 outline-none focus:border-[#c6962c]"
                      />
                    </div>
                    <div>
                      <label className="block text-[#061124] font-black mb-2">
                        Teléfono del cliente opcional
                      </label>
                      <input
                        value={telefonoCliente}
                        onChange={(e) => setTelefonoCliente(e.target.value)}
                        placeholder="Pon tu número aquí"
                        className="w-full bg-slate-50 border border-slate-200 rounded-2xl px-5 py-4 outline-none focus:border-[#c6962c]"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-[#061124] font-black mb-2">
                      Observaciones opcionales
                    </label>
                    <textarea
                      value={observaciones}
                      onChange={(e) => setObservaciones(e.target.value)}
                      placeholder="Opcional. Detalles adicionales o indicaciones de entrega."
                      className="w-full min-h-[100px] bg-slate-50 border border-slate-200 rounded-2xl px-5 py-4 outline-none focus:border-[#c6962c]"
                    />
                  </div>
                </>
              )}

              {tipoProducto && (
                <button
                  onClick={enviarCotizacion}
                  className={`w-full rounded-3xl py-5 font-black text-xl transition-all ${
                    formularioCompleto
                      ? 'bg-green-500 hover:bg-green-400 text-white hover:scale-105'
                      : 'bg-slate-300 text-slate-600 cursor-not-allowed'
                  }`}
                >
                  Enviar cotización por WhatsApp
                </button>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* SERVICIOS */}
      <section id="servicios" className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <p className="text-[#c6962c] font-black tracking-[4px] mb-4">
            SERVICIOS
          </p>
          <h2 className="text-5xl md:text-6xl font-black leading-tight text-[#061124] mb-12">
            Soluciones para repuestos,
            <span className="block text-[#c6962c]">
              accesorios e importaciones
            </span>
          </h2>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              [
                'Cotización automotriz',
                'Formulario inteligente para solicitar repuestos por marca, modelo y año.',
              ],
              [
                'Importaciones bajo pedido',
                'Búsqueda de piezas especiales, accesorios premium y productos validados.',
              ],
              [
                'Atención por WhatsApp',
                'Tu solicitud llega ordenada para responder precio, disponibilidad y entrega.',
              ],
            ].map(([title, desc]) => (
              <article
                key={title}
                className="bg-slate-50 border border-slate-200 rounded-[32px] p-8 hover:-translate-y-3 hover:shadow-xl transition-all"
              >
                <div className="text-[#c6962c] text-4xl mb-5">✦</div>
                <h3 className="text-2xl font-black text-[#061124] mb-4">
                  {title}
                </h3>
                <p className="text-slate-600 leading-relaxed">{desc}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* CATEGORÍAS */}
      <section id="categorias" className="py-24 bg-slate-50">
        <div className="max-w-7xl mx-auto px-6">
          <p className="text-[#c6962c] font-black tracking-[4px] mb-4">
            CATEGORÍAS
          </p>
          <h2 className="text-5xl md:text-6xl font-black leading-tight text-[#061124] mb-12">
            Explora nuestras
            <span className="block text-[#c6962c]">categorías principales</span>
          </h2>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {categoriasVisuales.map(([nombre, img]) => (
              <article
                key={nombre}
                className="group bg-white rounded-[32px] overflow-hidden border border-slate-200 shadow-sm hover:shadow-2xl hover:-translate-y-3 transition-all"
              >
                <div className="h-56 overflow-hidden">
                  <img
                    src={img}
                    alt={nombre}
                    className="h-full w-full object-cover group-hover:scale-110 transition-all duration-700"
                  />
                </div>
                <div className="p-6">
                  <h3 className="text-2xl font-black text-[#061124]">
                    {nombre}
                  </h3>
                  <a
                    href="#cotizador"
                    className="inline-flex mt-5 bg-[#061124] text-white px-6 py-3 rounded-2xl font-black"
                  >
                    Cotizar
                  </a>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* BENEFICIOS */}
      <section className="py-24 bg-[#061124] text-white">
        <div className="max-w-7xl mx-auto px-6">
          <p className="text-[#d6a632] font-black tracking-[4px] mb-4">
            POR QUÉ ELEGIRNOS
          </p>
          <h2 className="text-5xl md:text-6xl font-black leading-tight mb-12">
            Confianza, orden y
            <span className="block text-[#d6a632]">atención personalizada</span>
          </h2>

          <div className="grid md:grid-cols-3 gap-6">
            {beneficios.map((item) => (
              <div
                key={item}
                className="bg-white/5 border border-white/10 rounded-3xl p-7"
              >
                <div className="text-[#d6a632] text-3xl mb-4">✓</div>
                <h3 className="text-xl font-black">{item}</h3>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* NOSOTROS */}
      <section id="nosotros" className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-14 items-center">
          <img
            src="https://images.unsplash.com/photo-1565891741441-64926e441838?q=80&w=1800"
            alt="MALU IMPORT empresa"
            className="rounded-[36px] shadow-[0_30px_100px_rgba(6,17,36,0.18)]"
          />
          <div>
            <p className="text-[#c6962c] font-black tracking-[4px] mb-4">
              QUIÉNES SOMOS
            </p>
            <h2 className="text-5xl md:text-6xl font-black leading-tight text-[#061124]">
              MALU IMPORT
              <span className="block text-[#c6962c]">
                soluciones automotrices.
              </span>
            </h2>
            <p className="mt-8 text-xl text-slate-700 leading-relaxed">
              MALU IMPORT es una empresa dedicada a la cotización, distribución
              e importación de repuestos y accesorios automotrices, comprometida
              con ofrecer atención personalizada, productos de calidad y
              soluciones confiables para cada cliente.
            </p>
            <div className="mt-8 grid md:grid-cols-2 gap-4">
              {[
                'Cotización ordenada',
                'Importación especial',
                'Asesoría directa',
                'Atención comercial',
              ].map((item) => (
                <div
                  key={item}
                  className="bg-slate-50 border border-slate-200 rounded-2xl p-5 font-black text-[#061124]"
                >
                  <span className="text-[#c6962c] mr-2">✓</span>
                  {item}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* MARCAS */}
      <section className="py-24 bg-slate-50 border-y border-slate-200">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <p className="text-[#c6962c] font-black tracking-[4px] mb-4">
            MARCAS
          </p>
          <h2 className="text-5xl md:text-6xl font-black text-[#061124] mb-12">
            Trabajamos con marcas reconocidas
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-5">
            {marcasAliadas.map((item) => (
              <div
                key={item}
                className="bg-white border border-slate-200 rounded-3xl p-6 font-black text-[#061124] shadow-sm"
              >
                {item}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CERTIFICACIONES */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <p className="text-[#c6962c] font-black tracking-[4px] mb-4">
              CERTIFICACIONES Y RESPALDO
            </p>
            <h2 className="text-5xl md:text-6xl font-black leading-tight text-[#061124]">
              Compromiso con la calidad
              <span className="block text-[#c6962c]">y el medio ambiente.</span>
            </h2>
            <p className="mt-8 text-xl text-slate-700 leading-relaxed">
              MALU IMPORT proyecta una imagen seria, formal y organizada,
              integrando procesos de cotización, atención y búsqueda de
              productos con enfoque profesional.
            </p>
          </div>
          <div className="bg-slate-50 border border-slate-200 rounded-[36px] p-10 text-center shadow-xl">
            <div className="w-36 h-36 mx-auto rounded-full bg-green-600 text-white flex items-center justify-center text-3xl font-black">
              ISO
              <br />
              14001
            </div>
            <h3 className="text-3xl font-black text-[#061124] mt-8">
              Compromiso ambiental
            </h3>
            <p className="text-slate-600 mt-4">
              Respaldo visual de formalidad, responsabilidad y mejora continua.
            </p>
          </div>
        </div>
      </section>

      {/* CONTACTO */}
      <section id="contacto" className="py-24 bg-[#061124] text-white">
        <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-12">
          <div>
            <p className="text-[#d6a632] font-black tracking-[4px] mb-4">
              CONTACTO
            </p>
            <h2 className="text-5xl md:text-6xl font-black leading-tight">
              Cotiza rápido
              <span className="block text-[#d6a632]">con MALU IMPORT.</span>
            </h2>
            <p className="mt-8 text-xl text-slate-300">
              Escríbenos por WhatsApp o completa el formulario inteligente para
              recibir atención personalizada.
            </p>
          </div>
          <div className="bg-white/5 border border-white/10 rounded-[36px] p-8">
            <p className="text-xl">
              <strong>WhatsApp:</strong> +51 950 767 266
            </p>
            <p className="text-xl mt-4">
              <strong>Correo:</strong> contacto@maluimport.pe
            </p>
            <p className="text-xl mt-4">
              <strong>Horario:</strong> Lunes a sábado
            </p>
            <p className="text-xl mt-4">
              <strong>Ubicación:</strong> Perú
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <a
                href={whatsappSimple()}
                target="_blank"
                rel="noopener noreferrer"
                className="bg-green-500 hover:bg-green-400 px-8 py-4 rounded-2xl font-black"
              >
                WhatsApp directo
              </a>
              <a
                href="#cotizador"
                className="bg-[#d6a632] hover:bg-[#e0b84a] text-black px-8 py-4 rounded-2xl font-black"
              >
                Cotizador
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* REDES */}
      <section className="py-16 bg-white text-[#061124]">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <h2 className="text-4xl font-black mb-8">
            Síguenos en redes sociales
          </h2>
          <div className="flex justify-center gap-6 flex-wrap">
            {['Facebook', 'Instagram', 'TikTok', 'LinkedIn', 'WhatsApp'].map(
              (item) => (
                <a
                  key={item}
                  href={item === 'WhatsApp' ? whatsappSimple() : '#'}
                  target={item === 'WhatsApp' ? '_blank' : '_self'}
                  rel="noopener noreferrer"
                  className="bg-slate-100 hover:bg-slate-200 px-8 py-4 rounded-2xl font-black"
                >
                  {item}
                </a>
              )
            )}
          </div>
        </div>
      </section>

      {/* BOTÓN FLOTANTE */}
      <a
        href={whatsappSimple()}
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-8 right-8 z-50 w-20 h-20 rounded-full bg-green-500 hover:bg-green-400 flex items-center justify-center text-white text-4xl shadow-[0_20px_60px_rgba(34,197,94,0.45)] hover:scale-110 transition-all"
      >
        ☎
      </a>

      {/* FOOTER */}
      <footer className="bg-[#030814] text-slate-300 py-14 border-t border-white/10">
        <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-4 gap-10">
          <div>
            <img
              src="/malu-logo-oficial.png"
              alt="MALU IMPORT"
              className="w-24 h-24 object-contain mb-4"
            />
            <p>
              MALU IMPORT: cotización, distribución e importación de repuestos y
              accesorios automotrices.
            </p>
          </div>
          <div>
            <h3 className="font-black text-white mb-4">Enlaces rápidos</h3>
            <div className="space-y-2">
              <p>
                <a href="#inicio">Inicio</a>
              </p>
              <p>
                <a href="#servicios">Servicios</a>
              </p>
              <p>
                <a href="#categorias">Categorías</a>
              </p>
              <p>
                <a href="#cotizador">Cotizador</a>
              </p>
            </div>
          </div>
          <div>
            <h3 className="font-black text-white mb-4">Categorías</h3>
            <div className="space-y-2">
              <p>Inyección</p>
              <p>Suspensión</p>
              <p>Carrocería</p>
              <p>Accesorios</p>
            </div>
          </div>
          <div>
            <h3 className="font-black text-white mb-4">Legal</h3>
            <div className="space-y-2">
              <p>Política de privacidad</p>
              <p>Términos y condiciones</p>
              <p>Libro de reclamaciones</p>
              <p>© 2026 MALU IMPORT</p>
            </div>
          </div>
        </div>
      </footer>
    </main>
  );
}
