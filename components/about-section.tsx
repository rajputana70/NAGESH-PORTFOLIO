import { Card, CardContent } from "@/components/ui/card"
import { Users, BookOpen, Award, Lightbulb } from "lucide-react"

export function AboutSection() {
  return (
    <section id="about" className="py-16 px-4 sm:px-6 lg:px-8 bg-muted/30">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">About Me</h2>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto text-pretty">
            Passionate Technical Instructor with extensive experience in enterprise networking, cloud architecture, and
            DevOps practices. I specialize in transforming complex technical concepts into practical, hands-on learning
            experiences.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8 mb-12">
          <div>
            <h3 className="text-2xl font-semibold text-foreground mb-4">My Journey</h3>
            <p className="text-muted-foreground mb-4 text-pretty">
              Since 2023, I've been dedicated to helping IT professionals and students master critical technologies
              through structured, project-based learning. My approach combines theoretical knowledge with real-world
              applications, ensuring students gain practical skills they can immediately apply in their careers.
            </p>
            <p className="text-muted-foreground text-pretty">
              I believe in learning by doing - every concept is reinforced through hands-on labs, enterprise-grade
              topologies, and step-by-step project implementations that mirror real-world scenarios.
            </p>
          </div>
          <div>
            <h3 className="text-2xl font-semibold text-foreground mb-4">What I Offer</h3>
            <div className="space-y-4">
              <div className="flex items-start gap-3">
                <Users className="h-6 w-6 text-primary mt-1 flex-shrink-0" />
                <div>
                  <h4 className="font-semibold text-foreground">Personalized Training</h4>
                  <p className="text-sm text-muted-foreground">
                    One-on-one guidance tailored to your learning pace and goals
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <BookOpen className="h-6 w-6 text-primary mt-1 flex-shrink-0" />
                <div>
                  <h4 className="font-semibold text-foreground">Structured Content</h4>
                  <p className="text-sm text-muted-foreground">
                    Comprehensive guides, WPS slides, and step-by-step projects
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Award className="h-6 w-6 text-primary mt-1 flex-shrink-0" />
                <div>
                  <h4 className="font-semibold text-foreground">Certification Prep</h4>
                  <p className="text-sm text-muted-foreground">
                    Focused preparation for industry-recognized certifications
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Lightbulb className="h-6 w-6 text-primary mt-1 flex-shrink-0" />
                <div>
                  <h4 className="font-semibold text-foreground">Practical Labs</h4>
                  <p className="text-sm text-muted-foreground">
                    Enterprise topologies and real-world project scenarios
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        <Card>
          <CardContent className="p-8">
            <div className="grid md:grid-cols-4 gap-6 text-center">
              <div>
                <div className="text-3xl font-bold text-primary mb-2">500+</div>
                <div className="text-sm text-muted-foreground">Students Trained</div>
              </div>
              <div>
                <div className="text-3xl font-bold text-primary mb-2">50+</div>
                <div className="text-sm text-muted-foreground">Projects Created</div>
              </div>
              <div>
                <div className="text-3xl font-bold text-primary mb-2">95%</div>
                <div className="text-sm text-muted-foreground">Success Rate</div>
              </div>
              <div>
                <div className="text-3xl font-bold text-primary mb-2">2+</div>
                <div className="text-sm text-muted-foreground">Years Teaching</div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </section>
  )
}
