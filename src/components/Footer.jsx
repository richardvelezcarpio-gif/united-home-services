import { Link } from "react-router-dom";

export default function Footer({ language }) {
  const isES = language === "es";

  return (
    <footer className="bg-black text-white border-t border-yellow-500">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 pt-14 pb-28 md:pb-14">
        <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-10">
          <div>
            <img src="/logo-320.webp" width={320} height={320} alt="United Home Services NY" className="w-36 h-auto mb-5" />
            <p className="text-gray-300 leading-relaxed text-sm">{isES ? "Orientación clara y apoyo profesional para necesidades inmobiliarias y del hogar en New York." : "Clear guidance and professional support for real estate and home-related needs in New York."}</p>
          </div>
          <div>
            <h3 className="font-bold text-yellow-400 mb-4">{isES ? "Enlaces" : "Quick Links"}</h3>
            <ul className="space-y-3 text-gray-300"><li><Link to="/">{isES ? "Inicio" : "Home"}</Link></li><li><Link to="/services">{isES ? "Servicios" : "Services"}</Link></li><li><Link to="/about">{isES ? "Nosotros" : "About Us"}</Link></li><li><Link to="/resources">{isES ? "Recursos" : "Resources"}</Link></li><li><Link to="/contact">{isES ? "Contacto" : "Contact"}</Link></li></ul>
          </div>
          <div>
            <h3 className="font-bold text-yellow-400 mb-4">{isES ? "Servicios" : "Services"}</h3>
            <ul className="space-y-3 text-gray-300 text-sm"><li><Link to="/services/buy-sell">{isES ? "Compra y Venta" : "Buying & Selling"}</Link></li><li><Link to="/services/mortgage-refinancing">{isES ? "Hipoteca" : "Mortgage"}</Link></li><li><Link to="/services/foreclosure-assistance">Foreclosure</Link></li><li><Link to="/services/legal-documents">{isES ? "Documentos" : "Documents"}</Link></li><li><Link to="/services/investment-properties">{isES ? "Inversión" : "Investment"}</Link></li></ul>
          </div>
          <div>
            <h3 className="font-bold text-yellow-400 mb-4">{isES ? "Contacto" : "Contact"}</h3>
            <ul className="space-y-3 text-gray-300 text-sm"><li><a href="tel:3473133248">347-313-3248</a></li><li><a href="mailto:unitedhomeservicesny@gmail.com" className="break-all">unitedhomeservicesny@gmail.com</a></li><li>1510 Gates Ave<br />Brooklyn, NY</li></ul>
          </div>
          <div>
            <h3 className="font-bold text-yellow-400 mb-4">{isES ? "Horario" : "Hours"}</h3>
            <ul className="space-y-3 text-gray-300 text-sm"><li>{isES ? "Lunes–Viernes" : "Monday–Friday"}<br />9:00 AM–6:00 PM</li><li>{isES ? "Sábado" : "Saturday"}<br />10:00 AM–3:00 PM</li><li>{isES ? "Domingo: con cita" : "Sunday: By appointment"}</li></ul>
          </div>
        </div>
        <div className="border-t border-gray-800 mt-10 pt-6 text-center text-gray-400 text-sm">
          © 2026 United Home Services. All Rights Reserved.
        </div>
      </div>
    </footer>
  );
}
