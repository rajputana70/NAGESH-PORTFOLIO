import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Calendar, MapPin, Star } from "lucide-react"

export function ExperienceSection() {
  const experiences = [
    {
      title: "Technical Instructor",
      company: "Fiverr (Freelance)",
      period: "2023 - Present",
      location: "Remote",
      description:
        "Providing specialized technical training and mentoring services to students and professionals worldwide.",
      achievements: [
        "Trained 500+ students in Cisco CCNA, AWS, DevOps, and Linux",
        "Maintained 95% student success rate in certification exams",
        "Created 50+ structured project-based learning modules",
        "Developed comprehensive WPS slide presentations and technical guides",
        "Achieved 4.9/5 average rating with 200+ positive reviews",
      ],
      skills: ["Cisco CCNA 200-301", "AWS Solutions Architect", "DevOps", "Linux", "Azure", "Ansible"],
    },
  ]

  const testimonials = [
    {
      name: "Sarah Johnson",
      role: "Network Engineer",
      company: "Tech Solutions Inc.",
      rating: 5,
      text: "Nagesh's CCNA training was exceptional. His hands-on approach and real-world scenarios helped me pass the exam on my first attempt. The lab exercises were particularly valuable.",
    },
    {
      name: "Michael Chen",
      role: "Cloud Architect",
      company: "CloudTech Corp",
      rating: 5,
      text: "The AWS Solutions Architect course was comprehensive and practical. Nagesh's step-by-step project approach made complex concepts easy to understand and implement.",
    },
    {
      name: "Priya Patel",
      role: "DevOps Engineer",
      company: "StartupXYZ",
      rating: 5,
      text: "Excellent DevOps training with Ansible automation. The structured guides and hands-on labs gave me the confidence to implement these technologies in production.",
    },
  ]

  return (
    <section id="experience" className="py-16 px-4 sm:px-6 lg:px-8 bg-muted/30">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">Professional Experience</h2>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto text-pretty">
            Dedicated to empowering IT professionals through hands-on training and mentoring, with a proven track record
            of student success and industry recognition.
          </p>
        </div>

        <div className="mb-16">
          {experiences.map((exp, index) => (
            <Card key={index} className="mb-8">
              <CardHeader>
                <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                  <div>
                    <CardTitle className="text-xl text-foreground mb-2">{exp.title}</CardTitle>
                    <div className="flex flex-col sm:flex-row sm:items-center gap-2 text-muted-foreground">
                      <span className="font-medium">{exp.company}</span>
                      <div className="flex items-center gap-4">
                        <div className="flex items-center gap-1">
                          <Calendar className="h-4 w-4" />
                          <span className="text-sm">{exp.period}</span>
                        </div>
                        <div className="flex items-center gap-1">
                          <MapPin className="h-4 w-4" />
                          <span className="text-sm">{exp.location}</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground mb-4 text-pretty">{exp.description}</p>

                <div className="mb-4">
                  <h4 className="font-semibold text-foreground mb-2">Key Achievements:</h4>
                  <ul className="space-y-2">
                    {exp.achievements.map((achievement, achIndex) => (
                      <li key={achIndex} className="flex items-start gap-2">
                        <div className="w-2 h-2 bg-primary rounded-full mt-2 flex-shrink-0"></div>
                        <span className="text-muted-foreground text-sm">{achievement}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <h4 className="font-semibold text-foreground mb-2">Technologies:</h4>
                  <div className="flex flex-wrap gap-2">
                    {exp.skills.map((skill, skillIndex) => (
                      <Badge key={skillIndex} variant="secondary">
                        {skill}
                      </Badge>
                    ))}
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        <div>
          <h3 className="text-2xl font-bold text-foreground mb-8 text-center">Student Testimonials</h3>
          <div className="grid md:grid-cols-3 gap-6">
            {testimonials.map((testimonial, index) => (
              <Card key={index}>
                <CardContent className="p-6">
                  <div className="flex items-center gap-1 mb-4">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <Star key={i} className="h-4 w-4 fill-primary text-primary" />
                    ))}
                  </div>
                  <p className="text-muted-foreground mb-4 text-sm text-pretty">"{testimonial.text}"</p>
                  <div>
                    <div className="font-semibold text-foreground text-sm">{testimonial.name}</div>
                    <div className="text-xs text-muted-foreground">
                      {testimonial.role} at {testimonial.company}
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
