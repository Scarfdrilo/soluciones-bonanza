"use client";

import { useState } from "react";

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-blue-900 to-slate-900">
      {/* Header */}
      <header className="fixed w-full top-0 z-50 bg-slate-900/90 backdrop-blur-sm border-b border-blue-500/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-4">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-gradient-to-r from-blue-500 to-cyan-400 rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-xl">B</span>
              </div>
              <div>
                <h1 className="text-white font-bold text-lg leading-tight">Soluciones Integrales</h1>
                <p className="text-cyan-400 text-sm font-medium">BONANZA</p>
              </div>
            </div>
            
            {/* Desktop Menu */}
            <nav className="hidden md:flex items-center space-x-8">
              <a href="#servicios" className="text-gray-300 hover:text-cyan-400 transition-colors">Servicios</a>
              <a href="#nosotros" className="text-gray-300 hover:text-cyan-400 transition-colors">Nosotros</a>
              <a href="#contacto" className="text-gray-300 hover:text-cyan-400 transition-colors">Contacto</a>
              <button className="bg-gradient-to-r from-blue-500 to-cyan-400 text-white px-6 py-2 rounded-full font-medium hover:shadow-lg hover:shadow-cyan-500/25 transition-all">
                Cotizar
              </button>
            </nav>

            {/* Mobile Menu Button */}
            <button 
              className="md:hidden text-white"
              onClick={() => setMenuOpen(!menuOpen)}
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={menuOpen ? "M6 18L18 6M6 6l12 12" : "M4 6h16M4 12h16M4 18h16"} />
              </svg>
            </button>
          </div>

          {/* Mobile Menu */}
          {menuOpen && (
            <nav className="md:hidden pb-4 space-y-3">
              <a href="#servicios" className="block text-gray-300 hover:text-cyan-400 transition-colors">Servicios</a>
              <a href="#nosotros" className="block text-gray-300 hover:text-cyan-400 transition-colors">Nosotros</a>
              <a href="#contacto" className="block text-gray-300 hover:text-cyan-400 transition-colors">Contacto</a>
            </nav>
          )}
        </div>
      </header>

      {/* Hero Section */}
      <section className="pt-32 pb-20 px-4">
        <div className="max-w-7xl mx-auto text-center">
          <div className="inline-flex items-center bg-blue-500/10 border border-blue-500/20 rounded-full px-4 py-2 mb-8">
            <span className="text-cyan-400 text-sm font-medium">🏦 Powered by Arcus</span>
          </div>
          
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold text-white mb-6 leading-tight">
            Soluciones Financieras
            <span className="block text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-cyan-400">
              Integrales
            </span>
          </h1>
          
          <p className="text-gray-400 text-lg md:text-xl max-w-2xl mx-auto mb-10">
            Transformamos la manera en que tu empresa gestiona pagos y cobros. 
            Tecnología de punta para impulsar tu crecimiento.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a href="#contacto" className="bg-gradient-to-r from-blue-500 to-cyan-400 text-white px-8 py-4 rounded-full font-semibold text-lg hover:shadow-xl hover:shadow-cyan-500/25 transition-all transform hover:scale-105">
              Comenzar Ahora
            </a>
            <a href="#servicios" className="border border-blue-500/50 text-white px-8 py-4 rounded-full font-semibold text-lg hover:bg-blue-500/10 transition-all">
              Ver Servicios
            </a>
          </div>
        </div>

        {/* Stats */}
        <div className="max-w-4xl mx-auto mt-20 grid grid-cols-2 md:grid-cols-4 gap-8">
          {[
            { number: "500+", label: "Clientes" },
            { number: "99.9%", label: "Uptime" },
            { number: "$50M+", label: "Procesados" },
            { number: "24/7", label: "Soporte" },
          ].map((stat, i) => (
            <div key={i} className="text-center">
              <p className="text-3xl md:text-4xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-cyan-400">{stat.number}</p>
              <p className="text-gray-400 mt-1">{stat.label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Services Section */}
      <section id="servicios" className="py-20 px-4 bg-slate-900/50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-bold text-white mb-4">Nuestros Servicios</h2>
            <p className="text-gray-400 text-lg max-w-2xl mx-auto">
              Ofrecemos soluciones completas para todas tus necesidades financieras empresariales
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                icon: "💳",
                title: "Procesamiento de Pagos",
                description: "Acepta pagos de múltiples fuentes con comisiones competitivas y liquidación rápida."
              },
              {
                icon: "🏧",
                title: "Pagos de Servicios",
                description: "Infraestructura para recibir pagos de servicios con la tecnología de Arcus."
              },
              {
                icon: "📊",
                title: "Dashboard Analítico",
                description: "Visualiza todas tus transacciones en tiempo real con reportes detallados."
              },
              {
                icon: "🔐",
                title: "Seguridad Avanzada",
                description: "Protección de datos con encriptación de nivel bancario y cumplimiento normativo."
              },
              {
                icon: "🔄",
                title: "Conciliación Automática",
                description: "Automatiza la conciliación de tus movimientos y ahorra tiempo valioso."
              },
              {
                icon: "📱",
                title: "API Integrada",
                description: "Conecta nuestros servicios con tu sistema existente de forma sencilla."
              }
            ].map((service, i) => (
              <div key={i} className="bg-gradient-to-br from-slate-800 to-slate-900 p-8 rounded-2xl border border-blue-500/20 hover:border-cyan-400/50 transition-all group hover:shadow-xl hover:shadow-cyan-500/10">
                <div className="text-4xl mb-4">{service.icon}</div>
                <h3 className="text-xl font-bold text-white mb-3 group-hover:text-cyan-400 transition-colors">{service.title}</h3>
                <p className="text-gray-400">{service.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="nosotros" className="py-20 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl md:text-5xl font-bold text-white mb-6">
                ¿Por qué elegir
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-cyan-400"> Bonanza</span>?
              </h2>
              <p className="text-gray-400 text-lg mb-8">
                Somos tu aliado estratégico en soluciones financieras. Con años de experiencia 
                y la tecnología más avanzada, te ayudamos a optimizar tus operaciones.
              </p>
              
              <div className="space-y-4">
                {[
                  "Integración con Arcus para máxima confiabilidad",
                  "Soporte técnico especializado 24/7",
                  "Comisiones transparentes sin costos ocultos",
                  "Implementación rápida en menos de 48 horas"
                ].map((item, i) => (
                  <div key={i} className="flex items-center space-x-3">
                    <div className="w-6 h-6 bg-gradient-to-r from-blue-500 to-cyan-400 rounded-full flex items-center justify-center flex-shrink-0">
                      <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                    </div>
                    <span className="text-gray-300">{item}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-gradient-to-br from-slate-800 to-slate-900 p-8 rounded-3xl border border-blue-500/20">
              <div className="text-center mb-8">
                <div className="inline-flex items-center justify-center w-20 h-20 bg-gradient-to-r from-blue-500 to-cyan-400 rounded-2xl mb-4">
                  <span className="text-4xl">🏦</span>
                </div>
                <h3 className="text-2xl font-bold text-white">Arcus Partner</h3>
                <p className="text-cyan-400">Socio Certificado</p>
              </div>
              
              <div className="space-y-4 text-center">
                <p className="text-gray-400">
                  Como socios certificados de Arcus, ofrecemos acceso a la infraestructura 
                  de pagos más robusta de México.
                </p>
                <div className="inline-block bg-blue-500/10 border border-blue-500/30 rounded-lg px-4 py-2">
                  <span className="text-cyan-400 font-mono text-sm">ID: 706969140395121342</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contacto" className="py-20 px-4 bg-slate-900/50">
        <div className="max-w-3xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-5xl font-bold text-white mb-4">Contáctanos</h2>
            <p className="text-gray-400 text-lg">
              ¿Listo para transformar tu negocio? Escríbenos y te contactamos en menos de 24 horas.
            </p>
          </div>

          <form className="bg-gradient-to-br from-slate-800 to-slate-900 p-8 rounded-3xl border border-blue-500/20">
            <div className="grid md:grid-cols-2 gap-6 mb-6">
              <div>
                <label className="block text-gray-300 mb-2 font-medium">Nombre</label>
                <input 
                  type="text" 
                  className="w-full bg-slate-700/50 border border-slate-600 rounded-xl px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-cyan-400 transition-colors"
                  placeholder="Tu nombre"
                />
              </div>
              <div>
                <label className="block text-gray-300 mb-2 font-medium">Empresa</label>
                <input 
                  type="text" 
                  className="w-full bg-slate-700/50 border border-slate-600 rounded-xl px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-cyan-400 transition-colors"
                  placeholder="Nombre de tu empresa"
                />
              </div>
            </div>
            
            <div className="mb-6">
              <label className="block text-gray-300 mb-2 font-medium">Email</label>
              <input 
                type="email" 
                className="w-full bg-slate-700/50 border border-slate-600 rounded-xl px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-cyan-400 transition-colors"
                placeholder="tu@email.com"
              />
            </div>
            
            <div className="mb-6">
              <label className="block text-gray-300 mb-2 font-medium">Teléfono</label>
              <input 
                type="tel" 
                className="w-full bg-slate-700/50 border border-slate-600 rounded-xl px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-cyan-400 transition-colors"
                placeholder="+52 (55) 1234-5678"
              />
            </div>
            
            <div className="mb-8">
              <label className="block text-gray-300 mb-2 font-medium">Mensaje</label>
              <textarea 
                rows={4}
                className="w-full bg-slate-700/50 border border-slate-600 rounded-xl px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-cyan-400 transition-colors resize-none"
                placeholder="¿Cómo podemos ayudarte?"
              ></textarea>
            </div>
            
            <button 
              type="submit"
              className="w-full bg-gradient-to-r from-blue-500 to-cyan-400 text-white py-4 rounded-xl font-semibold text-lg hover:shadow-xl hover:shadow-cyan-500/25 transition-all transform hover:scale-[1.02]"
            >
              Enviar Mensaje
            </button>
          </form>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 px-4 border-t border-blue-500/20">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <div className="flex items-center space-x-3 mb-6 md:mb-0">
              <div className="w-10 h-10 bg-gradient-to-r from-blue-500 to-cyan-400 rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-xl">B</span>
              </div>
              <div>
                <h1 className="text-white font-bold leading-tight">Soluciones Integrales</h1>
                <p className="text-cyan-400 text-sm font-medium">BONANZA</p>
              </div>
            </div>
            
            <div className="flex items-center space-x-6 text-gray-400 text-sm">
              <span>© 2024 Soluciones Integrales Bonanza</span>
              <span className="hidden md:inline">|</span>
              <span className="hidden md:inline">Powered by Arcus</span>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
