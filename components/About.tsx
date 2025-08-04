import { ImageWithFallback } from "./figma/ImageWithFallback"
import { useLanguage } from "../contexts/LanguageContext"

export function About() {
  const { t } = useLanguage()

  return (
    <section id="about" className="py-20 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold mb-6">{t('about.title')}</h2>
          <p className="text-xl text-muted-foreground max-w-4xl mx-auto">
            {t('about.subtitle')}
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-12 items-center mb-16">
          <div>
            <h3 className="text-3xl font-bold mb-6">{t('about.section1.title')}</h3>
            <p className="text-lg mb-6 text-muted-foreground">
              {t('about.section1.desc1')}
            </p>
            <p className="text-lg mb-6 text-muted-foreground">
              {t('about.section1.desc2')}
            </p>
          </div>
          <div className="relative h-96">
            <ImageWithFallback
              src="https://images.unsplash.com/photo-1622543925917-763aea0cc983?w=600&h=400&fit=crop"
              alt="Padel culture and lifestyle"
              className="w-full h-full object-cover rounded-lg"
            />
          </div>
        </div>

        <div className="bg-white rounded-2xl p-8 mb-16">
          <h3 className="text-3xl font-bold mb-8 text-center">{t('about.location.title')}</h3>
          <div className="grid md:grid-cols-2 gap-8">
            <div className="space-y-6">
              <div>
                <h4 className="font-bold text-lg mb-2">{t('about.location.facade.title')}</h4>
                <p className="text-muted-foreground">{t('about.location.facade.desc')}</p>
              </div>
              <div>
                <h4 className="font-bold text-lg mb-2">{t('about.location.heritage.title')}</h4>
                <p className="text-muted-foreground">{t('about.location.heritage.desc')}</p>
              </div>
              <div>
                <h4 className="font-bold text-lg mb-2">{t('about.location.traffic.title')}</h4>
                <p className="text-muted-foreground">{t('about.location.traffic.desc')}</p>
              </div>
            </div>
            <div className="space-y-6">
              <div>
                <h4 className="font-bold text-lg mb-2">{t('about.location.market.title')}</h4>
                <p className="text-muted-foreground">{t('about.location.market.desc')}</p>
              </div>
              <div>
                <h4 className="font-bold text-lg mb-2">{t('about.location.brand.title')}</h4>
                <p className="text-muted-foreground">{t('about.location.brand.desc')}</p>
              </div>
              <div>
                <h4 className="font-bold text-lg mb-2">{t('about.location.marketing.title')}</h4>
                <p className="text-muted-foreground">{t('about.location.marketing.desc')}</p>
              </div>
            </div>
          </div>
        </div>

        {/* Company Vision & Mission */}
        <div className="grid md:grid-cols-2 gap-8 mb-16">
          <div className="bg-white rounded-2xl p-8">
            <h3 className="text-2xl font-bold mb-4">{t('about.vision.title')}</h3>
            <p className="text-muted-foreground">
              {t('about.vision.content')}
            </p>
          </div>
          <div className="bg-white rounded-2xl p-8">
            <h3 className="text-2xl font-bold mb-4">{t('about.mission.title')}</h3>
            <p className="text-muted-foreground">
              {t('about.mission.content')}
            </p>
          </div>
        </div>

        {/* Core Values */}
        <div className="bg-white rounded-2xl p-8 mb-16">
          <h3 className="text-2xl font-bold mb-8 text-center">{t('about.values.title')}</h3>
          <div className="grid md:grid-cols-3 gap-6">
            <div className="text-center">
              <div className="w-16 h-16 bg-primary rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl">🏆</span>
              </div>
              <h4 className="font-bold mb-2">{t('about.values.excellence.title')}</h4>
              <p className="text-sm text-muted-foreground">{t('about.values.excellence.desc')}</p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-primary rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl">🤝</span>
              </div>
              <h4 className="font-bold mb-2">{t('about.values.community.title')}</h4>
              <p className="text-sm text-muted-foreground">{t('about.values.community.desc')}</p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-primary rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl">🚀</span>
              </div>
              <h4 className="font-bold mb-2">{t('about.values.innovation.title')}</h4>
              <p className="text-sm text-muted-foreground">{t('about.values.innovation.desc')}</p>
            </div>
          </div>
        </div>

        {/* Company Stats */}
        <div className="text-center">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            <div>
              <div className="text-4xl font-bold text-primary mb-2">500m</div>
              <div className="text-sm text-muted-foreground">{t('hero.location')}</div>
            </div>
            <div>
              <div className="text-4xl font-bold text-primary mb-2">24/7</div>
              <div className="text-sm text-muted-foreground">Brand Visibility</div>
            </div>
            <div>
              <div className="text-4xl font-bold text-primary mb-2">1000+</div>
              <div className="text-sm text-muted-foreground">Daily Foot Traffic</div>
            </div>
            <div>
              <div className="text-4xl font-bold text-primary mb-2">100%</div>
              <div className="text-sm text-muted-foreground">Urban Culture</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}