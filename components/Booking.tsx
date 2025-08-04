import { useState } from "react"
import { Button } from "./ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "./ui/card"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "./ui/select"
import { Calendar } from "./ui/calendar"
import { Badge } from "./ui/badge"
import { locationsData } from "../constants/locations"
import whatsappIcon from "figma:asset/d781c6c808f232be71c9142e853a45c02820619c.png"

const timeSlots = [
  "07:00", "08:00", "09:00", "10:00", "11:00", "12:00",
  "13:00", "14:00", "15:00", "16:00", "17:00", "18:00",
  "19:00", "20:00", "21:00", "22:00"
]

const courts = ["Court 1", "Court 2", "Court 3"]

export function Booking() {
  const [selectedDate, setSelectedDate] = useState<Date | undefined>(new Date())
  const [selectedTime, setSelectedTime] = useState("")
  const [selectedCourt, setSelectedCourt] = useState("")
  const [selectedLocation, setSelectedLocation] = useState("")

  const isEarlyBird = () => {
    const currentDate = new Date()
    const augustStart = new Date(2025, 7, 1) // August 1, 2025
    const septemberStart = new Date(2025, 8, 1) // September 1, 2025
    
    if (currentDate < augustStart) {
      return "coming-soon"
    } else if (currentDate < septemberStart) {
      return "early-bird"
    } else {
      return "open"
    }
  }

  const bookingStatus = isEarlyBird()

  const formatDate = (date: Date) => {
    const day = date.getDate().toString().padStart(2, '0')
    const month = (date.getMonth() + 1).toString().padStart(2, '0')
    const year = date.getFullYear()
    return `${day}/${month}/${year}`
  }

  return (
    <section id="booking" className="py-20 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold mb-4">Book Your Court</h2>
          <div className="flex justify-center mb-6">
            {bookingStatus === "coming-soon" && (
              <Badge variant="secondary" className="text-lg px-4 py-2">
                Early Booking Opens August 2025
              </Badge>
            )}
            {bookingStatus === "early-bird" && (
              <Badge variant="default" className="text-lg px-4 py-2 bg-green-600">
                🎉 Early Bird Booking Now Open!
              </Badge>
            )}
            {bookingStatus === "open" && (
              <Badge variant="default" className="text-lg px-4 py-2">
                Now Open for Booking
              </Badge>
            )}
          </div>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            {bookingStatus === "coming-soon" && "Get ready for the ultimate padel experience. Early booking starts August 2025!"}
            {bookingStatus === "early-bird" && "Book now and be among the first to experience Padelon when we open in September 2025!"}
            {bookingStatus === "open" && "Welcome to Padelon! Book your court and join the padel revolution in Bandung."}
          </p>
        </div>

        <div className="max-w-4xl mx-auto">
          <Card>
            <CardHeader>
              <CardTitle>Reserve Your Court Time</CardTitle>
              <CardDescription>
                Choose your preferred location, date, time, and court for the ultimate padel experience.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div>
                <label className="block mb-2">Select Location</label>
                <Select value={selectedLocation} onValueChange={setSelectedLocation}>
                  <SelectTrigger>
                    <SelectValue placeholder="Choose a location" />
                  </SelectTrigger>
                  <SelectContent>
                    {locationsData.map((location) => (
                      <SelectItem key={location.value} value={location.value}>
                        <div className="flex flex-col">
                          <span>{location.name}</span>
                          <span className="text-sm text-muted-foreground">{location.status}</span>
                        </div>
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <label className="block mb-2">Select Date</label>
                  <Calendar
                    mode="single"
                    selected={selectedDate}
                    onSelect={setSelectedDate}
                    className="rounded-md border"
                    disabled={(date) => {
                      // Disable dates before August 2025 for early booking
                      const minDate = new Date(2025, 7, 1)
                      return date < minDate
                    }}
                  />
                </div>

                <div className="space-y-4">
                  <div>
                    <label className="block mb-2">Select Court</label>
                    <Select value={selectedCourt} onValueChange={setSelectedCourt}>
                      <SelectTrigger>
                        <SelectValue placeholder="Choose a court" />
                      </SelectTrigger>
                      <SelectContent>
                        {courts.map((court) => (
                          <SelectItem key={court} value={court}>
                            {court}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>

                  <div>
                    <label className="block mb-2">Select Time</label>
                    <div className="grid grid-cols-4 gap-2 max-h-48 overflow-y-auto">
                      {timeSlots.map((time) => (
                        <Button
                          key={time}
                          variant={selectedTime === time ? "default" : "outline"}
                          size="sm"
                          onClick={() => setSelectedTime(time)}
                          className="text-sm"
                        >
                          {time}
                        </Button>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              <div className="bg-muted/50 p-4 rounded-lg">
                <h4 className="font-semibold mb-2">Booking Summary</h4>
                <div className="space-y-1 text-sm">
                  <p><strong>Location:</strong> {selectedLocation ? locationsData.find(l => l.value === selectedLocation)?.name : "Not selected"}</p>
                  <p><strong>Date:</strong> {selectedDate ? formatDate(selectedDate) : "Not selected"}</p>
                  <p><strong>Time:</strong> {selectedTime || "Not selected"}</p>
                  <p><strong>Court:</strong> {selectedCourt || "Not selected"}</p>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row gap-4">
                <Button 
                  className="flex-1" 
                  disabled={!selectedDate || !selectedTime || !selectedCourt || !selectedLocation || bookingStatus === "coming-soon"}
                >
                  {bookingStatus === "coming-soon" ? "Booking Opens August 2025" : 
                   bookingStatus === "early-bird" ? "Early Bird Booking" : "Book Now"}
                </Button>
                <Button 
                  variant="outline"
                  asChild
                  className="sm:w-auto w-full"
                >
                  <a 
                    href="https://wa.me/6208888113746"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-center gap-2"
                  >
                    <img src={whatsappIcon} alt="WhatsApp" className="w-6 h-6" />
                    08888113746
                  </a>
                </Button>
              </div>

              {bookingStatus === "early-bird" && (
                <div className="bg-green-50 border border-green-200 p-4 rounded-lg">
                  <p className="text-sm text-green-800">
                    🎉 <strong>Early Bird Special:</strong> Book now and enjoy special pre-opening rates! 
                    Courts will be ready for play when we officially open in September 2025.
                  </p>
                </div>
              )}
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  )
}