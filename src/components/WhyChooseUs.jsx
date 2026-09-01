import { CalendarCheck, Handshake, MessageSquare, ShieldCheck, Wrench } from "lucide-react";

export default function WhyChooseUs({ language }) {
  const isES = language === "es";
  const reasons = [
    { icon: ShieldCheck, en: "Professional Service", es: "Servicio profesional" },
    { icon: MessageSquare, en: "Clear Communication", es: "Comunicación clara" },
    { icon: CalendarCheck, en: "Reliable Scheduling", es: "Horarios confiables" },
    { icon: Wrench, en: "Quality Workmanship", es: "Trabajo de calidad" },
    { icon: Handshake, en: "Customer-Focused Service", es: "Atención al cliente" },
  ];

  return (
    <section className="bg-black text-white py-16 sm:py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="max-w-2xl mb-10">
          <p className="text-yellow-400 font-bold uppercase tracking-[0.2em] text-sm">
            {isES ? "Por qué elegirnos" : "Why Choose United Home Services"}
          </p>
          <h2 className="text-3xl sm:text-4xl font-bold mt-3">
            {isES ? "Servicio claro de principio a fin" : "Straightforward service from start to finish"}
          </h2>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-4">
          {reasons.map(({ icon: Icon, en, es }) => (
            <div key={en} className="border border-gray-700 rounded-xl p-5 bg-white/5">
              <Icon className="text-yellow-400 mb-4" size={28} aria-hidden="true" />
              <h3 className="font-bold leading-snug">{isES ? es : en}</h3>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
