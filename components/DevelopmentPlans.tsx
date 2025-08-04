import { DevelopmentPlanCard } from "./DevelopmentPlanCard"
import { developmentPlansData } from "../constants/developmentPlans"

export function DevelopmentPlans() {
  return (
    <section className="py-20 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold mb-4">Development Plans</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Our vision for expanding padel across Indonesia with world-class facilities and technology.
          </p>
        </div>
        
        <div className="grid md:grid-cols-3 gap-8">
          {developmentPlansData.map((plan, index) => (
            <DevelopmentPlanCard key={index} {...plan} />
          ))}
        </div>
      </div>
    </section>
  )
}