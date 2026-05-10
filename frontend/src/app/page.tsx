import Image from "next/image";
import { getEngineeringProjects, getArtProducts } from "@/lib/odoo";
import { Hammer, Palette, ShoppingCart, ArrowRight, Github, Linkedin } from "lucide-react";

export default async function Home() {
  // Intentamos traer datos de Odoo (con fallback si no hay conexión)
  let projects: any[] = [];
  let products: any[] = [];
  let error = null;

  try {
    // Nota: Solo funcionará si el .env está bien configurado
    projects = await getEngineeringProjects();
    products = await getArtProducts();
  } catch (e: any) {
    error = e.message;
    // Datos mock para que la página no se vea vacía en el demo
    projects = [
      { id: 1, name: "Sistema de Control Industrial X-1", description: "Arquitectura de backend para monitoreo de sensores en tiempo real." },
      { id: 2, name: "Optimización de Flujos de Trabajo", description: "Implementación de algoritmos de eficiencia en procesos de manufactura." }
    ];
    products = [
      { id: 1, name: "Atardecer en los Andes", list_price: 1500, image_url: "https://images.unsplash.com/photo-1518709268805-4e9042af9f23" },
      { id: 2, name: "Abstracto No. 5", list_price: 2200, image_url: "https://images.unsplash.com/photo-1541701494587-cb58502866ab" }
    ];
  }

  return (
    <div className="min-h-screen bg-slate-950 text-slate-50 font-sans selection:bg-indigo-500/30">
      {/* Hero Section con Gradiente Picante */}
      <header className="relative h-screen flex flex-col items-center justify-center overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(79,70,229,0.15),transparent_50%)]" />
        <div className="z-10 text-center px-4">
          <h1 className="text-6xl md:text-8xl font-black tracking-tighter bg-clip-text text-transparent bg-gradient-to-b from-white to-slate-500 mb-6">
            AUGUSTO BARALO
          </h1>
          <p className="text-xl md:text-2xl text-slate-400 font-light max-w-2xl mx-auto mb-10 leading-relaxed">
            Ingeniería de Sistemas <span className="text-indigo-400">•</span> Arte Visual <span className="text-indigo-400">•</span> Soluciones Headless
          </p>
          <div className="flex gap-4 justify-center">
            <button className="px-8 py-4 bg-indigo-600 hover:bg-indigo-500 transition-all rounded-full font-bold flex items-center gap-2 group">
              Ver Proyectos <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </button>
            <button className="px-8 py-4 bg-white/5 hover:bg-white/10 backdrop-blur-sm border border-white/10 transition-all rounded-full font-bold">
              Tienda de Arte
            </button>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-6 py-24 space-y-48">
        
        {/* Sección de Ingeniería */}
        <section id="engineering">
          <div className="flex items-center gap-4 mb-12">
            <div className="p-3 bg-indigo-500/10 rounded-2xl border border-indigo-500/20">
              <Hammer className="w-8 h-8 text-indigo-400" />
            </div>
            <h2 className="text-4xl font-bold tracking-tight">Ingeniería & Backend</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {projects.map((project) => (
              <div key={project.id} className="group p-8 bg-white/5 border border-white/10 rounded-3xl hover:bg-white/10 transition-all cursor-pointer">
                <h3 className="text-2xl font-bold mb-4 group-hover:text-indigo-400 transition-colors">{project.name}</h3>
                <p className="text-slate-400 leading-relaxed mb-6">
                  {project.description || "Proyecto técnico desarrollado con los más altos estándares de arquitectura y escalabilidad."}
                </p>
                <span className="text-xs font-mono text-indigo-500 uppercase tracking-widest bg-indigo-500/10 px-3 py-1 rounded-full">Odoo Integrated</span>
              </div>
            ))}
          </div>
        </section>

        {/* Sección de Arte */}
        <section id="art">
          <div className="flex items-center gap-4 mb-12">
            <div className="p-3 bg-pink-500/10 rounded-2xl border border-pink-500/20">
              <Palette className="w-8 h-8 text-pink-400" />
            </div>
            <h2 className="text-4xl font-bold tracking-tight">Galería de Arte</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {products.map((product) => (
              <div key={product.id} className="group relative aspect-[4/5] overflow-hidden rounded-3xl bg-slate-900 border border-white/5">
                {product.image_url ? (
                  <img src={product.image_url} alt={product.name} className="object-cover w-full h-full grayscale group-hover:grayscale-0 group-hover:scale-105 transition-all duration-700" />
                ) : (
                  <div className="w-full h-full flex items-center justify-center text-slate-700 font-bold uppercase tracking-widest italic">Sin Imagen</div>
                )}
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity p-8 flex flex-col justify-end">
                  <h3 className="text-xl font-bold">{product.name}</h3>
                  <p className="text-pink-400 font-mono">${product.list_price}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

      </main>

      {/* Footer Minimalista */}
      <footer className="border-t border-white/5 py-24 text-center">
        <div className="flex justify-center gap-6 mb-8">
          <Linkedin className="w-6 h-6 text-slate-500 hover:text-white cursor-pointer transition-colors" />
          <Github className="w-6 h-6 text-slate-500 hover:text-white cursor-pointer transition-colors" />
        </div>
        <p className="text-slate-600 text-sm font-mono uppercase tracking-widest">
          &copy; 2026 Augusto Baralo • Powered by Odoo & Next.js
        </p>
      </footer>
    </div>
  );
}
