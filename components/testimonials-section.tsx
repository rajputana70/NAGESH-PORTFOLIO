import { Card, CardContent } from "@/components/ui/card"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Star } from "lucide-react"

export function TestimonialsSection() {
  const testimonials = [
    {
      name: "Priya Sharma",
      role: "Network Engineer at TCS",
      content:
        "Nagesh sir's CCNA training was exceptional! His hands-on approach and real-world examples helped me clear the certification on my first attempt. The practical labs were incredibly valuable.",
      rating: 5,
      initials: "PS",
    },
    {
      name: "Rahul Gupta",
      role: "DevOps Engineer at Infosys",
      content:
        "The AWS and DevOps training exceeded my expectations. Nagesh sir's teaching methodology is perfect - theory combined with practical implementation. Got promoted within 3 months!",
      rating: 5,
      initials: "RG",
    },
    {
      name: "Anita Patel",
      role: "System Administrator at Wipro",
      content:
        "Linux training with Nagesh sir transformed my career. His patient teaching style and comprehensive coverage of topics made complex concepts easy to understand. Highly recommended!",
      rating: 5,
      initials: "AP",
    },
    {
      name: "Vikram Singh",
      role: "Cloud Architect at HCL",
      content:
        "Outstanding instructor! The Azure training was thorough and practical. Nagesh sir's industry experience really shows in his teaching. Best investment for my career growth.",
      rating: 5,
      initials: "VS",
    },
    {
      name: "Sneha Reddy",
      role: "IT Consultant at Accenture",
      content:
        "Nagesh sir's teaching approach is unique and effective. The combination of theoretical knowledge and hands-on practice in networking helped me land my dream job. Thank you!",
      rating: 5,
      initials: "SR",
    },
    {
      name: "Amit Kumar",
      role: "Infrastructure Engineer at Cognizant",
      content:
        "Excellent training experience! The way Nagesh sir explains complex networking concepts is remarkable. His support even after the course completion is commendable.",
      rating: 5,
      initials: "AK",
    },
  ]

  return (
    <section className="py-16 px-4 sm:px-6 lg:px-8 bg-muted/30">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4 text-balance">Student Success Stories</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto text-pretty">
            Hear from professionals who transformed their careers through our comprehensive IT training programs
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {testimonials.map((testimonial, index) => (
            <Card key={index} className="bg-card border-border hover:shadow-lg transition-shadow">
              <CardContent className="p-6">
                <div className="flex items-center mb-4">
                  <Avatar className="h-12 w-12 mr-4">
                    <AvatarImage src="/placeholder.svg" alt={testimonial.name} />
                    <AvatarFallback className="bg-primary text-primary-foreground">
                      {testimonial.initials}
                    </AvatarFallback>
                  </Avatar>
                  <div>
                    <h3 className="font-semibold text-foreground">{testimonial.name}</h3>
                    <p className="text-sm text-muted-foreground">{testimonial.role}</p>
                  </div>
                </div>

                <div className="flex mb-3">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                  ))}
                </div>

                <p className="text-foreground text-sm leading-relaxed text-pretty">"{testimonial.content}"</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
