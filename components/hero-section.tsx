import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Mail, Linkedin, Github, ExternalLink } from "lucide-react"

export function HeroSection() {
  return (
    <section className="pt-24 pb-16 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto text-center">
        <div className="mb-8">
          <img
            src="/images/nagesh-profile.jpg"
            alt="Nagesh Singh - Professional Headshot"
            className="w-48 h-48 rounded-full mx-auto mb-6 object-cover border-4 border-primary/20"
          />
          <h1 className="text-4xl md:text-6xl font-bold text-foreground mb-4 text-balance">Nagesh Singh</h1>
          <p className="text-xl md:text-2xl text-muted-foreground mb-6 text-balance">
            Technical Instructor & IT Professional
          </p>
          <p className="text-lg text-foreground max-w-2xl mx-auto mb-8 text-pretty">
            Empowering Your IT Journey with Hands-On Training in Cisco CCNA, AWS Solutions Architecture, DevOps, and
            Linux
          </p>
        </div>

        <div className="flex flex-wrap justify-center gap-2 mb-8">
          <Badge variant="secondary">Cisco CCNA 200-301</Badge>
          <Badge variant="secondary">AWS Solutions Architect</Badge>
          <Badge variant="secondary">DevOps</Badge>
          <Badge variant="secondary">Linux</Badge>
          <Badge variant="secondary">Azure</Badge>
          <Badge variant="secondary">Ansible</Badge>
        </div>

        <div className="flex flex-col sm:flex-row gap-4 justify-center mb-8">
          <Button size="lg" className="text-lg px-8">
            <Mail className="mr-2 h-5 w-5" />
            Schedule Consultation
          </Button>
          <Button variant="outline" size="lg" className="text-lg px-8 bg-transparent">
            <ExternalLink className="mr-2 h-5 w-5" />
            View Courses
          </Button>
        </div>

        <div className="flex justify-center gap-6">
          <a href="#" className="text-muted-foreground hover:text-primary transition-colors">
            <Linkedin className="h-6 w-6" />
          </a>
          <a href="#" className="text-muted-foreground hover:text-primary transition-colors">
            <Github className="h-6 w-6" />
          </a>
          <a href="#" className="text-muted-foreground hover:text-primary transition-colors">
            <ExternalLink className="h-6 w-6" />
          </a>
        </div>
      </div>
    </section>
  )
}
