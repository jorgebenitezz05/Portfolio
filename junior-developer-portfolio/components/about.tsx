import { Card } from "@/components/ui/card"

export function About() {
  return (
    <section id="sobre-mi" className="py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto">
        <h2 className="text-3xl font-bold mb-8 text-balance">Sobre mí</h2>
        <Card className="p-6 sm:p-8">
          <div className="prose prose-lg max-w-none">
            <p className="text-muted-foreground leading-relaxed mb-4">
              Soy una persona con un gran sentido del compañerismo, una cualidad que he fortalecido a lo largo de mi formación académica y mis primeras experiencias en el desarrollo backend. Desde pequeño me ha apasionado la informática, y esa curiosidad es lo que me impulsa hoy a seguir aprendiendo, mejorando y enfrentando nuevos desafíos cada día.
            </p>
            <p className="text-muted-foreground leading-relaxed mb-4">
              Me considero alguien constante, responsable y orientado a la mejora continua. Me gusta analizar problemas,
              buscar soluciones eficientes y mantener un enfoque disciplinado en cada proyecto que realizo. Mi objetivo
              es seguir creciendo como desarrollador mientras aporto valor a través de un trabajo bien hecho y en
              evolución constante.
            </p>
            <p className="text-foreground font-semibold italic">Never Give Up.</p>
          </div>
        </Card>
      </div>
    </section>
  )
}
