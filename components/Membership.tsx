import { Button } from "./ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card"
import { Badge } from "./ui/badge"
import { Check, X } from "lucide-react"
import { MemberCard } from "./MemberCard"
import { useLanguage } from "../contexts/LanguageContext"
import { membershipTiers } from "../constants/membership"

export function Membership() {
  const { language, t } = useLanguage()

  const renderFeatureValue = (value: any, isBoolean?: boolean) => {
    if (isBoolean) {
      return value ? (
        <Check className="h-4 w-4 text-green-500 flex-shrink-0" />
      ) : (
        <X className="h-4 w-4 text-gray-400 flex-shrink-0" />
      )
    }
    
    if (typeof value === 'object' && value.en && value.id) {
      return language === 'en' ? value.en : value.id
    }
    
    return value
  }

  return (
    <section id="membership" className="py-12 sm:py-16 lg:py-20 bg-gradient-to-br from-muted/30 to-primary/5">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12 sm:mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold mb-4 sm:mb-6 text-primary">
            {t('membership.title') as string}
          </h2>
          <p className="text-base sm:text-lg text-muted-foreground max-w-4xl mx-auto px-2">
            {t('membership.subtitle') as string}
          </p>
        </div>

        {/* Sample Membership Cards */}
        <div className="mb-16">
          <div className="text-center mb-8">
            <h3 className="text-2xl sm:text-3xl font-bold mb-4 text-primary">
              {language === 'en' ? 'Your Membership Card' : 'Kartu Member Anda'}
            </h3>
            <p className="text-sm sm:text-base text-muted-foreground max-w-2xl mx-auto px-2">
              {language === 'en' 
                ? 'Each membership tier comes with a premium membership card featuring exclusive design and benefits.'
                : 'Setiap tingkat membership dilengkapi dengan kartu member premium dengan desain eksklusif dan keuntungan.'
              }
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            <div className="text-center">
              <MemberCard tier="basic" memberName="ALEX CHEN" />
              <p className="mt-4 text-sm font-medium text-muted-foreground">SLAY BASIC</p>
            </div>
            <div className="text-center">
              <MemberCard tier="pro" memberName="SARAH JONES" />
              <p className="mt-4 text-sm font-medium text-primary">SLAY PRO</p>
              <Badge className="mt-1 text-xs">{t('membership.popular') as string}</Badge>
            </div>
            <div className="text-center">
              <MemberCard tier="elite" memberName="DAVID WANG" />
              <p className="mt-4 text-sm font-medium text-amber-600">SLAY ELITE</p>
            </div>
          </div>
        </div>

        {/* Membership Tiers */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8 mb-12 sm:mb-16">
          {membershipTiers.map((tier, index) => (
            <Card 
              key={tier.id} 
              className={`relative overflow-hidden transition-all duration-300 hover:shadow-2xl hover:shadow-primary/20 ${
                tier.popular ? 'ring-2 ring-primary racing-green-glow md:scale-105' : ''
              }`}
            >
              {tier.popular && (
                <div className="absolute top-0 left-0 right-0 z-10">
                  <div className="bg-primary text-primary-foreground text-center py-2 text-xs sm:text-sm font-medium">
                    {t('membership.popular') as string}
                  </div>
                </div>
              )}
              
              <CardHeader className={`text-center px-4 sm:px-6 ${tier.popular ? 'pt-12 sm:pt-14' : 'pt-6 sm:pt-8'}`}>
                <CardTitle className="text-xl sm:text-2xl font-bold text-primary mb-2">
                  {language === 'en' ? tier.nameEn : tier.nameId}
                </CardTitle>
                <div className="text-2xl sm:text-3xl font-bold mb-1">{tier.price}</div>
                <div className="text-xs sm:text-sm text-muted-foreground">{t('membership.monthly') as string}</div>
              </CardHeader>

              <CardContent className="space-y-4 px-4 sm:px-6 pb-6">
                {/* Key Features */}
                <div className="space-y-3">
                  <div className="flex justify-between items-start gap-2">
                    <span className="text-xs sm:text-sm font-medium leading-tight">
                      {t('membership.features.bookingHours') as string}
                    </span>
                    <span className="text-xs sm:text-sm text-primary font-medium text-right leading-tight">
                      {renderFeatureValue(tier.features.bookingHours)}
                    </span>
                  </div>
                  
                  <div className="flex justify-between items-start gap-2">
                    <span className="text-xs sm:text-sm font-medium leading-tight">
                      {t('membership.features.playingTime') as string}
                    </span>
                    <span className="text-xs sm:text-sm text-primary font-medium text-right leading-tight">
                      {renderFeatureValue(tier.features.playingTime)}
                    </span>
                  </div>
                  
                  <div className="flex justify-between items-start gap-2">
                    <span className="text-xs sm:text-sm font-medium leading-tight">
                      {t('membership.features.freeMerchandise') as string}
                    </span>
                    <span className="text-xs sm:text-sm text-primary font-medium text-right leading-tight">
                      {renderFeatureValue(tier.features.freeMerchandise)}
                    </span>
                  </div>
                </div>

                <div className="border-t pt-4">
                  <div className="space-y-2 text-xs sm:text-sm">
                    <div className="flex items-center justify-between gap-2">
                      <span className="leading-tight">{t('membership.features.memberTournament') as string}</span>
                      {renderFeatureValue(tier.features.memberTournament, true)}
                    </div>
                    
                    <div className="flex items-center justify-between gap-2">
                      <span className="leading-tight">{t('membership.features.vipLockerLounge') as string}</span>
                      {renderFeatureValue(tier.features.vipLockerLounge, true)}
                    </div>
                    
                    <div className="flex items-center justify-between gap-2">
                      <span className="leading-tight">{t('membership.features.freeTowel') as string}</span>
                      {renderFeatureValue(tier.features.freeTowel, true)}
                    </div>
                    
                    <div className="flex items-center justify-between gap-2">
                      <span className="leading-tight">{t('membership.features.membershipCard') as string}</span>
                      {renderFeatureValue(tier.features.membershipCard, true)}
                    </div>
                    
                    <div className="flex items-center justify-between gap-2">
                      <span className="leading-tight">{t('membership.features.welcomeDrink') as string}</span>
                      {renderFeatureValue(tier.features.welcomeDrink, true)}
                    </div>
                    
                    <div className="flex items-center justify-between gap-2">
                      <span className="leading-tight">{t('membership.features.recoveryZone') as string}</span>
                      {renderFeatureValue(tier.features.recoveryZone, true)}
                    </div>
                    
                    <div className="flex items-center justify-between gap-2">
                      <span className="leading-tight">{t('membership.features.exclusiveCommunity') as string}</span>
                      {renderFeatureValue(tier.features.exclusiveCommunity, true)}
                    </div>
                    
                    <div className="flex items-center justify-between gap-2">
                      <span className="leading-tight">{t('membership.features.birthdayGift') as string}</span>
                      {renderFeatureValue(tier.features.birthdayGift, true)}
                    </div>
                  </div>
                </div>

                {/* Discounts */}
                <div className="bg-muted/50 rounded-lg p-3 sm:p-4 space-y-2">
                  <div className="text-xs sm:text-sm font-medium mb-2">Member Discounts:</div>
                  <div className="space-y-1 text-xs">
                    <div className="flex justify-between">
                      <span>{t('membership.features.racketRental') as string}:</span>
                      <span className="font-medium">{tier.features.discounts.racketRental}%</span>
                    </div>
                    <div className="flex justify-between">
                      <span>{t('membership.features.ballPurchase') as string}:</span>
                      <span className="font-medium">{tier.features.discounts.ballPurchase}%</span>
                    </div>
                    <div className="flex justify-between">
                      <span>{t('membership.features.ballRental') as string}:</span>
                      <span className="font-medium">{tier.features.discounts.ballRental}%</span>
                    </div>
                    <div className="flex justify-between">
                      <span>{t('membership.features.padelonProducts') as string}:</span>
                      <span className="font-medium">{tier.features.discounts.padelonProducts}%</span>
                    </div>
                  </div>
                </div>

                {/* Private Training Info */}
                <div className="text-center text-xs sm:text-sm text-muted-foreground bg-muted/30 rounded p-2">
                  <strong>{t('membership.features.privateTraining') as string}:</strong>{' '}
                  <span className="text-primary font-medium">
                    {renderFeatureValue(tier.features.privateTraining)}
                  </span>
                </div>

                <Button 
                  className={`w-full mt-4 ${
                    tier.popular 
                      ? 'bg-primary text-primary-foreground hover:bg-primary/90 racing-green-glow' 
                      : ''
                  }`}
                  variant={tier.popular ? 'default' : 'outline'}
                  size="sm"
                >
                  {t('membership.choosePlan') as string}
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Membership Benefits */}
        <div className="bg-white rounded-2xl p-6 sm:p-8 mb-12 sm:mb-16">
          <div className="text-center mb-6 sm:mb-8">
            <h3 className="text-2xl sm:text-3xl font-bold mb-3 sm:mb-4 text-primary">
              {t('membership.benefits.title') as string}
            </h3>
            <p className="text-sm sm:text-lg text-muted-foreground max-w-3xl mx-auto px-2">
              {t('membership.benefits.subtitle') as string}
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="text-center">
              <div className="w-12 h-12 sm:w-16 sm:h-16 bg-primary rounded-full flex items-center justify-center mx-auto mb-3 sm:mb-4">
                <span className="text-xl sm:text-2xl">👥</span>
              </div>
              <h4 className="font-bold mb-2 text-primary text-sm sm:text-base">
                {t('membership.benefits.community.title') as string}
              </h4>
              <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
                {t('membership.benefits.community.desc') as string}
              </p>
            </div>
            
            <div className="text-center">
              <div className="w-12 h-12 sm:w-16 sm:h-16 bg-primary rounded-full flex items-center justify-center mx-auto mb-3 sm:mb-4">
                <span className="text-xl sm:text-2xl">⭐</span>
              </div>
              <h4 className="font-bold mb-2 text-primary text-sm sm:text-base">
                {t('membership.benefits.priority.title') as string}
              </h4>
              <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
                {t('membership.benefits.priority.desc') as string}
              </p>
            </div>
            
            <div className="text-center">
              <div className="w-12 h-12 sm:w-16 sm:h-16 bg-primary rounded-full flex items-center justify-center mx-auto mb-3 sm:mb-4">
                <span className="text-xl sm:text-2xl">💰</span>
              </div>
              <h4 className="font-bold mb-2 text-primary text-sm sm:text-base">
                {t('membership.benefits.discounts.title') as string}
              </h4>
              <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
                {t('membership.benefits.discounts.desc') as string}
              </p>
            </div>
            
            <div className="text-center">
              <div className="w-12 h-12 sm:w-16 sm:h-16 bg-primary rounded-full flex items-center justify-center mx-auto mb-3 sm:mb-4">
                <span className="text-xl sm:text-2xl">🏆</span>
              </div>
              <h4 className="font-bold mb-2 text-primary text-sm sm:text-base">
                {t('membership.benefits.training.title') as string}
              </h4>
              <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
                {t('membership.benefits.training.desc') as string}
              </p>
            </div>
          </div>
        </div>

        {/* CTA Section */}
        <div className="text-center bg-primary text-primary-foreground rounded-2xl p-8 sm:p-12 racing-green-glow">
          <h3 className="text-2xl sm:text-3xl font-bold mb-3 sm:mb-4">
            {t('membership.cta.title') as string}
          </h3>
          <p className="text-sm sm:text-lg text-primary-foreground/90 mb-6 sm:mb-8 max-w-2xl mx-auto px-2">
            {t('membership.cta.subtitle') as string}
          </p>
          <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center">
            <Button size="lg" className="bg-white text-primary hover:bg-white/90 w-full sm:w-auto">
              {t('membership.cta.joinNow') as string}
            </Button>
            <Button size="lg" variant="outline" className="border-white text-white hover:bg-white/10 w-full sm:w-auto">
              {t('membership.cta.learnMore') as string}
            </Button>
          </div>
        </div>
      </div>
    </section>
  )
}