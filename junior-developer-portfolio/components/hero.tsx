export function Hero() {
  return (
    <section id="inicio" className="min-h-screen flex items-center justify-center px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto text-center">
        <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold mb-4 text-balance">Jorge Benítez Lladó</h1>
        <p className="text-xl sm:text-2xl text-muted-foreground mb-6 text-balance">Desarrollador Backend Junior</p>
        <p className="text-base sm:text-lg text-muted-foreground max-w-2xl mx-auto text-balance">
          Java · Hibernate · MySQL · Git · GitHub
        </p>
        <div className="mt-8">
          <a
            href="#contacto"
            className="inline-flex items-center justify-center px-6 py-3 rounded-lg bg-primary text-primary-foreground hover:bg-primary/90 transition-colors"
          >
            Contáctame
          </a>
        </div>
      </div>
    </section>
  )
}
