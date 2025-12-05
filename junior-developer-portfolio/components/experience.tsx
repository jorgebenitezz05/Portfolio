import { Card } from "@/components/ui/card"
import { Building2, Calendar } from "lucide-react"

export function Experience() {
  return (
    <section id="experiencia" className="py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto">
        <h2 className="text-3xl font-bold mb-8 text-balance">Experiencia</h2>

        <Card className="p-6 sm:p-8 bg-gradient-to-br from-blue-50 to-blue-100/50 border-blue-200">
          <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4 mb-4">
            <div>
              <h3 className="text-2xl font-semibold mb-2 flex items-center gap-2 text-blue-900">
                <Building2 className="h-6 w-6 text-blue-600" />
                NTT Data
              </h3>
              <p className="text-lg text-blue-700">Prácticas Profesionales</p>
            </div>
            <div className="flex items-center gap-2 text-blue-600">
              <Calendar className="h-4 w-4" />
              <span>3 meses</span>
            </div>
          </div>

          <div className="space-y-4 text-blue-900/80 leading-relaxed">
            <p>
              Durante mi periodo de prácticas en NTT Data, completé un itinerario formativo y práctico centrado en el
              manejo de datos y el ecosistema Spark. El primer mes estuvo orientado a adquirir bases sólidas en SQL,
              PySpark y Microsoft Fabric, desarrollando ejercicios guiados y proyectos internos de aprendizaje.
            </p>
            <p>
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
