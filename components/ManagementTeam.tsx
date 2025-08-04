import { ImageWithFallback } from "./figma/ImageWithFallback"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "./ui/card"
import { Badge } from "./ui/badge"
import { useLanguage } from "../contexts/LanguageContext"
import { teamData } from "../constants/team"

export function ManagementTeam() {
  const { t } = useLanguage()

  return (
    <section id="management-team" className="py-20 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold mb-4">{t('team.title')}</h2>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
            {t('team.subtitle')}
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8 mb-12">
          {teamData.map((member, index) => (
            <Card key={index} className="overflow-hidden">
              <CardHeader className="pb-4">
                <div className="flex items-center space-x-4">
                  <div className="relative h-20 w-20 rounded-full overflow-hidden">
                    <ImageWithFallback
                      src={member.image}
                      alt={member.name}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div>
                    <CardTitle className="text-xl">{member.name}</CardTitle>
                    <CardDescription className="text-sm text-muted-foreground mb-2">
                      {member.fullName}
                    </CardDescription>
                    <Badge variant="secondary">{member.role}</Badge>
                  </div>
                </div>
              </CardHeader>
              <CardContent className="space-y-4">
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {member.bio}
                </p>
                
                <div>
                  <h5 className="font-semibold text-sm mb-2">{t('team.achievements')}</h5>
                  <ul className="text-xs text-muted-foreground space-y-1">
                    {member.achievements.slice(0, 3).map((achievement, i) => (
                      <li key={i} className="flex items-start">
                        <span className="inline-block w-1 h-1 rounded-full bg-primary mt-2 mr-2 flex-shrink-0"></span>
                        {achievement}
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <h5 className="font-semibold text-sm mb-2">{t('team.background')}</h5>
                  <p className="text-xs text-muted-foreground leading-relaxed">
                    {member.background}
                  </p>
                </div>

                <div>
                  <h5 className="font-semibold text-sm mb-2">{t('team.contribution')}</h5>
                  <p className="text-xs text-muted-foreground leading-relaxed">
                    {member.contribution}
                  </p>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Team Statistics */}
        <div className="bg-white rounded-2xl p-8">
          <h3 className="text-2xl font-bold mb-8 text-center">{t('team.stats.title')}</h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            <div>
              <div className="text-3xl font-bold text-primary mb-2">40+</div>
              <div className="text-sm text-muted-foreground">{t('team.stats.experience')}</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-primary mb-2">15+</div>
              <div className="text-sm text-muted-foreground">{t('team.stats.companies')}</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-primary mb-2">100+</div>
              <div className="text-sm text-muted-foreground">{t('team.stats.partnerships')}</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-primary mb-2">1000+</div>
              <div className="text-sm text-muted-foreground">{t('team.stats.network')}</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}