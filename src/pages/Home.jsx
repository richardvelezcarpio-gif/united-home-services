import { Link } from "react-router-dom";
import {
  ArrowRight,
  BadgeCheck,
  Clock3,
  FileCheck2,
  Handshake,
  HomeIcon,
  MapPin,
  MessageCircle,
  Phone,
  ShieldCheck,
} from "lucide-react";
import WhyChooseUs from "../components/WhyChooseUs";

export default function Home({ language }) {
  const isES = language === "es";
  const trustItems = [
    { icon: BadgeCheck, en: "Reliable Service", es: "Servicio confiable" },
    { icon: ShieldCheck, en: "Quality Work", es: "Trabajo de calidad" },
    { icon: Clock3, en: "Fast Response", es: "Respuesta rápida" },
    { icon: MapPin, en: "Local Service", es: "Servicio local" },
    { icon: FileCheck2, en: "Free Estimates", es: "Estimados gratis" },
  ];
  const services = [
    { en: "Buying & Selling", es: "Compra y venta", textEn: "Guidance for buyers and sellers through each step of the real estate process.", textEs: "Orientación para compradores y vendedores durante cada paso del proceso inmobiliario." },
    { en: "Mortgage & Refinance", es: "Hipoteca y refinanciamiento", textEn: "Support understanding mortgage and refinance options for your goals.", textEs: "Apoyo para entender opciones de hipoteca y refinanciamiento según sus metas." },
    { en: "Foreclosure Assistance", es: "Asistencia con foreclosure", textEn: "Clear support to help homeowners understand the options available to them.", textEs: "Apoyo claro para ayudar a propietarios a entender sus opciones disponibles." },
    { en: "Legal & Document Support", es: "Apoyo legal y documental", textEn: "Help coordinating document services and appropriate legal referrals.", textEs: "Ayuda coordinando servicios de documentos y referidos legales apropiados." },
    { en: "Investment Properties", es: "Propiedades de inversión", textEn: "Practical guidance for evaluating real estate investment opportunities.", textEs: "Orientación práctica para evaluar oportunidades de inversión inmobiliaria." },
    { en: "Credit & Financial Guidance", es: "Orientación financiera y de crédito", textEn: "Support understanding the financial steps connected to your housing goals.", textEs: "Apoyo para entender los pasos financieros relacionados con sus metas de vivienda." },
  ];
  const steps = [
    { en: "Tell Us What You Need", es: "Díganos qué necesita", icon: MessageCircle },
    { en: "Get Your Estimate", es: "Reciba su estimado", icon: FileCheck2 },
    { en: "We Get the Job Done", es: "Realizamos el trabajo", icon: Handshake },
  ];

  return (
    <main className="bg-white text-gray-950 pb-20 md:pb-0">
      <section className="relative min-h-[620px] flex items-center overflow-hidden border-b-4 border-yellow-500">
        <img src="/house-1024.webp" srcSet="/house-640.webp 640w, /house-1024.webp 1024w" sizes="100vw" width={1024} height={1536} fetchPriority="high" alt={isES ? "Fachada de una casa contemporánea al anochecer" : "Exterior of a contemporary house at dusk"} className="absolute inset-0 w-full h-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-r from-black via-black/85 to-black/25" />
        <div className="relative z-10 max-w-7xl mx-auto w-full px-4 sm:px-6 py-20 sm:py-28">
          <div className="max-w-3xl text-white">
            <p className="text-yellow-400 font-bold uppercase tracking-[0.2em] text-sm sm:text-base mb-4">{isES ? "Servicios profesionales en New York" : "Professional Services in New York"}</p>
            <h1 className="text-4xl sm:text-6xl lg:text-7xl font-bold leading-[1.05]">{isES ? "Soluciones confiables para su hogar" : "Reliable Solutions for Your Home"}</h1>
            <p className="mt-6 text-lg sm:text-xl text-gray-200 max-w-2xl leading-relaxed">{isES ? "Apoyo claro y profesional para bienes raíces, hipotecas y las necesidades de su hogar." : "Clear, professional support for real estate, mortgages, and your home service needs."}</p>
            <div className="mt-8 flex flex-col sm:flex-row gap-3">
              <Link to="/contact" className="inline-flex items-center justify-center gap-2 bg-yellow-500 text-black px-7 py-4 rounded-md font-bold hover:bg-yellow-400 transition-colors">
                {isES ? "Obtenga un estimado gratis" : "Get a Free Estimate"}<ArrowRight size={19} />
              </Link>
              <a href="tel:3473133248" className="inline-flex items-center justify-center gap-2 border-2 border-white text-white px-7 py-4 rounded-md font-bold hover:bg-white hover:text-black transition-colors">
                <Phone size={19} />{isES ? "Llame ahora" : "Call Now"}
              </a>
            </div>
          </div>
        </div>
      </section>

      <section className="border-b border-gray-200 bg-white" aria-label={isES ? "Razones para confiar" : "Reasons to trust us"}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-7 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-5">
          {trustItems.map(({ icon: Icon, en, es }) => (
            <div key={en} className="flex items-center gap-3 font-bold text-sm sm:text-base"><Icon className="text-yellow-600 shrink-0" size={24} aria-hidden="true" /><span>{isES ? es : en}</span></div>
          ))}
        </div>
      </section>

      <section className="py-16 sm:py-24" id="services">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="max-w-2xl mb-12">
            <p className="text-yellow-700 font-bold uppercase tracking-[0.2em] text-sm">{isES ? "Servicios" : "Our Services"}</p>
            <h2 className="text-3xl sm:text-5xl font-bold mt-3">{isES ? "Cómo podemos ayudarle" : "How we can help"}</h2>
            <p className="mt-4 text-gray-600 text-lg">{isES ? "Soluciones prácticas con comunicación clara en cada paso." : "Practical solutions with clear communication at every step."}</p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {services.map((service) => (
              <article key={service.en} className="rounded-xl border border-gray-200 p-6 sm:p-7 shadow-sm hover:shadow-md transition-shadow flex flex-col">
                <div className="h-12 w-12 rounded-full bg-yellow-100 text-yellow-700 flex items-center justify-center mb-5"><HomeIcon size={24} aria-hidden="true" /></div>
                <h3 className="text-xl font-bold">{isES ? service.es : service.en}</h3>
                <p className="text-gray-600 leading-relaxed mt-3 flex-1">{isES ? service.textEs : service.textEn}</p>
                <Link to="/contact" className="inline-flex items-center gap-2 mt-6 font-bold text-yellow-700 hover:text-black transition-colors">{isES ? "Obtenga un estimado" : "Get an Estimate"}<ArrowRight size={18} /></Link>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-stone-100 py-16 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <p className="text-yellow-700 font-bold uppercase tracking-[0.2em] text-sm">{isES ? "Cómo funciona" : "How It Works"}</p>
            <h2 className="text-3xl sm:text-4xl font-bold mt-3">{isES ? "Tres pasos sencillos" : "Three simple steps"}</h2>
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            {steps.map(({ en, es, icon: Icon }, index) => (
              <div key={en} className="bg-white rounded-xl p-7 border border-gray-200 text-center">
                <div className="mx-auto h-14 w-14 rounded-full bg-black text-yellow-400 flex items-center justify-center mb-5"><Icon size={26} /></div>
                <p className="text-yellow-700 font-bold text-sm">{isES ? "PASO" : "STEP"} {index + 1}</p>
                <h3 className="text-xl font-bold mt-2">{isES ? es : en}</h3>
              </div>
            ))}
          </div>
        </div>
      </section>

      <WhyChooseUs language={language} />

      <section className="grid lg:grid-cols-2 bg-stone-100">
        <div className="min-h-[360px] lg:min-h-[480px]"><img src="/ciudad-1280.webp" srcSet="/ciudad-640.webp 640w, /ciudad-1280.webp 1280w" sizes="(min-width: 1024px) 50vw, 100vw" width={1280} height={854} alt={isES ? "Horizonte de Nueva York junto al agua al anochecer" : "New York skyline along the waterfront at dusk"} loading="lazy" decoding="async" className="w-full h-full object-cover" /></div>
        <div className="px-4 sm:px-10 lg:px-16 py-14 lg:py-20 flex items-center">
          <div className="max-w-xl">
            <p className="text-yellow-700 font-bold uppercase tracking-[0.2em] text-sm">{isES ? "Servicio local" : "Local Service"}</p>
            <h2 className="text-3xl sm:text-4xl font-bold mt-3">{isES ? "Aquí para ayudarle a avanzar" : "Here to help you move forward"}</h2>
            <p className="text-gray-600 text-lg leading-relaxed mt-5">{isES ? "United Home Services atiende a familias, propietarios, compradores e inversionistas en New York con atención profesional y comunicación clara." : "United Home Services supports families, homeowners, buyers, and investors in New York with professional attention and clear communication."}</p>
            <Link to="/about" className="inline-flex items-center gap-2 mt-7 font-bold text-yellow-700 hover:text-black">{isES ? "Conozca más sobre nosotros" : "Learn More About Us"}<ArrowRight size={18} /></Link>
          </div>
        </div>
      </section>

      <section className="py-16 sm:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="rounded-xl border border-gray-200 p-7 sm:p-10 text-center max-w-3xl mx-auto">
            <p className="text-yellow-700 font-bold uppercase tracking-[0.2em] text-sm">{isES ? "Opiniones de clientes" : "Customer Reviews"}</p>
            <h2 className="text-2xl sm:text-3xl font-bold mt-3">{isES ? "Experiencias reales próximamente" : "Real customer feedback coming soon"}</h2>
            <p className="text-gray-600 mt-3">{isES ? "Publicaremos opiniones verificadas cuando estén disponibles." : "Verified customer feedback will be shared here when available."}</p>
          </div>
        </div>
      </section>

      <section className="bg-yellow-500 py-14 sm:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 flex flex-col lg:flex-row lg:items-center justify-between gap-8">
          <div><h2 className="text-3xl sm:text-5xl font-bold">{isES ? "¿Necesita ayuda con su hogar?" : "Need Help With Your Home?"}</h2><p className="text-lg mt-3">{isES ? "Cuéntenos qué necesita y conversemos sobre el próximo paso." : "Tell us what you need and let’s discuss the next step."}</p></div>
          <div className="flex flex-col sm:flex-row gap-3 shrink-0">
            <Link to="/contact" className="bg-black text-white px-7 py-4 rounded-md font-bold text-center hover:bg-gray-900">{isES ? "Estimado gratis" : "Get a Free Estimate"}</Link>
            <a href="tel:3473133248" className="border-2 border-black text-black px-7 py-4 rounded-md font-bold text-center hover:bg-white">{isES ? "Llame ahora" : "Call Now"}</a>
          </div>
        </div>
      </section>

      <div className="fixed md:hidden bottom-0 inset-x-0 z-50 bg-black border-t border-yellow-500 p-3 grid grid-cols-2 gap-3 shadow-2xl">
        <a href="tel:3473133248" className="flex items-center justify-center gap-2 border border-yellow-500 text-yellow-400 rounded-md py-3 font-bold"><Phone size={18} />{isES ? "Llamar" : "Call Now"}</a>
        <Link to="/contact" className="flex items-center justify-center bg-yellow-500 text-black rounded-md py-3 font-bold">{isES ? "Estimado" : "Get Estimate"}</Link>
      </div>
    </main>
  );
}
