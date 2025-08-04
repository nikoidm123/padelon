import { Button } from "./ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "./ui/card"
import { Input } from "./ui/input"
import { Textarea } from "./ui/textarea"
import { Badge } from "./ui/badge"
import { locationsData } from "../constants/locations"
import whatsappIcon from "figma:asset/d781c6c808f232be71c9142e853a45c02820619c.png"

export function Contact() {
  return (
    <section id="contact" className="py-20">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold mb-4">Contact Us</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Ready to join the padel revolution? Get in touch with us for bookings, 
            partnerships, or investment opportunities.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12">
          <div className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Get in Touch</CardTitle>
                <CardDescription>
                  We'd love to hear from you. Send us a message and we'll respond as soon as possible.
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <Input placeholder="First Name" />
                  <Input placeholder="Last Name" />
                </div>
                <Input placeholder="Email Address" type="email" />
                <Input placeholder="Phone Number" type="tel" />
                <Textarea placeholder="Your Message" rows={4} />
                <Button className="w-full">Send Message</Button>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Direct Contact</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center space-x-3">
                  <div className="h-10 w-10 rounded-full bg-primary/10 flex items-center justify-center">
                    <img src={whatsappIcon} alt="WhatsApp" className="w-8 h-8" />
                  </div>
                  <div>
                    <p className="font-semibold">WhatsApp</p>
                    <a 
                      href="https://wa.me/6208888113746"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-primary hover:text-primary/80 transition-colors flex items-center gap-2 text-sm"
                    >
                      <img src={whatsappIcon} alt="WhatsApp" className="w-6 h-6" />
                      08888113746
                    </a>
                  </div>
                </div>
                <div className="flex items-center space-x-3">
                  <div className="h-10 w-10 rounded-full bg-primary/10 flex items-center justify-center">
                    📧
                  </div>
                  <div>
                    <p className="font-semibold">Email</p>
                    <p className="text-muted-foreground">hello@padelon.id</p>
                  </div>
                </div>
                <div className="flex items-center space-x-3">
                  <div className="h-10 w-10 rounded-full bg-primary/10 flex items-center justify-center">
                    🏢
                  </div>
                  <div>
                    <p className="font-semibold">Legal Entity</p>
                    <p className="text-muted-foreground">PT. Prima Raya Optima</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          <div className="space-y-6">
            <div>
              <h3 className="text-2xl font-bold mb-6">Our Locations</h3>
              <div className="space-y-4">
                {locationsData.map((location) => (
                  <Card key={location.value}>
                    <CardContent className="p-6">
                      <div className="flex justify-between items-start mb-3">
                        <h4 className="font-bold text-lg">{location.name}</h4>
                        <Badge variant={location.status.includes("Opening") ? "default" : "secondary"}>
                          {location.status}
                        </Badge>
                      </div>
                      <p className="text-muted-foreground mb-3">{location.address}</p>
                      <div className="flex justify-between items-center">
                        <span className="text-sm text-muted-foreground">
                          {typeof location.courts === 'number' ? `${location.courts} Courts` : location.courts}
                        </span>
                        <Button variant="outline" size="sm" asChild>
                          <a 
                            href={`https://wa.me/62${location.phone.substring(1)}`}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="flex items-center gap-2"
                          >
                            <img src={whatsappIcon} alt="WhatsApp" className="w-5 h-5" />
                            {location.phone}
                          </a>
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>

            <Card className="bg-gradient-to-r from-green-50 to-blue-50 border-green-200">
              <CardContent className="p-6">
                <h4 className="font-bold text-lg mb-3">Opening Timeline</h4>
                <div className="space-y-3">
                  <div className="flex items-center space-x-3">
                    <div className="h-3 w-3 rounded-full bg-yellow-400"></div>
                    <span><strong>August 2025:</strong> Construction starts & Early booking opens</span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <div className="h-3 w-3 rounded-full bg-green-400"></div>
                    <span><strong>September 2025:</strong> Grand opening Padelon Tamblong</span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <div className="h-3 w-3 rounded-full bg-blue-400"></div>
                    <span><strong>2026:</strong> Expansion to Buah Batu area</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </section>
  )
}