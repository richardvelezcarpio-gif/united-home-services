import { Link } from "react-router-dom";
import { ArrowRight, Phone } from "lucide-react";
import { publicServices } from "../data/publicServices";

const audiences = [
  { image: "/services/families.jpg", imageAlt: { en: "A family together at home", es: "Una familia reunida en casa" }, en: "Families", es: "Familias", textEn: "Support for important home and real estate decisions.", textEs: "Apoyo para decisiones importantes del hogar y bienes raíces." },
  { image: "/services/first-time-buyers.jpg", imageAlt: { en: "A couple holding their new house keys", es: "Una pareja sostiene las llaves de su casa" }, en: "First-Time Buyers", es: "Primeros Compradores", textEn: "Clear guidance while preparing for a first purchase.", textEs: "Orientación clara al prepararse para su primera compra." },
  { image: "/services/investment.jpg", imageAlt: { en: "Two people handing over keys outside a home", es: "Dos personas se entregan unas llaves frente a una casa" }, en: "Investors", es: "Inversionistas", textEn: "Organized support while evaluating property opportunities.", textEs: "Apoyo organizado al evaluar oportunidades inmobiliarias." },
  { image: "/services/buy-sell.jpg", imageAlt: { en: "A handover of house keys during a move", es: "Entrega de llaves durante una mudanza" }, en: "Homeowners", es: "Propietarios", textEn: "Practical help understanding available next steps.", textEs: "Ayuda práctica para entender próximos pasos disponibles." },
];

export default function PublicServices({ language }) {
  const isES = language === "es";

  return (
    <main className="bg-white text-gray-950">
      <section className="relative overflow-hidden border-b-4 border-yellow-500">
        <img src="/house-1024.webp" srcSet="/house-640.webp 640w, /house-1024.webp 1024w" sizes="100vw" width={1024} height={1536} fetchPriority="high" alt={isES ? "Fachada de una casa contemporánea al anochecer" : "Exterior of a contemporary house at dusk"} className="absolute inset-0 h-full w-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-r from-black via-black/85 to-black/30" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 py-20 sm:py-28 text-white">
          <p className="text-yellow-400 font-bold uppercase tracking-[0.2em] text-sm">United Home Services NY</p>
          <h1 className="text-4xl sm:text-6xl font-bold mt-4">{isES ? "Servicios para avanzar con confianza" : "Services to Help You Move Forward"}</h1>
          <p className="text-lg sm:text-xl text-gray-200 max-w-2xl mt-5">{isES ? "Información clara, apoyo personal y conexiones profesionales para sus necesidades inmobiliarias y del hogar." : "Clear information, personal support, and professional connections for your real estate and home-related needs."}</p>
          <div className="flex flex-col sm:flex-row gap-3 mt-8">
            <Link to="/contact" className="bg-yellow-500 text-black font-bold rounded-md px-7 py-4 text-center hover:bg-yellow-400">{isES ? "Solicitar información" : "Request Information"}</Link>
            <a href="tel:3473133248" className="border-2 border-white rounded-md px-7 py-4 font-bold inline-flex items-center justify-center gap-2 hover:bg-white hover:text-black"><Phone size={19} />{isES ? "Llamar ahora" : "Call Now"}</a>
          </div>
        </div>
      </section>

      <section className="bg-black text-white py-16 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <p className="text-yellow-400 font-bold uppercase tracking-[0.2em] text-sm">{isES ? "Cómo ayudamos" : "How We Help"}</p>
            <h2 className="text-3xl sm:text-4xl font-bold mt-3">{isES ? "Encuentre el servicio adecuado" : "Find the Right Service"}</h2>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {publicServices.map((service) => (
              <article key={service.slug} className="overflow-hidden rounded-xl border border-yellow-500/60 bg-neutral-950 flex flex-col">
                <img src={service.image} alt={service.imageAlt[language]} loading="lazy" decoding="async" className="w-full h-40 object-cover" />
                <div className="p-6 flex flex-col flex-1">
                  <h3 className="text-xl font-bold text-yellow-400">{isES ? service.title.es : service.title.en}</h3>
                  <p className="text-gray-300 leading-relaxed mt-3 flex-1">{isES ? service.summary.es : service.summary.en}</p>
                  <Link to={`/services/${service.slug}`} className="inline-flex items-center gap-2 mt-6 font-bold text-yellow-400 hover:text-white">{isES ? "Más información" : "Learn More"}<ArrowRight size={18} /></Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <p className="text-yellow-700 font-bold uppercase tracking-[0.2em] text-sm">{isES ? "A quién ayudamos" : "Who We Help"}</p>
            <h2 className="text-3xl sm:text-4xl font-bold mt-3">{isES ? "Apoyo para diferentes metas" : "Support for Different Goals"}</h2>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {audiences.map((audience) => (
              <article key={audience.en} className="rounded-xl overflow-hidden border border-gray-200 shadow-sm bg-white">
                <img src={audience.image} alt={audience.imageAlt[language]} loading="lazy" decoding="async" className="w-full h-40 object-cover" />
                <div className="p-5 text-center">
                  <h3 className="text-xl font-bold">{isES ? audience.es : audience.en}</h3>
                  <p className="text-gray-600 text-sm leading-relaxed mt-2">{isES ? audience.textEs : audience.textEn}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-yellow-500 py-14">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 flex flex-col lg:flex-row lg:items-center justify-between gap-7">
          <div><h2 className="text-3xl sm:text-4xl font-bold">{isES ? "¿Listo para hablar sobre lo que necesita?" : "Ready to Discuss What You Need?"}</h2><p className="text-lg mt-2">{isES ? "Comuníquese con nuestro equipo para dar el próximo paso." : "Contact our team to take the next step."}</p></div>
          <Link to="/contact" className="bg-black text-white font-bold rounded-md px-8 py-4 text-center hover:bg-neutral-900">{isES ? "Contactarnos" : "Contact Us"}</Link>
        </div>
      </section>
    </main>
  );
}
