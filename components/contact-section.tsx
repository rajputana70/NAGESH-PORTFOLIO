"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Mail, MessageSquare, Calendar, ExternalLink, Linkedin, Github, MessageCircle } from "lucide-react"

export function ContactSection() {
  const handleWhatsAppConsultation = () => {
    const message = `Hi Nagesh! I'm interested in scheduling a consultation for IT training.

*My Details:*
Name: [Your Full Name]
Purpose: [e.g., Career change, Skill upgrade, Certification prep]
Current Work: [Your current role/background]
Interested in: [CCNA, AWS, DevOps, Linux, etc.]

*Additional Information:*
[Any specific questions or requirements]

Looking forward to hearing from you!`

    const encodedMessage = encodeURIComponent(message)
    window.open(`https://wa.me/917011084548?text=${encodedMessage}`, "_blank")
  }

  return (
    <section id="contact" className="py-16 px-4 sm:px-6 lg:px-8 bg-muted/30">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">Get In Touch</h2>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto text-pretty">
            Ready to advance your IT career? Let's discuss your learning goals and create a personalized training plan
            that fits your needs.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-8">
          <div>
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-3">
                  <MessageSquare className="h-6 w-6 text-primary" />
                  Send a Message
                </CardTitle>
              </CardHeader>
              <CardContent>
                <form className="space-y-4">
                  <div className="grid md:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="firstName" className="block text-sm font-medium text-foreground mb-2">
                        First Name
                      </label>
                      <Input id="firstName" placeholder="Your first name" />
                    </div>
                    <div>
                      <label htmlFor="lastName" className="block text-sm font-medium text-foreground mb-2">
                        Last Name
                      </label>
                      <Input id="lastName" placeholder="Your last name" />
                    </div>
                  </div>
                  <div>
                    <label htmlFor="email" className="block text-sm font-medium text-foreground mb-2">
                      Email Address
                    </label>
                    <Input id="email" type="email" placeholder="your.email@example.com" />
                  </div>
                  <div>
                    <label htmlFor="subject" className="block text-sm font-medium text-foreground mb-2">
                      Subject
                    </label>
                    <Input id="subject" placeholder="What would you like to learn?" />
                  </div>
                  <div>
                    <label htmlFor="message" className="block text-sm font-medium text-foreground mb-2">
                      Message
                    </label>
                    <Textarea
                      id="message"
                      placeholder="Tell me about your current experience level, learning goals, and any specific areas you'd like to focus on..."
                      rows={5}
                    />
                  </div>
                  <Button type="submit" className="w-full">
                    <Mail className="h-4 w-4 mr-2" />
                    Send Message
                  </Button>
                </form>
              </CardContent>
            </Card>
          </div>

          <div className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-3">
                  <Calendar className="h-6 w-6 text-primary" />
                  Schedule a Consultation
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground mb-4 text-sm text-pretty">
                  Book a free 30-minute consultation to discuss your learning goals, current skill level, and how I can
                  help you achieve your IT career objectives.
                </p>
                <Button
                  className="w-full mb-3 bg-green-600 hover:bg-green-700 text-white"
                  onClick={handleWhatsAppConsultation}
                >
                  <MessageCircle className="h-4 w-4 mr-2" />
                  Chat on WhatsApp
                </Button>
                <Button className="w-full mb-4">
                  <Calendar className="h-4 w-4 mr-2" />
                  Schedule Free Consultation
                </Button>
                <div className="text-center">
                  <p className="text-xs text-muted-foreground">Available Monday-Friday, 9 AM - 6 PM (UTC)</p>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Training Options</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="flex items-start gap-3">
                    <div className="w-2 h-2 bg-primary rounded-full mt-2"></div>
                    <div>
                      <div className="font-medium text-foreground text-sm">One-on-One Training</div>
                      <div className="text-xs text-muted-foreground">
                        Personalized instruction tailored to your pace
                      </div>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <div className="w-2 h-2 bg-primary rounded-full mt-2"></div>
                    <div>
                      <div className="font-medium text-foreground text-sm">Project-Based Learning</div>
                      <div className="text-xs text-muted-foreground">
                        Hands-on projects with real-world applications
                      </div>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <div className="w-2 h-2 bg-primary rounded-full mt-2"></div>
                    <div>
                      <div className="font-medium text-foreground text-sm">Certification Preparation</div>
                      <div className="text-xs text-muted-foreground">Focused exam prep with practice tests</div>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <div className="w-2 h-2 bg-primary rounded-full mt-2"></div>
                    <div>
                      <div className="font-medium text-foreground text-sm">Ongoing Mentorship</div>
                      <div className="text-xs text-muted-foreground">Continuous support throughout your journey</div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Connect With Me</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex gap-4">
                  <Button
                    variant="outline"
                    size="sm"
                    className="flex-1 bg-transparent"
                    onClick={() => window.open("https://www.linkedin.com/in/nagesh-singh-060abb272", "_blank")}
                  >
                    <Linkedin className="h-4 w-4 mr-2" />
                    LinkedIn
                  </Button>
                  <Button
                    variant="outline"
                    size="sm"
                    className="flex-1 bg-transparent"
                    onClick={() => window.open("https://github.com/rajputana70", "_blank")}
                  >
                    <Github className="h-4 w-4 mr-2" />
                    GitHub
                  </Button>
                  <Button variant="outline" size="sm" className="flex-1 bg-transparent">
                    <ExternalLink className="h-4 w-4 mr-2" />
                    Fiverr
                  </Button>
                </div>
                <div className="mt-4 text-center">
                  <p className="text-xs text-muted-foreground">Response time: Usually within 24 hours</p>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </section>
  )
}
