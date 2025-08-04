import { ImageWithFallback } from "./figma/ImageWithFallback"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "./ui/card"
import { Badge } from "./ui/badge"
import { useLanguage } from "../contexts/LanguageContext"

interface ServiceCardProps {
  title: string
  description: string
  features: string[]
  image: string
  icon: string
  popular?: boolean
}

export function ServiceCard({ title, description, features = [], image, icon, popular = false }: ServiceCardProps) {
  const { t } = useLanguage()

  return (
    <Card className={`group overflow-hidden transition-all duration-300 hover:shadow-2xl hover:shadow-primary/20 ${popular ? 'ring-2 ring-primary racing-green-glow' : ''}`}>
      <CardHeader className="p-0">
        <div className="relative aspect-[4/3] overflow-hidden">
          <ImageWithFallback
            src={image}
            alt={title}
            className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
          />
          <div className="absolute top-4 left-4 flex gap-2">
            {popular && (
              <Badge className="bg-primary text-primary-foreground">
                ⭐ Popular
              </Badge>
            )}
          </div>
          <div className="absolute bottom-4 right-4">
            <div className="w-12 h-12 bg-primary/90 rounded-full flex items-center justify-center text-white text-xl backdrop-blur-sm">
              {icon}
            </div>
          </div>
        </div>
      </CardHeader>
      <CardContent className="p-6">
        <CardTitle className="text-xl mb-3 text-primary">{title}</CardTitle>
        <CardDescription className="text-muted-foreground mb-4 leading-relaxed">
          {description}
        </CardDescription>
        {features && features.length > 0 && (
          <div className="space-y-2">
            <h5 className="font-semibold text-sm text-primary">{t('services.features')}</h5>
            <ul className="space-y-1">
              {features.map((feature, index) => (
                <li key={index} className="text-sm text-muted-foreground flex items-start">
                  <span className="inline-block w-1.5 h-1.5 rounded-full bg-primary mt-2 mr-3 flex-shrink-0"></span>
                  {feature}
                </li>
              ))}
            </ul>
          </div>
        )}
      </CardContent>
    </Card>
  )
}