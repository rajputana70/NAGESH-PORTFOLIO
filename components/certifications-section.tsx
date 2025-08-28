import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Award, CheckCircle, Clock, Target } from "lucide-react"

export function CertificationsSection() {
  const certifications = [
    {
      name: "Cisco Certified Network Associate (CCNA) 200-301",
      issuer: "Cisco Systems",
      status: "Certified",
      year: "2023",
      description: "Comprehensive networking certification covering routing, switching, security, and automation.",
      skills: ["Routing & Switching", "Network Security", "Automation", "Troubleshooting"],
    },
    {
      name: "AWS Certified Solutions Architect",
      issuer: "Amazon Web Services",
      status: "Certified",
      year: "2023",
      description: "Cloud architecture certification focusing on designing scalable and secure AWS solutions.",
      skills: ["Cloud Architecture", "AWS Services", "Security", "Cost Optimization"],
    },
  ]

  const trainingAreas = [
    {
      title: "Advanced Networking",
      topics: [
        "Enterprise Network Design",
        "SD-WAN Implementation",
        "Network Automation with Python",
        "Advanced Routing Protocols",
        "Network Security Best Practices",
      ],
    },
    {
      title: "Cloud Technologies",
      topics: [
        "Multi-Cloud Architecture",
        "Container Orchestration",
        "Serverless Computing",
        "Cloud Migration Strategies",
        "Infrastructure as Code",
      ],
    },
    {
      title: "DevOps & Automation",
      topics: [
        "CI/CD Pipeline Design",
        "Infrastructure Automation",
        "Monitoring & Observability",
        "Configuration Management",
        "Site Reliability Engineering",
      ],
    },
    {
      title: "System Administration",
      topics: [
        "Linux Server Management",
        "Windows Server Administration",
        "Virtualization Technologies",
        "Backup & Recovery",
        "Performance Optimization",
      ],
    },
  ]

  return (
    <section id="certifications" className="py-16 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">Certifications & Training Areas</h2>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto text-pretty">
            Industry-recognized certifications and comprehensive training expertise across networking, cloud platforms,
            DevOps, and system administration.
          </p>
        </div>

        <div className="mb-16">
          <h3 className="text-2xl font-semibold text-foreground mb-8 flex items-center gap-3">
            <Award className="h-6 w-6 text-primary" />
            Professional Certifications
          </h3>
          <div className="grid md:grid-cols-2 gap-6">
            {certifications.map((cert, index) => (
              <Card key={index}>
                <CardHeader>
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <CardTitle className="text-lg text-foreground mb-2">{cert.name}</CardTitle>
                      <div className="flex items-center gap-2 mb-2">
                        <span className="text-sm text-muted-foreground">{cert.issuer}</span>
                        <Badge variant="default" className="text-xs">
                          <CheckCircle className="h-3 w-3 mr-1" />
                          {cert.status}
                        </Badge>
                      </div>
                      <div className="flex items-center gap-1 text-sm text-muted-foreground">
                        <Clock className="h-4 w-4" />
                        <span>{cert.year}</span>
                      </div>
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground mb-4 text-sm text-pretty">{cert.description}</p>
                  <div>
                    <h4 className="font-semibold text-foreground mb-2 text-sm">Key Areas:</h4>
                    <div className="flex flex-wrap gap-2">
                      {cert.skills.map((skill, skillIndex) => (
                        <Badge key={skillIndex} variant="secondary" className="text-xs">
                          {skill}
                        </Badge>
                      ))}
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        <div>
          <h3 className="text-2xl font-semibold text-foreground mb-8 flex items-center gap-3">
            <Target className="h-6 w-6 text-primary" />
            Training Specializations
          </h3>
          <div className="grid md:grid-cols-2 gap-6">
            {trainingAreas.map((area, index) => (
              <Card key={index}>
                <CardHeader>
                  <CardTitle className="text-lg text-foreground">{area.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-2">
                    {area.topics.map((topic, topicIndex) => (
                      <li key={topicIndex} className="flex items-start gap-2">
                        <div className="w-2 h-2 bg-primary rounded-full mt-2 flex-shrink-0"></div>
                        <span className="text-muted-foreground text-sm">{topic}</span>
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
