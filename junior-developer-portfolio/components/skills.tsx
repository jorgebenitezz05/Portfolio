import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"

export function Skills() {
  const strongSkills = [
    "Java",
    "JavaFX",
    "MySQL",
    "Hibernate",
    "Git & GitHub",
    "Jira",
    "Figma",
    "Código organizado y comentado",
  ]

  const intermediateSkills = ["Microsoft Fabric", "SQL"]

  const baseSkills = ["JavaScript", "HTML / CSS", "PySpark", "ETL", "Flutter"]

  return (
    <section id="habilidades" className="py-20 px-4 sm:px-6 lg:px-8 bg-muted/30">
      <div className="max-w-4xl mx-auto">
        <h2 className="text-3xl font-bold mb-8 text-balance">Habilidades</h2>

        <div className="grid gap-6">
          {/* Strong Skills */}
          <Card className="p-6">
            <h3 className="text-xl font-semibold mb-4 flex items-center gap-2">
              <span className="text-2xl">💻</span>
              Habilidades Fuertes
            </h3>
            <div className="flex flex-wrap gap-2">
              {strongSkills.map((skill) => (
                <Badge key={skill} variant="default" className="px-3 py-1">
                  {skill}
                </Badge>
              ))}
            </div>
          </Card>

          {/* Intermediate Skills */}
          <Card className="p-6">
            <h3 className="text-xl font-semibold mb-4 flex items-center gap-2">
              <span className="text-2xl">🟧</span>
              Habilidades Intermedias
            </h3>
            <div className="flex flex-wrap gap-2">
              {intermediateSkills.map((skill) => (
                <Badge key={skill} variant="secondary" className="px-3 py-1">
                  {skill}
                </Badge>
              ))}
            </div>
          </Card>

          {/* Base Skills */}
          <Card className="p-6">
            <h3 className="text-xl font-semibold mb-4 flex items-center gap-2">
              <span className="text-2xl">🟦</span>
              Habilidades Base
            </h3>
            <div className="flex flex-wrap gap-2">
              {baseSkills.map((skill) => (
                <Badge key={skill} variant="outline" className="px-3 py-1">
                  {skill}
                </Badge>
              ))}
            </div>
          </Card>
        </div>
      </div>
    </section>
  )
}
