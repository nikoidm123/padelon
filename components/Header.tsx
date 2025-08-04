import { useState } from "react"
import { Button } from "./ui/button"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "./ui/dropdown-menu"
import { ChevronDown, Globe } from "lucide-react"
import { useLanguage } from "../contexts/LanguageContext"
import padelonLogo from "figma:asset/04db60ac824256d3729d47fc675bc49ff8c73625.png"

export function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const { language, setLanguage, t } = useLanguage()

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId)
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' })
    }
    setIsMenuOpen(false)
  }

  const toggleLanguage = () => {
    setLanguage(language === 'en' ? 'id' : 'en')
  }

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-16 items-center justify-between">
        <div className="flex items-center space-x-2">
          <img src={padelonLogo} alt="PADELON" className="h-12 w-auto" />
        </div>
        
        <nav className="hidden md:flex items-center space-x-6">
          {/* About Us Dropdown */}
          <DropdownMenu>
            <DropdownMenuTrigger className="flex items-center space-x-1 hover:text-primary transition-colors">
              <span>{t('nav.about')}</span>
              <ChevronDown className="h-4 w-4" />
            </DropdownMenuTrigger>
            <DropdownMenuContent align="start" className="w-48">
              <DropdownMenuItem 
                onClick={() => scrollToSection('about')}
                className="cursor-pointer"
              >
                {t('nav.company')}
              </DropdownMenuItem>
              <DropdownMenuItem 
                onClick={() => scrollToSection('management-team')}
                className="cursor-pointer"
              >
                {t('nav.team')}
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>

          <a href="#service" className="hover:text-primary transition-colors">{t('nav.service')}</a>
          <a href="#membership" className="hover:text-primary transition-colors">{t('nav.membership')}</a>
          <a href="#shop" className="hover:text-primary transition-colors">{t('nav.shop')}</a>
          <a href="#investor" className="hover:text-primary transition-colors">{t('nav.investor')}</a>
          <a href="#booking" className="hover:text-primary transition-colors">{t('nav.booking')}</a>
          <a href="#contact" className="hover:text-primary transition-colors">{t('nav.contact')}</a>
        </nav>

        <div className="flex items-center space-x-2">
          {/* Language Switcher */}
          <Button 
            variant="ghost" 
            size="sm"
            onClick={toggleLanguage}
            className="hidden sm:flex items-center space-x-1"
          >
            <Globe className="h-4 w-4" />
            <span className="uppercase font-medium">{language}</span>
          </Button>
          
          <Button variant="outline" size="sm" className="hidden sm:flex">
            🛒 {t('nav.cart')}
          </Button>
          <Button 
            className="md:hidden"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            Menu
          </Button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <div className="md:hidden border-t bg-background/95 backdrop-blur">
          <div className="container py-4 space-y-4">
            <div className="flex items-center justify-between mb-4">
              <Button 
                variant="ghost" 
                size="sm"
                onClick={toggleLanguage}
                className="flex items-center space-x-1"
              >
                <Globe className="h-4 w-4" />
                <span className="uppercase font-medium">{language}</span>
              </Button>
            </div>
            
            <div className="space-y-2">
              <div className="font-medium px-2 py-1">{t('nav.about')}</div>
              <button 
                onClick={() => scrollToSection('about')}
                className="block w-full text-left px-4 py-2 text-sm hover:bg-muted rounded"
              >
                {t('nav.company')}
              </button>
              <button 
                onClick={() => scrollToSection('management-team')}
                className="block w-full text-left px-4 py-2 text-sm hover:bg-muted rounded"
              >
                {t('nav.team')}
              </button>
            </div>
            <a href="#service" className="block px-2 py-1 hover:text-primary transition-colors">{t('nav.service')}</a>
            <a href="#membership" className="block px-2 py-1 hover:text-primary transition-colors">{t('nav.membership')}</a>
            <a href="#shop" className="block px-2 py-1 hover:text-primary transition-colors">{t('nav.shop')}</a>
            <a href="#investor" className="block px-2 py-1 hover:text-primary transition-colors">{t('nav.investor')}</a>
            <a href="#booking" className="block px-2 py-1 hover:text-primary transition-colors">{t('nav.booking')}</a>
            <a href="#contact" className="block px-2 py-1 hover:text-primary transition-colors">{t('nav.contact')}</a>
          </div>
        </div>
      )}
    </header>
  )
}