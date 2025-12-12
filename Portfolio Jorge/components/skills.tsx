import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Code2, Zap, Lightbulb } from "lucide-react"

export function Skills() {
  const strongSkills = ["Java", "JavaFX", "MySQL", "Git & GitHub", "Figma", "Código organizado y comentado"]

  const intermediateSkills = ["Hibernate", "Microsoft Fabric", "SQL", "Jira"]

  const baseSkills = ["JavaScript", "HTML / CSS", "PySpark", "ETL", "Flutter"]

  return (
    <section id="habilidades" className="py-12 sm:py-20 px-2 sm:px-6 lg:px-8 bg-secondary/30 overflow-x-hidden">
      <div className="max-w-4xl mx-auto w-full">
        <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-8 sm:mb-12 text-balance flex items-center gap-2 sm:gap-3 px-2 sm:px-0">
          <div className="w-8 h-8 sm:w-10 sm:h-10 rounded-lg bg-accent/20 flex items-center justify-center flex-shrink-0">
            <Code2 className="h-5 w-5 sm:h-6 sm:w-6 text-accent" />
          </div>
          Habilidades
        </h2>

        <div className="grid gap-4 sm:gap-6">
          {/* Strong Skills */}
          <Card className="p-4 sm:p-6 md:p-8 border-l-4 border-l-primary shadow-lg shadow-primary/5 hover:shadow-primary/10 transition-shadow">
            <h3 className="text-lg sm:text-xl md:text-2xl font-semibold mb-4 sm:mb-6 flex items-center gap-2 sm:gap-3">
              <div className="w-8 h-8 sm:w-10 sm:h-10 rounded-lg bg-primary/20 flex items-center justify-center flex-shrink-0">
                <Zap className="h-5 w-5 sm:h-6 sm:w-6 text-primary" />
              </div>
              Habilidades Fuertes
            </h3>
            <div className="flex flex-wrap gap-2 sm:gap-3">
              {strongSkills.map((skill) => (
                <Badge
                  key={skill}
                  variant="default"
                  className="px-2 sm:px-3 md:px-4 py-1.5 sm:py-2 text-xs sm:text-sm md:text-base font-medium hover:scale-105 transition-transform break-words max-w-full"
                >
                  {skill}
                </Badge>
              ))}
            </div>
          </Card>

          {/* Intermediate Skills */}
          <Card className="p-4 sm:p-6 md:p-8 border-l-4 border-l-accent shadow-lg shadow-accent/5 hover:shadow-accent/10 transition-shadow">
            <h3 className="text-lg sm:text-xl md:text-2xl font-semibold mb-4 sm:mb-6 flex items-center gap-2 sm:gap-3">
              <div className="w-8 h-8 sm:w-10 sm:h-10 rounded-lg bg-accent/20 flex items-center justify-center flex-shrink-0">
                <Code2 className="h-5 w-5 sm:h-6 sm:w-6 text-accent" />
              </div>
              Habilidades Intermedias
            </h3>
            <div className="flex flex-wrap gap-2 sm:gap-3">
              {intermediateSkills.map((skill) => (
                <Badge
                  key={skill}
                  variant="secondary"
                  className="px-2 sm:px-3 md:px-4 py-1.5 sm:py-2 text-xs sm:text-sm md:text-base font-medium border-2 border-accent/30 hover:scale-105 transition-transform break-words max-w-full"
                >
                  {skill}
                </Badge>
              ))}
            </div>
          </Card>

          {/* Base Skills */}
          <Card className="p-4 sm:p-6 md:p-8 border-l-4 border-l-muted-foreground shadow-lg hover:shadow-xl transition-shadow">
            <h3 className="text-lg sm:text-xl md:text-2xl font-semibold mb-4 sm:mb-6 flex items-center gap-2 sm:gap-3">
              <div className="w-8 h-8 sm:w-10 sm:h-10 rounded-lg bg-muted flex items-center justify-center flex-shrink-0">
                <Lightbulb className="h-5 w-5 sm:h-6 sm:w-6 text-muted-foreground" />
              </div>
              Habilidades Base
            </h3>
            <div className="flex flex-wrap gap-2 sm:gap-3">
              {baseSkills.map((skill) => (
                <Badge
                  key={skill}
                  variant="outline"
                  className="px-2 sm:px-3 md:px-4 py-1.5 sm:py-2 text-xs sm:text-sm md:text-base font-medium hover:scale-105 transition-transform break-words max-w-full"
                >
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
