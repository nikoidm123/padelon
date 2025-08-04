import { ServiceCard } from "./ServiceCard"
import { useLanguage } from "../contexts/LanguageContext"
import { servicesData } from "../constants/services"

export function Services() {
  const { t } = useLanguage()

  return (
    <section id="service" className="py-20 bg-gradient-to-br from-primary/5 to-secondary/20">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold mb-4 text-primary">{t('services.title')}</h2>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
            {t('services.subtitle')}
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
          {servicesData.map((service, index) => (
            <ServiceCard key={index} {...service} />
          ))}
        </div>

        {/* Service Highlights */}
        <div className="bg-primary text-primary-foreground rounded-2xl p-8 racing-green-glow">
          <div className="text-center mb-8">
            <h3 className="text-2xl font-bold mb-4">{t('services.why.title')}</h3>
            <p className="text-primary-foreground/90">
              {t('services.why.subtitle')}
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            <div className="text-center">
              <div className="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl">🏆</span>
              </div>
              <h4 className="font-bold mb-2">{t('services.why.quality.title')}</h4>
              <p className="text-sm text-primary-foreground/80">
                {t('services.why.quality.desc')}
              </p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl">🌟</span>
              </div>
              <h4 className="font-bold mb-2">{t('services.why.integrated.title')}</h4>
              <p className="text-sm text-primary-foreground/80">
                {t('services.why.integrated.desc')}
              </p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl">📍</span>
              </div>
              <h4 className="font-bold mb-2">{t('services.why.location.title')}</h4>
              <p className="text-sm text-primary-foreground/80">
                {t('services.why.location.desc')}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}