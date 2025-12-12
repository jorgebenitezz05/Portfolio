import { Card } from "@/components/ui/card"
import { User } from "lucide-react"

export function About() {
  return (
    <section id="sobre-mi" className="py-20 px-4 sm:px-6 lg:px-8 overflow-hidden">
      <div className="max-w-4xl mx-auto">
        <h2 className="text-3xl sm:text-4xl font-bold mb-12 text-balance flex items-center gap-3">
          <div className="w-10 h-10 rounded-lg bg-primary/20 flex items-center justify-center">
            <User className="h-6 w-6 text-primary" />
          </div>
          Sobre mí
        </h2>
        <Card className="p-6 sm:p-8 md:p-10 border-l-4 border-l-primary shadow-lg shadow-primary/5">
          <div className="prose prose-lg max-w-none">
            <p className="text-card-foreground leading-relaxed mb-6 text-base sm:text-lg">
              Soy un desarrollador Backend Junior con formación en Java, JavaFX, MySQL, Hibernate, Git y SQL, además de
              experiencia práctica en procesos ETL, PySpark y Microsoft Fabric durante mis prácticas.
            </p>
            <p className="text-card-foreground leading-relaxed mb-6 text-base sm:text-lg">
              Me apasiona la tecnología desde pequeño y mantengo un enfoque constante en la mejora continua, el
              aprendizaje y la resolución eficiente de problemas. Me considero una persona responsable, organizada y con
              un fuerte sentido del trabajo en equipo. Disfruto desarrollar soluciones limpias, estructuradas y
              orientadas a buenas prácticas, siempre buscando aportar valor en cada proyecto.
            </p>
            <p className="text-card-foreground leading-relaxed mb-6 text-base sm:text-lg">
              Mi objetivo profesional es seguir creciendo en el ámbito Backend y contribuir en entornos donde pueda
              evolucionar tanto técnica como profesionalmente.
            </p>
            <p className="text-primary font-bold italic text-lg sm:text-xl">Never Give Up.</p>
          </div>
        </Card>
      </div>
    </section>
  )
}
