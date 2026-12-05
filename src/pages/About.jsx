import { Link } from "react-router-dom";
import { Check, MapPin, Phone, Users } from "lucide-react";

export default function About({ language }) {
  const isES = language === "es";
  const audiences = isES ? ["Familias", "Primeros compradores", "Propietarios", "Inversionistas inmobiliarios"] : ["Families", "First-time buyers", "Homeowners", "Real estate investors"];
  const approach = isES ? ["Comunicación clara", "Atención personal", "Orientación práctica", "Enfoque local en New York", "Seguimiento confiable"] : ["Clear communication", "Personal attention", "Practical guidance", "Local New York focus", "Reliable follow-up"];

  return (
    <main className="bg-white text-gray-950">
      <section className="bg-black text-white border-b-4 border-yellow-500">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-16 sm:py-24 grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <p className="text-yellow-400 font-bold uppercase tracking-[0.2em] text-sm">United Home Services NY</p>
            <h1 className="text-4xl sm:text-6xl font-bold mt-4">{isES ? "Ayuda local con atención personal" : "Local Help With Personal Attention"}</h1>
            <p className="text-lg text-gray-300 leading-relaxed mt-5">{isES ? "Ayudamos a personas y familias en New York con soluciones relacionadas con bienes raíces y servicios del hogar." : "We help people and families in New York with real estate and home-related solutions."}</p>
            <p className="inline-flex items-center gap-2 text-yellow-400 font-bold mt-6"><MapPin size={20} />1510 Gates Ave, Brooklyn, NY</p>
          </div>
          <img src="/ciudad-1280.webp" srcSet="/ciudad-640.webp 640w, /ciudad-1280.webp 1280w" sizes="(min-width: 1024px) 50vw, 100vw" width={1280} height={854} alt={isES ? "Horizonte de Nueva York junto al agua al anochecer" : "New York skyline along the waterfront at dusk"} fetchPriority="high" className="w-full h-72 sm:h-96 object-cover rounded-xl border border-yellow-500/60" />
        </div>
      </section>

      <section className="py-16 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 grid lg:grid-cols-2 gap-12">
          <div><p className="text-yellow-700 font-bold uppercase tracking-[0.2em] text-sm">{isES ? "Quiénes somos" : "Who We Are"}</p><h2 className="text-3xl sm:text-4xl font-bold mt-3">United Home Services</h2><p className="text-gray-700 text-lg leading-relaxed mt-5">{isES ? "United Home Services es una compañía con sede en Brooklyn enfocada en ayudar a familias, propietarios, compradores e inversionistas de New York a navegar necesidades importantes de bienes raíces y del hogar con orientación clara y atención personal." : "United Home Services is a Brooklyn-based company focused on helping New York families, homeowners, buyers, and investors navigate important real estate and home-related needs with clear guidance and personal attention."}</p></div>
          <div className="bg-stone-100 rounded-xl p-7 sm:p-9"><p className="text-yellow-700 font-bold uppercase tracking-[0.2em] text-sm">{isES ? "Nuestra misión" : "Our Mission"}</p><h2 className="text-2xl sm:text-3xl font-bold mt-3">{isES ? "Hacer decisiones complejas más claras" : "Making Complex Decisions Clearer"}</h2><p className="text-gray-700 leading-relaxed mt-4">{isES ? "Nuestra misión es facilitar la comprensión de decisiones complejas sobre bienes raíces y servicios del hogar, conectando a nuestros clientes con información práctica, recursos y apoyo profesional." : "Our mission is to make complex real estate and home-service decisions easier to understand by connecting clients with practical information, resources, and professional support."}</p></div>
        </div>
      </section>

      <section className="bg-stone-100 py-16 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 grid lg:grid-cols-2 gap-8">
          <div className="bg-white rounded-xl p-7 sm:p-9 border border-gray-200"><Users className="text-yellow-600" size={32} /><h2 className="text-3xl font-bold mt-4">{isES ? "A quién ayudamos" : "Who We Help"}</h2><ul className="grid sm:grid-cols-2 gap-4 mt-6">{audiences.map((item) => <li key={item} className="flex gap-2 items-center"><Check className="text-yellow-600" size={20} />{item}</li>)}</ul></div>
          <div className="bg-black text-white rounded-xl p-7 sm:p-9"><h2 className="text-3xl font-bold">{isES ? "Nuestro enfoque" : "Our Approach"}</h2><ul className="grid sm:grid-cols-2 gap-4 mt-6">{approach.map((item) => <li key={item} className="flex gap-2 items-center"><Check className="text-yellow-400" size={20} />{item}</li>)}</ul></div>
        </div>
      </section>

      <section className="bg-yellow-500 py-14">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 flex flex-col lg:flex-row lg:items-center justify-between gap-7"><h2 className="text-3xl sm:text-4xl font-bold">{isES ? "¿Necesita ayuda con su próximo paso?" : "Need Help With Your Next Step?"}</h2><div className="flex flex-col sm:flex-row gap-3"><Link to="/contact" className="bg-black text-white rounded-md px-7 py-4 font-bold text-center">{isES ? "Contactarnos" : "Contact Us"}</Link><a href="tel:3473133248" className="border-2 border-black rounded-md px-7 py-4 font-bold inline-flex justify-center items-center gap-2"><Phone size={18} />347-313-3248</a></div></div>
      </section>
    </main>
  );
}
