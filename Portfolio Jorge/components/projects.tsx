import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { ExternalLink, Trophy, Rocket } from "lucide-react"

export function Projects() {
  const technologies = ["Python", "Java", "Firebase", "JavaFX", "CSS", "API REST"]
  const features = [
    "Estadísticas de equipos",
    "Estadísticas de jugadores",
    "Clasificaciones",
    "Comparar estadísticas entre equipos",
    "Integración con API REST para datos en tiempo real",
  ]

  return (
    <section id="proyectos" className="py-20 px-4 sm:px-6 lg:px-8 bg-secondary/30 overflow-hidden">
      <div className="max-w-4xl mx-auto">
        <h2 className="text-3xl sm:text-4xl font-bold mb-12 text-balance flex items-center gap-3">
          <div className="w-10 h-10 rounded-lg bg-accent/20 flex items-center justify-center">
            <Rocket className="h-6 w-6 text-accent" />
          </div>
          Proyecto Destacado
        </h2>

        <Card className="p-6 sm:p-8 md:p-10 border-l-4 border-l-accent shadow-lg shadow-accent/10 hover:shadow-accent/20 transition-shadow">
          <div className="flex items-start gap-4 mb-6">
            <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-accent to-primary flex items-center justify-center flex-shrink-0 shadow-lg">
              <Trophy className="h-7 w-7 sm:h-8 sm:w-8 text-background" />
            </div>
            <div>
              <h3 className="text-2xl sm:text-3xl font-bold mb-2 text-balance">Stats Fútbol</h3>
              <p className="text-base sm:text-lg text-accent font-semibold">Proyecto de Fin de Grado</p>
            </div>
          </div>

          <p className="text-base sm:text-lg text-card-foreground leading-relaxed mb-8">
            Proyecto de fin de grado centrado en el análisis y visualización de estadísticas de fútbol. El backend
            gestiona datos obtenidos por web scraping con Python y expuestos mediante una API REST, almacenados en
            Firebase. El frontend se desarrolló con JavaFX y CSS, consumiendo la API para mostrar datos en tiempo real.
          </p>

          <div className="mb-8">
            <h4 className="text-sm font-bold mb-4 text-muted-foreground uppercase tracking-wider flex items-center gap-2">
              <span className="w-1 h-4 bg-primary rounded-full" />
              Tecnologías
            </h4>
            <div className="flex flex-wrap gap-3">
              {technologies.map((tech) => (
                <Badge
                  key={tech}
                  variant="default"
                  className="text-sm sm:text-base px-4 py-2 font-medium hover:scale-105 transition-transform"
                >
                  {tech}
                </Badge>
              ))}
            </div>
          </div>

          <div className="mb-8">
            <h4 className="text-sm font-bold mb-4 text-muted-foreground uppercase tracking-wider flex items-center gap-2">
              <span className="w-1 h-4 bg-accent rounded-full" />
              Funcionalidades
            </h4>
            <ul className="space-y-3">
              {features.map((feature) => (
                <li key={feature} className="flex items-start gap-3 text-card-foreground text-base sm:text-lg">
                  <span className="w-2 h-2 rounded-full bg-primary mt-2 flex-shrink-0" />
                  <span>{feature}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="pt-6 border-t border-border">
            <a
              href="https://github.com/jorgebenitezz05/StatsFutbol.git"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-primary text-primary-foreground hover:bg-primary/90 transition-all text-base sm:text-lg font-semibold shadow-lg shadow-primary/30 hover:shadow-xl hover:scale-105"
            >
              Ver proyecto
              <ExternalLink className="h-5 w-5" />
            </a>
          </div>
        </Card>
      </div>
    </section>
  )
}
