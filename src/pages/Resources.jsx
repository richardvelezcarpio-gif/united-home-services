import { Link } from "react-router-dom";

export default function Resources({ language }) {
  const isES = language === "es";

  const resources = [
    { title: isES ? "Compra de vivienda" : "Home Buying", path: "/services/buy-sell" },
    { title: isES ? "Preparación hipotecaria" : "Mortgage Preparation", path: "/services/mortgage-refinancing" },
    { title: isES ? "Orientación sobre crédito" : "Credit Guidance", path: "/services/credit-finance" },
    { title: isES ? "Ayuda con Foreclosure" : "Foreclosure Assistance", path: "/services/foreclosure-assistance" },
  ];

  return (
    <main className="min-h-[70vh] bg-[#f7f5f0] px-6 py-16 text-black">
      <div className="max-w-7xl mx-auto">
        <p className="text-[#c8912b] font-semibold uppercase tracking-widest">
          United Home Services
        </p>

        <h1 className="text-5xl font-serif font-bold mt-2">
          {isES ? "Recursos" : "Resources"}
        </h1>

        <p className="mt-4 text-gray-600 max-w-2xl">
          {isES
            ? "Explore orientación sobre compra de vivienda, hipotecas, crédito y ejecuciones hipotecarias en Nueva York."
            : "Explore New York guidance on home buying, mortgages, credit, and foreclosure."}
        </p>

        <div className="grid md:grid-cols-4 gap-6 mt-12">
          {resources.map(({ title, path }) => (
            <div key={path} className="bg-white rounded-3xl p-6 shadow-md border">
              <div className="w-14 h-14 rounded-2xl bg-[#f3eadb] flex items-center justify-center text-[#c8912b] text-2xl mb-5">
                📄
              </div>

              <p className="text-sm font-semibold text-[#c8912b]">
                {isES ? "Recurso" : "Resource"}
              </p>

              <h2 className="text-xl font-serif font-bold mt-2 mb-4">
                {title}
              </h2>

              <p className="text-gray-600 text-sm mb-6">
                {isES
                  ? "Información preparada para ayudarte a entender mejor tu caso."
                  : "Information prepared to help you better understand your case."}
              </p>

              <Link to={path} className="block text-center w-full px-4 py-3 rounded-xl bg-[#c8912b] text-white font-semibold hover:bg-[#a87520] transition">
                {isES ? "Ver orientación" : "View Guidance"}
              </Link>
            </div>
          ))}
        </div>
      </div>
    </main>
  );
}