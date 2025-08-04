import { Button } from "./ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "./ui/card"
import { Badge } from "./ui/badge"
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "./ui/accordion"
import { ImageWithFallback } from "./figma/ImageWithFallback"
import { useLanguage } from "../contexts/LanguageContext"

export function Investor() {
  const { t } = useLanguage()

  return (
    <section id="investor" className="py-20 bg-gradient-to-br from-primary to-primary/80 text-primary-foreground">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <Badge className="bg-white/20 text-white border-white/30 backdrop-blur-sm mb-4">
            {t('investor.badge') as string}
          </Badge>
          <h2 className="text-4xl font-bold mb-6">{t('investor.title') as string}</h2>
          <p className="text-xl text-primary-foreground/90 max-w-4xl mx-auto">
            {t('investor.subtitle') as string}
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-center mb-16">
          <div>
            <h3 className="text-3xl font-bold mb-6">{t('investor.highlights') as string}</h3>
            <div className="space-y-6">
              <div className="bg-white/10 backdrop-blur-sm rounded-lg p-6 racing-green-border">
                <h4 className="text-xl font-bold mb-2">{t('investor.strategic.title') as string}</h4>
                <p className="text-primary-foreground/90">
                  {t('investor.strategic.desc') as string}
                </p>
              </div>
              <div className="bg-white/10 backdrop-blur-sm rounded-lg p-6 racing-green-border">
                <h4 className="text-xl font-bold mb-2">{t('investor.market.title') as string}</h4>
                <p className="text-primary-foreground/90">
                  {t('investor.market.desc') as string}
                </p>
              </div>
              <div className="bg-white/10 backdrop-blur-sm rounded-lg p-6 racing-green-border">
                <h4 className="text-xl font-bold mb-2">{t('investor.location.title') as string}</h4>
                <p className="text-primary-foreground/90">
                  {t('investor.location.desc') as string}
                </p>
              </div>
            </div>
          </div>
          <div className="relative">
            <ImageWithFallback
              src="https://images.unsplash.com/photo-1554469384-e58fac16e23a?w=600&h=400&fit=crop"
              alt="Investment opportunity"
              className="w-full h-96 object-cover rounded-lg racing-green-glow"
            />
          </div>
        </div>

        {/* Investment Details */}
        <div className="grid md:grid-cols-3 gap-8 mb-16">
          <Card className="bg-white/10 backdrop-blur-sm border-white/20">
            <CardHeader className="text-center">
              <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl text-primary">💰</span>
              </div>
              <CardTitle className="text-white">{t('investor.amount.title') as string}</CardTitle>
            </CardHeader>
            <CardContent className="text-center">
              <div className="text-3xl font-bold text-white mb-2">{t('investor.amount.value') as string}</div>
              <CardDescription className="text-primary-foreground/80">
                {t('investor.amount.desc') as string}
              </CardDescription>
            </CardContent>
          </Card>

          <Card className="bg-white/10 backdrop-blur-sm border-white/20">
            <CardHeader className="text-center">
              <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl text-primary">📊</span>
              </div>
              <CardTitle className="text-white">{t('investor.roi.title') as string}</CardTitle>
            </CardHeader>
            <CardContent className="text-center">
              <div className="text-3xl font-bold text-white mb-2">{t('investor.roi.value') as string}</div>
              <CardDescription className="text-primary-foreground/80">
                {t('investor.roi.desc') as string}
              </CardDescription>
            </CardContent>
          </Card>

          <Card className="bg-white/10 backdrop-blur-sm border-white/20">
            <CardHeader className="text-center">
              <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl text-primary">🗓️</span>
              </div>
              <CardTitle className="text-white">{t('investor.timeline.title') as string}</CardTitle>
            </CardHeader>
            <CardContent className="text-center">
              <div className="text-3xl font-bold text-white mb-2">{t('investor.timeline.value') as string}</div>
              <CardDescription className="text-primary-foreground/80">
                {t('investor.timeline.desc') as string}
              </CardDescription>
            </CardContent>
          </Card>
        </div>

        {/* Investment FAQ Section */}
        <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-8 mb-16">
          <div className="text-center mb-8">
            <h3 className="text-3xl font-bold mb-4">{t('investor.faq.title') as string}</h3>
            <p className="text-primary-foreground/90 max-w-2xl mx-auto">
              {t('investor.faq.subtitle') as string}
            </p>
          </div>

          <Accordion type="single" collapsible className="w-full max-w-4xl mx-auto">
            <AccordionItem value="item-1" className="border-white/20">
              <AccordionTrigger className="text-white hover:text-white/80 text-left">
                {t('investor.faq.q1.question') as string}
              </AccordionTrigger>
              <AccordionContent className="text-primary-foreground/90">
                {t('investor.faq.q1.answer') as string}
              </AccordionContent>
            </AccordionItem>

            <AccordionItem value="item-2" className="border-white/20">
              <AccordionTrigger className="text-white hover:text-white/80 text-left">
                {t('investor.faq.q2.question') as string}
              </AccordionTrigger>
              <AccordionContent className="text-primary-foreground/90">
                {t('investor.faq.q2.answer') as string}
              </AccordionContent>
            </AccordionItem>

            <AccordionItem value="item-3" className="border-white/20">
              <AccordionTrigger className="text-white hover:text-white/80 text-left">
                {t('investor.faq.q3.question') as string}
              </AccordionTrigger>
              <AccordionContent className="text-primary-foreground/90">
                {t('investor.faq.q3.answer') as string}
              </AccordionContent>
            </AccordionItem>

            <AccordionItem value="item-4" className="border-white/20">
              <AccordionTrigger className="text-white hover:text-white/80 text-left">
                {t('investor.faq.q4.question') as string}
              </AccordionTrigger>
              <AccordionContent className="text-primary-foreground/90">
                {t('investor.faq.q4.answer') as string}
              </AccordionContent>
            </AccordionItem>

            <AccordionItem value="item-5" className="border-white/20">
              <AccordionTrigger className="text-white hover:text-white/80 text-left">
                {t('investor.faq.q5.question') as string}
              </AccordionTrigger>
              <AccordionContent className="text-primary-foreground/90">
                {t('investor.faq.q5.answer') as string}
              </AccordionContent>
            </AccordionItem>

            <AccordionItem value="item-6" className="border-white/20">
              <AccordionTrigger className="text-white hover:text-white/80 text-left">
                {t('investor.faq.q6.question') as string}
              </AccordionTrigger>
              <AccordionContent className="text-primary-foreground/90">
                {t('investor.faq.q6.answer') as string}
              </AccordionContent>
            </AccordionItem>

            <AccordionItem value="item-7" className="border-white/20">
              <AccordionTrigger className="text-white hover:text-white/80 text-left">
                {t('investor.faq.q7.question') as string}
              </AccordionTrigger>
              <AccordionContent className="text-primary-foreground/90">
                {t('investor.faq.q7.answer') as string}
              </AccordionContent>
            </AccordionItem>

            <AccordionItem value="item-8" className="border-white/20">
              <AccordionTrigger className="text-white hover:text-white/80 text-left">
                {t('investor.faq.q8.question') as string}
              </AccordionTrigger>
              <AccordionContent className="text-primary-foreground/90">
                {t('investor.faq.q8.answer') as string}
              </AccordionContent>
            </AccordionItem>

            <AccordionItem value="item-9" className="border-white/20">
              <AccordionTrigger className="text-white hover:text-white/80 text-left">
                {t('investor.faq.q9.question') as string}
              </AccordionTrigger>
              <AccordionContent className="text-primary-foreground/90">
                {t('investor.faq.q9.answer') as string}
              </AccordionContent>
            </AccordionItem>

            <AccordionItem value="item-10" className="border-white/20">
              <AccordionTrigger className="text-white hover:text-white/80 text-left">
                {t('investor.faq.q10.question') as string}
              </AccordionTrigger>
              <AccordionContent className="text-primary-foreground/90">
                {t('investor.faq.q10.answer') as string}
              </AccordionContent>
            </AccordionItem>

            <AccordionItem value="item-11" className="border-white/20">
              <AccordionTrigger className="text-white hover:text-white/80 text-left">
                {t('investor.faq.q11.question') as string}
              </AccordionTrigger>
              <AccordionContent className="text-primary-foreground/90">
                {t('investor.faq.q11.answer') as string}
              </AccordionContent>
            </AccordionItem>

            <AccordionItem value="item-12" className="border-white/20">
              <AccordionTrigger className="text-white hover:text-white/80 text-left">
                {t('investor.faq.q12.question') as string}
              </AccordionTrigger>
              <AccordionContent className="text-primary-foreground/90">
                {t('investor.faq.q12.answer') as string}
              </AccordionContent>
            </AccordionItem>
          </Accordion>
        </div>

        {/* Call to Action */}
        <div className="text-center">
          <h3 className="text-2xl font-bold mb-4">{t('investor.ready') as string}</h3>
          <p className="text-lg text-primary-foreground/90 mb-8 max-w-2xl mx-auto">
            {t('investor.readyDesc') as string}
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center max-w-md mx-auto">
            <Button size="lg" className="bg-white text-primary hover:bg-white/90 racing-green-glow w-full sm:w-auto">
              {t('investor.requestDeck') as string}
            </Button>
            <Button size="lg" variant="outline" className="border-white text-white hover:bg-white/10 w-full sm:w-auto">
              {t('investor.scheduleMeeting') as string}
            </Button>
          </div>
          <p className="text-sm text-primary-foreground/70 mt-6">
            {t('investor.company') as string}
          </p>
        </div>
      </div>
    </section>
  )
}