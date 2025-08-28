import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { Network, Cloud, Settings, Monitor, Shield, Code } from "lucide-react"

export function SkillsSection() {
  const skillCategories = [
    {
      title: "Networking & Infrastructure",
      icon: Network,
      skills: [
        { name: "Cisco CCNA 200-301", level: 95 },
        { name: "Enterprise Routing & Switching", level: 90 },
        { name: "Network Security", level: 85 },
        { name: "Firewalls & VPN", level: 88 },
        { name: "Network Troubleshooting", level: 92 },
      ],
    },
    {
      title: "Cloud Platforms",
      icon: Cloud,
      skills: [
        { name: "AWS Solutions Architect", level: 90 },
        { name: "Microsoft Azure", level: 85 },
        { name: "Cloud Migration", level: 80 },
        { name: "Infrastructure as Code", level: 85 },
        { name: "Cloud Security", level: 82 },
      ],
    },
    {
      title: "DevOps & Automation",
      icon: Settings,
      skills: [
        { name: "Ansible Automation", level: 88 },
        { name: "CI/CD Pipelines", level: 85 },
        { name: "Docker & Containers", level: 80 },
        { name: "Infrastructure Monitoring", level: 83 },
        { name: "Configuration Management", level: 87 },
      ],
    },
    {
      title: "Operating Systems",
      icon: Monitor,
      skills: [
        { name: "Linux Administration", level: 92 },
        { name: "Windows Server", level: 85 },
        { name: "Shell Scripting", level: 88 },
        { name: "System Performance Tuning", level: 80 },
        { name: "Virtualization", level: 85 },
      ],
    },
  ]

  const teachingSkills = [
    "Curriculum Development",
    "Technical Writing",
    "Student Mentoring",
    "Project-Based Learning",
    "Assessment Design",
    "Online Training Delivery",
  ]

  const contentCreationSkills = [
    "WPS Slide Creation",
    "Technical Documentation",
    "Video Tutorials",
    "Lab Guides",
    "Exam Preparation Materials",
    "Interactive Quizzes",
  ]

  return (
    <section id="skills" className="py-16 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">Technical Expertise</h2>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto text-pretty">
            Comprehensive technical skills across networking, cloud platforms, DevOps, and system administration,
            combined with proven teaching and content creation abilities.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-8 mb-12">
          {skillCategories.map((category, index) => {
            const IconComponent = category.icon
            return (
              <Card key={index}>
                <CardHeader>
                  <CardTitle className="flex items-center gap-3">
                    <IconComponent className="h-6 w-6 text-primary" />
                    {category.title}
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {category.skills.map((skill, skillIndex) => (
                      <div key={skillIndex}>
                        <div className="flex justify-between items-center mb-2">
                          <span className="text-sm font-medium text-foreground">{skill.name}</span>
                          <span className="text-sm text-muted-foreground">{skill.level}%</span>
                        </div>
                        <Progress value={skill.level} className="h-2" />
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            )
          })}
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-3">
                <Shield className="h-6 w-6 text-primary" />
                Teaching & Mentoring
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex flex-wrap gap-2">
                {teachingSkills.map((skill, index) => (
                  <Badge key={index} variant="secondary">
                    {skill}
                  </Badge>
                ))}
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-3">
                <Code className="h-6 w-6 text-primary" />
                Content Creation
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex flex-wrap gap-2">
                {contentCreationSkills.map((skill, index) => (
                  <Badge key={index} variant="secondary">
                    {skill}
                  </Badge>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  )
}
