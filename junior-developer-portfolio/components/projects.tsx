import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { ExternalLink, Trophy } from "lucide-react"

export function Projects() {
  const technologies = ["Python", "Java", "Firebase", "JavaFX", "CSS"]
  const features = [
    "Estadísticas de equipos",
    "Estadísticas de jugadores",
    "Clasificaciones",
    "Comparar estadísticas entre equipos",
  ]

  return (
    <section id="proyectos" className="py-20 px-4 sm:px-6 lg:px-8 bg-muted/30">
      <div className="max-w-4xl mx-auto">
        <h2 className="text-3xl font-bold mb-8 text-balance">Proyecto Destacado</h2>

        <Card className="p-6 sm:p-8">
          <div className="flex items-start gap-3 mb-4">
            <Trophy className="h-8 w-8 text-accent mt-1" />
            <div>
              <h3 className="text-2xl font-semibold mb-2 text-balance">Stats Fútbol</h3>
              <p className="text-muted-foreground">Proyecto de Fin de Grado</p>
            </div>
          </div>

          <p className="text-muted-foreground leading-relaxed mb-6">
            Proyecto de fin de grado centrado en el análisis y visualización de estadísticas de fútbol. El backend
            gestiona datos obtenidos por web scraping con Python y almacenados en Firebase. El frontend se desarrolló
            con JavaFX y CSS.
          </p>

          <div className="mb-6">
            <h4 className="text-sm font-semibold mb-3 text-muted-foreground uppercase tracking-wide">Tecnologías</h4>
            <div className="flex flex-wrap gap-2">
              {technologies.map((tech) => (
                <Badge key={tech} variant="default">
                  {tech}
                </Badge>
              ))}
            </div>
          </div>

          <div>
            <h4 className="text-sm font-semibold mb-3 text-muted-foreground uppercase tracking-wide">
              Funcionalidades
            </h4>
            <ul className="space-y-2">
              {features.map((feature) => (
                <li key={feature} className="flex items-start gap-2 text-muted-foreground">
                  <span className="text-primary mt-1">•</span>
                  <span>{feature}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="mt-6 pt-6 border-t border-border">
            <a
              href="https://github.com/jorgebenitezz05/StatsFutbol.git"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-primary hover:text-primary/80 transition-colors"
            >
              Ver proyecto
              <ExternalLink className="h-4 w-4" />
            </a>
          </div>
        </Card>
      </div>
    </section>
  )
}
