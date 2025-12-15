"use client"

import { Card } from "@/components/ui/card"
import { Mail, Github, Linkedin, MessageSquare } from "lucide-react"

export function Contact() {
  return (
    <section id="contacto" className="py-20 px-4 sm:px-6 lg:px-8 mb-20">
      <div className="max-w-4xl mx-auto">
        <h2 className="text-3xl sm:text-4xl font-bold mb-12 text-balance flex items-center gap-3">
          <div className="w-10 h-10 rounded-lg bg-primary/20 flex items-center justify-center">
            <MessageSquare className="h-6 w-6 text-primary" />
          </div>
          Contacto
        </h2>

        <div>
          <Card className="p-6 sm:p-8 border-l-4 border-l-primary shadow-lg shadow-primary/10">
            <h3 className="text-2xl font-bold mb-4">Hablemos</h3>
            <p className="text-card-foreground mb-8 leading-relaxed text-base">
              Estoy abierto a nuevas oportunidades y colaboraciones. No dudes en contactarme.
            </p>

            <div className="space-y-4">
              <a
                href="mailto:jorgebenitezllado@gmail.com"
                className="flex items-center gap-4 p-4 rounded-lg bg-secondary border border-border hover:border-primary transition-all group"
              >
                <div className="w-12 h-12 rounded-lg bg-primary/20 flex items-center justify-center group-hover:bg-primary/30 transition-colors flex-shrink-0">
                  <Mail className="h-6 w-6 text-primary" />
                </div>
                <span className="break-all text-sm sm:text-base font-medium">jorgebenitezllado@gmail.com</span>
              </a>

              <a
                href="https://github.com/jorgebenitezz05"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-4 p-4 rounded-lg bg-secondary border border-border hover:border-primary transition-all group"
              >
                <div className="w-12 h-12 rounded-lg bg-primary/20 flex items-center justify-center group-hover:bg-primary/30 transition-colors flex-shrink-0">
                  <Github className="h-6 w-6 text-primary" />
                </div>
                <span className="text-base font-medium">GitHub</span>
              </a>

              <a
                href="http://www.linkedin.com/in/jorge-benitez-llado-5247442aa"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-4 p-4 rounded-lg bg-secondary border border-border hover:border-primary transition-all group"
              >
                <div className="w-12 h-12 rounded-lg bg-primary/20 flex items-center justify-center group-hover:bg-primary/30 transition-colors flex-shrink-0">
                  <Linkedin className="h-6 w-6 text-primary" />
                </div>
                <span className="text-base font-medium">LinkedIn</span>
              </a>
            </div>
          </Card>
        </div>
      </div>
    </section>
  )
}
