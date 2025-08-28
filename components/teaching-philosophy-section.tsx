import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Lightbulb, Target, Users, BookOpen, Award, Zap } from "lucide-react"

export function TeachingPhilosophySection() {
  const principles = [
    {
      icon: Lightbulb,
      title: "Learn by Doing",
      description:
        "Every concept is reinforced through hands-on labs and practical exercises that mirror real-world scenarios.",
    },
    {
      icon: Target,
      title: "Goal-Oriented Learning",
      description:
        "Structured curriculum designed around specific learning objectives and industry certification requirements.",
    },
    {
      icon: Users,
      title: "Personalized Approach",
      description: "Tailored instruction that adapts to individual learning styles, pace, and professional goals.",
    },
    {
      icon: BookOpen,
      title: "Comprehensive Resources",
      description: "Detailed guides, WPS presentations, and step-by-step documentation for continuous reference.",
    },
    {
      icon: Award,
      title: "Industry Relevance",
      description: "Content aligned with current industry standards, best practices, and certification requirements.",
    },
    {
      icon: Zap,
      title: "Practical Application",
      description: "Focus on skills that can be immediately applied in professional environments and real projects.",
    },
  ]

  return (
    <section id="teaching" className="py-16 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">Teaching Philosophy</h2>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto text-pretty">
            My approach to technical education is built on the belief that true understanding comes from practical
            application, structured learning, and continuous hands-on practice.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
          {principles.map((principle, index) => {
            const IconComponent = principle.icon
            return (
              <Card key={index} className="text-center">
                <CardHeader>
                  <div className="mx-auto w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mb-4">
                    <IconComponent className="h-6 w-6 text-primary" />
                  </div>
                  <CardTitle className="text-lg text-foreground">{principle.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground text-sm text-pretty">{principle.description}</p>
                </CardContent>
              </Card>
            )
          })}
        </div>

        <Card className="bg-primary/5 border-primary/20">
          <CardContent className="p-8">
            <div className="text-center mb-6">
              <h3 className="text-2xl font-bold text-foreground mb-4">My Training Methodology</h3>
            </div>

            <div className="grid md:grid-cols-2 gap-8">
              <div>
                <h4 className="font-semibold text-foreground mb-4">Structured Learning Path</h4>
                <ul className="space-y-3">
                  <li className="flex items-start gap-3">
                    <div className="w-6 h-6 bg-primary text-primary-foreground rounded-full flex items-center justify-center text-xs font-bold flex-shrink-0 mt-0.5">
                      1
                    </div>
                    <div>
                      <div className="font-medium text-foreground">Conceptual Foundation</div>
                      <div className="text-sm text-muted-foreground">
                        Build theoretical understanding with clear explanations
                      </div>
                    </div>
                  </li>
                  <li className="flex items-start gap-3">
                    <div className="w-6 h-6 bg-primary text-primary-foreground rounded-full flex items-center justify-center text-xs font-bold flex-shrink-0 mt-0.5">
                      2
                    </div>
                    <div>
                      <div className="font-medium text-foreground">Hands-On Practice</div>
                      <div className="text-sm text-muted-foreground">Apply concepts through guided lab exercises</div>
                    </div>
                  </li>
                  <li className="flex items-start gap-3">
                    <div className="w-6 h-6 bg-primary text-primary-foreground rounded-full flex items-center justify-center text-xs font-bold flex-shrink-0 mt-0.5">
                      3
                    </div>
                    <div>
                      <div className="font-medium text-foreground">Real-World Projects</div>
                      <div className="text-sm text-muted-foreground">Implement enterprise-grade solutions</div>
                    </div>
                  </li>
                  <li className="flex items-start gap-3">
                    <div className="w-6 h-6 bg-primary text-primary-foreground rounded-full flex items-center justify-center text-xs font-bold flex-shrink-0 mt-0.5">
                      4
                    </div>
                    <div>
                      <div className="font-medium text-foreground">Assessment & Feedback</div>
                      <div className="text-sm text-muted-foreground">Continuous evaluation and improvement</div>
                    </div>
                  </li>
                </ul>
              </div>

              <div>
                <h4 className="font-semibold text-foreground mb-4">What You'll Receive</h4>
                <ul className="space-y-2">
                  <li className="flex items-center gap-2">
                    <div className="w-2 h-2 bg-primary rounded-full"></div>
                    <span className="text-sm text-muted-foreground">Comprehensive WPS slide presentations</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <div className="w-2 h-2 bg-primary rounded-full"></div>
                    <span className="text-sm text-muted-foreground">Step-by-step configuration guides</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <div className="w-2 h-2 bg-primary rounded-full"></div>
                    <span className="text-sm text-muted-foreground">Enterprise topology diagrams</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <div className="w-2 h-2 bg-primary rounded-full"></div>
                    <span className="text-sm text-muted-foreground">Practical lab exercises</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <div className="w-2 h-2 bg-primary rounded-full"></div>
                    <span className="text-sm text-muted-foreground">Exam-style questions and quizzes</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <div className="w-2 h-2 bg-primary rounded-full"></div>
                    <span className="text-sm text-muted-foreground">Troubleshooting scenarios</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <div className="w-2 h-2 bg-primary rounded-full"></div>
                    <span className="text-sm text-muted-foreground">One-on-one mentoring sessions</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <div className="w-2 h-2 bg-primary rounded-full"></div>
                    <span className="text-sm text-muted-foreground">Ongoing support and guidance</span>
                  </li>
                </ul>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </section>
  )
}
