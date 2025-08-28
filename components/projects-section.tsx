import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { ExternalLink, Github, Network, Cloud, Settings, Monitor } from "lucide-react"

export function ProjectsSection() {
  const projects = [
    {
      title: "Enterprise CCNA Network Topology",
      category: "Networking",
      icon: Network,
      description:
        "Comprehensive enterprise network design implementing VLAN segmentation, inter-VLAN routing, OSPF, EIGRP, and advanced security features.",
      features: [
        "Multi-site WAN connectivity",
        "VLAN design and implementation",
        "Dynamic routing protocols",
        "Network security policies",
        "Redundancy and failover",
      ],
      technologies: ["Cisco IOS", "OSPF", "EIGRP", "VLANs", "ACLs", "NAT"],
      deliverables: ["Network diagrams", "Configuration files", "Implementation guide", "Troubleshooting procedures"],
    },
    {
      title: "AWS Solutions Architect Project Suite",
      category: "Cloud Architecture",
      icon: Cloud,
      description:
        "Complete AWS infrastructure deployment featuring high availability, auto-scaling, and disaster recovery across multiple availability zones.",
      features: [
        "Multi-tier application architecture",
        "Auto-scaling and load balancing",
        "RDS with Multi-AZ deployment",
        "CloudFront CDN integration",
        "Comprehensive monitoring",
      ],
      technologies: ["AWS EC2", "RDS", "ELB", "CloudFront", "Route 53", "CloudWatch"],
      deliverables: [
        "Architecture diagrams",
        "CloudFormation templates",
        "Deployment scripts",
        "Cost optimization report",
      ],
    },
    {
      title: "Ansible Automation Laboratory",
      category: "DevOps",
      icon: Settings,
      description:
        "End-to-end automation framework for server provisioning, configuration management, and application deployment using Ansible.",
      features: [
        "Infrastructure as Code",
        "Multi-environment deployment",
        "Configuration drift detection",
        "Automated testing pipelines",
        "Rollback mechanisms",
      ],
      technologies: ["Ansible", "YAML", "Jinja2", "Git", "Jenkins", "Docker"],
      deliverables: ["Playbook collection", "Inventory management", "Role documentation", "CI/CD integration"],
    },
    {
      title: "Azure Virtual Machine Lab Environment",
      category: "Cloud Infrastructure",
      icon: Monitor,
      description:
        "Scalable Azure VM infrastructure with automated backup, monitoring, and security compliance for enterprise workloads.",
      features: [
        "Resource group organization",
        "Network security groups",
        "Automated backup policies",
        "Performance monitoring",
        "Cost management",
      ],
      technologies: ["Azure VMs", "Azure Monitor", "Azure Backup", "PowerShell", "ARM Templates"],
      deliverables: ["Infrastructure templates", "Monitoring dashboards", "Backup procedures", "Security guidelines"],
    },
  ]

  return (
    <section id="projects" className="py-16 px-4 sm:px-6 lg:px-8 bg-muted/30">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">Featured Projects</h2>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto text-pretty">
            Comprehensive project-based learning modules designed to provide hands-on experience with enterprise-grade
            technologies and real-world implementation scenarios.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-8">
          {projects.map((project, index) => {
            const IconComponent = project.icon
            return (
              <Card key={index} className="h-full">
                <CardHeader>
                  <div className="flex items-start justify-between">
                    <div className="flex items-center gap-3">
                      <IconComponent className="h-6 w-6 text-primary" />
                      <div>
                        <CardTitle className="text-xl text-foreground mb-1">{project.title}</CardTitle>
                        <Badge variant="secondary" className="text-xs">
                          {project.category}
                        </Badge>
                      </div>
                    </div>
                  </div>
                </CardHeader>
                <CardContent className="flex-1 flex flex-col">
                  <p className="text-muted-foreground mb-4 text-sm text-pretty">{project.description}</p>

                  <div className="mb-4">
                    <h4 className="font-semibold text-foreground mb-2 text-sm">Key Features:</h4>
                    <ul className="space-y-1">
                      {project.features.map((feature, featureIndex) => (
                        <li key={featureIndex} className="flex items-start gap-2">
                          <div className="w-1.5 h-1.5 bg-primary rounded-full mt-2 flex-shrink-0"></div>
                          <span className="text-muted-foreground text-xs">{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mb-4">
                    <h4 className="font-semibold text-foreground mb-2 text-sm">Technologies:</h4>
                    <div className="flex flex-wrap gap-1">
                      {project.technologies.map((tech, techIndex) => (
                        <Badge key={techIndex} variant="outline" className="text-xs">
                          {tech}
                        </Badge>
                      ))}
                    </div>
                  </div>

                  <div className="mb-6">
                    <h4 className="font-semibold text-foreground mb-2 text-sm">Deliverables:</h4>
                    <ul className="space-y-1">
                      {project.deliverables.map((deliverable, delIndex) => (
                        <li key={delIndex} className="flex items-start gap-2">
                          <div className="w-1.5 h-1.5 bg-secondary rounded-full mt-2 flex-shrink-0"></div>
                          <span className="text-muted-foreground text-xs">{deliverable}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-auto flex gap-2">
                    <Button size="sm" className="flex-1">
                      <ExternalLink className="h-4 w-4 mr-2" />
                      View Project
                    </Button>
                    <Button variant="outline" size="sm">
                      <Github className="h-4 w-4" />
                    </Button>
                  </div>
                </CardContent>
              </Card>
            )
          })}
        </div>

        <div className="text-center mt-12">
          <Button size="lg" variant="outline">
            View All Projects
            <ExternalLink className="h-5 w-5 ml-2" />
          </Button>
        </div>
      </div>
    </section>
  )
}
