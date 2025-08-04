import { Card, CardContent, CardHeader, CardTitle } from "./ui/card"
import { Badge } from "./ui/badge"

interface DevelopmentPlanCardProps {
  title: string
  status: string
  timeline: string
  description: string
  features: string[]
}

export function DevelopmentPlanCard({ title, status, timeline, description, features }: DevelopmentPlanCardProps) {
  return (
    <Card className="h-full">
      <CardHeader>
        <div className="flex justify-between items-start mb-2">
          <CardTitle className="text-xl">{title}</CardTitle>
          <Badge variant={status === 'In Progress' ? 'default' : status === 'Development' ? 'secondary' : 'outline'}>
            {status}
          </Badge>
        </div>
        <p className="text-sm text-muted-foreground">{timeline}</p>
      </CardHeader>
      <CardContent>
        <p className="mb-4 text-muted-foreground">{description}</p>
        <div className="space-y-2">
          {features.map((feature, featureIndex) => (
            <div key={featureIndex} className="flex items-center">
              <div className="w-2 h-2 bg-primary rounded-full mr-3"></div>
              <span className="text-sm">{feature}</span>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  )
}