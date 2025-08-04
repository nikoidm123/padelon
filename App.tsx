import { LanguageProvider } from "./contexts/LanguageContext"
import { Header } from "./components/Header"
import { Hero } from "./components/Hero"
import { About } from "./components/About"
import { ManagementTeam } from "./components/ManagementTeam"
import { Services } from "./components/Services"
import { Membership } from "./components/Membership"
import { Shop } from "./components/Shop"
import { DevelopmentPlans } from "./components/DevelopmentPlans"
import { Investor } from "./components/Investor"
import { Booking } from "./components/Booking"
import { Contact } from "./components/Contact"
import { Footer } from "./components/Footer"

export default function App() {
  return (
    <LanguageProvider>
      <div className="min-h-screen bg-background text-foreground">
        <Header />
        <main className="overflow-x-hidden">
          <Hero />
          <About />
          <ManagementTeam />
          <Services />
          <Membership />
          <Shop />
          <DevelopmentPlans />
          <Investor />
          <Booking />
          <Contact />
        </main>
        <Footer />
      </div>
    </LanguageProvider>
  )
}