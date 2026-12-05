import { Link, Navigate, useParams } from "react-router-dom";
import { ArrowRight, Check, MapPin, MessageCircle, Phone } from "lucide-react";
import { publicServices } from "../data/publicServices";

const whatsappUrl = "https://wa.me/13473133248?text=Hello%2C%20I%E2%80%99m%20interested%20in%20learning%20more%20about%20United%20Home%20Services.";

export default function ServiceDetail({ language }) {
  const { serviceSlug } = useParams();
  const service = publicServices.find((item) => item.slug === serviceSlug);
  const isES = language === "es";

  if (!service) return <Navigate to="/services" replace />;

  const steps = isES
    ? ["Cuéntenos qué necesita", "Revisamos sus preguntas y próximos pasos", "Le ayudamos a conectar con el apoyo apropiado"]
    : ["Tell us what you need", "We review your questions and next steps", "We help connect you with the appropriate support"];

  return (
    <main className="bg-white text-gray-950">
      <section className="grid lg:grid-cols-2 bg-black text-white">
        <div className="px-4 sm:px-10 lg:px-16 py-16 sm:py-24 flex items-center">
          <div className="max-w-xl">
            <Link to="/services" className="text-yellow-400 font-bold inline-flex items-center gap-2 mb-6">← {isES ? "Todos los servicios" : "All Services"}</Link>
            <h1 className="text-4xl sm:text-6xl font-bold">{isES ? service.title.es : service.title.en}</h1>
            <p className="text-lg sm:text-xl text-gray-300 leading-relaxed mt-5">{isES ? service.summary.es : service.summary.en}</p>
            <div className="flex flex-col sm:flex-row gap-3 mt-8">
              <Link to="/contact" className="bg-yellow-500 text-black font-bold rounded-md px-7 py-4 text-center inline-flex items-center justify-center gap-2">{isES ? "Solicitar información" : "Request Information"}<ArrowRight size={18} /></Link>
              <a href="tel:3473133248" className="border-2 border-white font-bold rounded-md px-7 py-4 inline-flex items-center justify-center gap-2"><Phone size={18} />{isES ? "Llamar ahora" : "Call Now"}</a>
            </div>
          </div>
        </div>
        <img src={service.image} alt={service.imageAlt[language]} fetchPriority="high" className="w-full h-80 lg:h-full min-h-[440px] object-cover" />
      </section>

      <section className="py-16 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 grid lg:grid-cols-2 gap-12">
          <div>
            <p className="text-yellow-700 font-bold uppercase tracking-[0.2em] text-sm">{isES ? "Cómo podemos ayudar" : "How We Can Help"}</p>
            <h2 className="text-3xl sm:text-4xl font-bold mt-3">{isES ? "Apoyo práctico para su próximo paso" : "Practical Support for Your Next Step"}</h2>
            <ul className="space-y-4 mt-7">
              {service.help[isES ? "es" : "en"].map((item) => <li key={item} className="flex gap-3 text-gray-700"><Check className="text-yellow-600 shrink-0 mt-0.5" size={21} /><span>{item}</span></li>)}
            </ul>
          </div>
          <div className="bg-stone-100 rounded-xl p-7 sm:p-9">
            <h2 className="text-2xl font-bold">{isES ? "Para quién es" : "Who This Is For"}</h2>
            <p className="text-gray-700 leading-relaxed mt-4">{isES ? service.audience.es : service.audience.en}</p>
          </div>
        </div>
      </section>

      <section className="bg-black text-white py-16 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <h2 className="text-yellow-400 font-bold uppercase tracking-[0.2em] text-sm text-center">{isES ? "Qué esperar" : "What To Expect"}</h2>
          <div className="grid md:grid-cols-3 gap-5 mt-10">
            {steps.map((step, index) => <div key={step} className="border border-gray-700 rounded-xl p-6"><span className="h-10 w-10 rounded-full bg-yellow-500 text-black font-bold flex items-center justify-center">{index + 1}</span><h3 className="font-bold text-xl mt-5">{step}</h3></div>)}
          </div>
        </div>
      </section>

      <section className="py-16 sm:py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 text-center">
          <MapPin className="text-yellow-600 mx-auto" size={34} />
          <h2 className="text-3xl sm:text-4xl font-bold mt-4">{isES ? "Enfoque en New York" : "New York Focus"}</h2>
          <p className="text-gray-700 text-lg leading-relaxed mt-5">{isES ? service.nyFocus.es : service.nyFocus.en}</p>
        </div>
      </section>

      <section className="bg-yellow-500 py-14">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 flex flex-col lg:flex-row lg:items-center justify-between gap-7">
          <div><h2 className="text-3xl sm:text-4xl font-bold">{isES ? "Hable con United Home Services" : "Talk With United Home Services"}</h2><p className="mt-2 text-lg">1510 Gates Ave, Brooklyn, NY · 347-313-3248</p></div>
          <div className="flex flex-col sm:flex-row gap-3">
            <a href="tel:3473133248" className="bg-black text-white font-bold rounded-md px-7 py-4 inline-flex justify-center items-center gap-2"><Phone size={18} />347-313-3248</a>
            <a href={whatsappUrl} target="_blank" rel="noreferrer" className="border-2 border-black text-black font-bold rounded-md px-7 py-4 inline-flex justify-center items-center gap-2"><MessageCircle size={18} />WhatsApp</a>
          </div>
        </div>
      </section>
    </main>
  );
}
