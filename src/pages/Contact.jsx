import { Clock3, Mail, MapPin, MessageCircle, Phone } from "lucide-react";

const whatsappUrl = "https://wa.me/13473133248?text=Hello%2C%20I%E2%80%99m%20interested%20in%20learning%20more%20about%20United%20Home%20Services.";

export default function Contact({ language }) {
  const isES = language === "es";

  function handleSubmit(event) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const subject = encodeURIComponent(`United Home Services request from ${data.get("name")}`);
    const body = encodeURIComponent(`Full Name: ${data.get("name")}\nPhone: ${data.get("phone")}\nEmail: ${data.get("email")}\nHelp with: ${data.get("service")}\n\nMessage:\n${data.get("message")}`);
    window.location.assign(`mailto:unitedhomeservicesny@gmail.com?subject=${subject}&body=${body}`);
  }

  return (
    <main className="bg-stone-100 text-gray-950">
      <section className="bg-black text-white border-b-4 border-yellow-500 py-16 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6"><p className="text-yellow-400 font-bold uppercase tracking-[0.2em] text-sm">United Home Services NY</p><h1 className="text-4xl sm:text-6xl font-bold mt-4">{isES ? "Hablemos sobre lo que necesita" : "Let’s Talk About What You Need"}</h1><p className="text-gray-300 text-lg mt-5 max-w-2xl">{isES ? "Comuníquese para solicitar información o conversar sobre su próximo paso." : "Contact us to request information or discuss your next step."}</p></div>
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 py-16 sm:py-20 grid lg:grid-cols-[0.85fr_1.15fr] gap-10">
        <div className="space-y-6">
          <div className="bg-white rounded-xl border border-gray-200 p-7 shadow-sm"><h2 className="text-2xl font-bold">United Home Services NY</h2><ul className="space-y-5 mt-6 text-gray-700"><li className="flex gap-3"><MapPin className="text-yellow-600 shrink-0" /><span>1510 Gates Ave<br />Brooklyn, NY</span></li><li className="flex gap-3"><Phone className="text-yellow-600 shrink-0" /><a href="tel:3473133248">347-313-3248</a></li><li className="flex gap-3"><Mail className="text-yellow-600 shrink-0" /><a href="mailto:unitedhomeservicesny@gmail.com" className="break-all">unitedhomeservicesny@gmail.com</a></li></ul><div className="grid sm:grid-cols-2 gap-3 mt-7"><a href="tel:3473133248" className="bg-black text-white rounded-md px-5 py-3 font-bold inline-flex items-center justify-center gap-2"><Phone size={18} />{isES ? "Llamar ahora" : "Call Now"}</a><a href={whatsappUrl} target="_blank" rel="noreferrer" className="bg-[#25D366] text-white rounded-md px-5 py-3 font-bold inline-flex items-center justify-center gap-2"><MessageCircle size={18} />WhatsApp</a></div></div>
          <div className="bg-white rounded-xl border border-gray-200 p-7"><h2 className="text-xl font-bold flex items-center gap-2"><Clock3 className="text-yellow-600" />{isES ? "Horario" : "Hours"}</h2><dl className="grid grid-cols-2 gap-y-3 mt-5 text-gray-700"><dt>{isES ? "Lunes–Viernes" : "Monday–Friday"}</dt><dd className="text-right">9:00 AM–6:00 PM</dd><dt>{isES ? "Sábado" : "Saturday"}</dt><dd className="text-right">10:00 AM–3:00 PM</dd><dt>{isES ? "Domingo" : "Sunday"}</dt><dd className="text-right">{isES ? "Con cita" : "By appointment"}</dd></dl></div>
        </div>

        <form onSubmit={handleSubmit} className="bg-white rounded-xl border border-gray-200 p-6 sm:p-9 shadow-sm">
          <h2 className="text-3xl font-bold">{isES ? "Enviar una solicitud" : "Send a Request"}</h2><p className="text-gray-600 mt-2">{isES ? "Complete el formulario y se abrirá su aplicación de correo para enviarlo." : "Complete the form and your email application will open to send it."}</p>
          <div className="grid sm:grid-cols-2 gap-5 mt-7">
            <label className="font-bold text-sm">{isES ? "Nombre completo" : "Full Name"}<input name="name" required autoComplete="name" className="mt-2 w-full border border-gray-300 rounded-md px-4 py-3 font-normal focus:outline-none focus:ring-2 focus:ring-yellow-500" /></label>
            <label className="font-bold text-sm">{isES ? "Teléfono" : "Phone"}<input name="phone" required type="tel" autoComplete="tel" className="mt-2 w-full border border-gray-300 rounded-md px-4 py-3 font-normal focus:outline-none focus:ring-2 focus:ring-yellow-500" /></label>
            <label className="font-bold text-sm sm:col-span-2">Email<input name="email" required type="email" autoComplete="email" className="mt-2 w-full border border-gray-300 rounded-md px-4 py-3 font-normal focus:outline-none focus:ring-2 focus:ring-yellow-500" /></label>
            <label className="font-bold text-sm sm:col-span-2">{isES ? "¿Con qué necesita ayuda?" : "What do you need help with?"}<select name="service" required defaultValue="" className="mt-2 w-full border border-gray-300 rounded-md px-4 py-3 bg-white font-normal focus:outline-none focus:ring-2 focus:ring-yellow-500"><option value="" disabled>{isES ? "Seleccione un servicio" : "Select a service"}</option><option>Buying & Selling</option><option>Mortgage & Refinancing</option><option>Foreclosure Assistance</option><option>Legal & Document Support</option><option>Investment Properties</option><option>Credit & Financial Guidance</option><option>Other</option></select></label>
            <label className="font-bold text-sm sm:col-span-2">{isES ? "Mensaje" : "Message"}<textarea name="message" required rows="5" className="mt-2 w-full border border-gray-300 rounded-md px-4 py-3 font-normal resize-y focus:outline-none focus:ring-2 focus:ring-yellow-500" /></label>
          </div>
          <button type="submit" className="mt-6 w-full sm:w-auto bg-yellow-500 text-black rounded-md px-8 py-4 font-bold hover:bg-yellow-400">{isES ? "Enviar solicitud" : "Send Request"}</button>
        </form>
      </section>
    </main>
  );
}
