export function Hero() {
  return (
    <section
      id="inicio"
      className="min-h-screen flex items-center justify-center px-4 sm:px-6 lg:px-8 overflow-hidden relative"
    >
      <div className="absolute inset-0 bg-gradient-to-br from-blue-950/5 via-transparent to-blue-900/5 pointer-events-none" />
      <div className="max-w-4xl mx-auto text-center w-full relative z-10">
        <div className="mb-6 inline-block">
          <div className="w-20 h-20 sm:w-24 sm:h-24 rounded-full bg-gradient-to-br from-blue-950 to-blue-900 mx-auto flex items-center justify-center shadow-lg shadow-blue-950/20">
            <span className="text-3xl sm:text-4xl font-bold text-white">JB</span>
          </div>
        </div>
        <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-balance bg-gradient-to-r from-foreground via-blue-950 to-blue-900 bg-clip-text mb-6 text-foreground">
          Jorge Benítez Lladó
        </h1>
        <p className="text-xl sm:text-2xl md:text-3xl font-semibold mb-6 text-balance text-slate-300">
          Desarrollador Backend Junior
        </p>
        <p className="text-base sm:text-lg md:text-xl max-w-2xl mx-auto text-balance px-2 mb-8 text-chart-3">
          Java · SQL · Hibernate · Git
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
          <a
            href="#contacto"
            className="inline-flex items-center justify-center px-8 py-4 rounded-xl bg-blue-950 text-white hover:bg-blue-900 transition-all text-base sm:text-lg font-semibold shadow-lg shadow-blue-950/30 hover:shadow-xl hover:shadow-blue-950/40 hover:scale-105"
          >
            Contáctame
          </a>
          <a
            href="#proyectos"
            className="inline-flex items-center justify-center px-8 py-4 rounded-xl bg-secondary border border-border text-foreground hover:bg-secondary/80 transition-all text-base sm:text-lg font-semibold hover:scale-105"
          >
            Ver Proyectos
          </a>
        </div>
      </div>
    </section>
  )
}
