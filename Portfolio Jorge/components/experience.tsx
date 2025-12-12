import { Card } from "@/components/ui/card"
import { Building2, Calendar, Briefcase } from "lucide-react"

export function Experience() {
  return (
    <section id="experiencia" className="py-20 px-4 sm:px-6 lg:px-8 overflow-hidden">
      <div className="max-w-4xl mx-auto">
        <h2 className="text-3xl sm:text-4xl font-bold mb-12 text-balance flex items-center gap-3">
          <div className="w-10 h-10 rounded-lg bg-primary/20 flex items-center justify-center">
            <Briefcase className="h-6 w-6 text-primary" />
          </div>
          Experiencia
        </h2>

        <Card className="p-6 sm:p-8 md:p-10 border-l-4 border-l-primary shadow-lg shadow-primary/10 hover:shadow-primary/20 transition-shadow">
          <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4 mb-6">
            <div>
              <h3 className="text-2xl sm:text-3xl font-bold mb-3 flex items-center gap-3 text-balance">
                <div className="w-12 h-12 rounded-xl bg-primary/20 flex items-center justify-center flex-shrink-0">
                  <Building2 className="h-6 w-6 sm:h-7 sm:w-7 text-primary" />
                </div>
                NTT Data
              </h3>
              <p className="text-lg sm:text-xl text-primary font-semibold">Prácticas Profesionales</p>
            </div>
            <div className="flex items-center gap-2 px-4 py-2 rounded-lg bg-accent/10 border border-accent/30 text-accent text-sm sm:text-base font-medium flex-shrink-0">
              <Calendar className="h-5 w-5" />
              <span>3 meses</span>
            </div>
          </div>

          <div className="space-y-5 text-card-foreground leading-relaxed">
            <p className="text-base sm:text-lg">
              Durante mi periodo de prácticas en NTT Data, completé un itinerario formativo y práctico centrado en el
              manejo de datos y el ecosistema Spark. El primer mes estuvo orientado a adquirir bases sólidas en SQL,
              PySpark y Microsoft Fabric, desarrollando ejercicios guiados y proyectos internos de aprendizaje.
            </p>
            <p className="text-base sm:text-lg">
              En los meses siguientes participé en tareas asociadas a procesos ETL y al uso de Spark SQL, donde pude
              aplicar lo aprendido para transformar, limpiar y estructurar datos dentro de pipelines reales. Durante
              esta etapa colaboré con el equipo en el desarrollo de las soluciones, trabajando con buenas prácticas,
              organización de código y conceptos fundamentales de procesamiento distribuido.
            </p>
          </div>
        </Card>
      </div>
    </section>
  )
}
