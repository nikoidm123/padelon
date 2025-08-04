import { ImageWithFallback } from "./figma/ImageWithFallback"
import { Button } from "./ui/button"
import { Badge } from "./ui/badge"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "./ui/card"

interface ShopCardProps {
  id: number
  name: string
  category: string
  price: string
  originalPrice?: string | null
  image: string
  description: string
  featured: boolean
  inStock: boolean
}

export function ShopCard({ 
  name, 
  category, 
  price, 
  originalPrice, 
  image, 
  description, 
  featured, 
  inStock 
}: ShopCardProps) {
  return (
    <Card className={`group overflow-hidden transition-all duration-300 hover:shadow-lg ${featured ? 'ring-2 ring-primary' : ''}`}>
      <CardHeader className="p-0">
        <div className="relative aspect-square overflow-hidden">
          <ImageWithFallback
            src={image}
            alt={name}
            className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
          />
          <div className="absolute top-2 left-2 flex gap-2">
            {featured && (
              <Badge variant="default" className="bg-red-600">
                Featured
              </Badge>
            )}
            {!inStock && (
              <Badge variant="secondary">
                Out of Stock
              </Badge>
            )}
            {originalPrice && (
              <Badge variant="destructive">
                Sale
              </Badge>
            )}
          </div>
        </div>
      </CardHeader>
      <CardContent className="p-4">
        <div className="mb-2">
          <Badge variant="outline" className="text-xs">
            {category}
          </Badge>
        </div>
        <CardTitle className="text-lg mb-2 line-clamp-1">{name}</CardTitle>
        <CardDescription className="text-sm mb-3 line-clamp-2">
          {description}
        </CardDescription>
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center space-x-2">
            <span className="text-lg font-bold text-primary">{price}</span>
            {originalPrice && (
              <span className="text-sm text-muted-foreground line-through">
                {originalPrice}
              </span>
            )}
          </div>
        </div>
        <div className="flex gap-2">
          <Button 
            size="sm" 
            className="flex-1" 
            disabled={!inStock}
          >
            {inStock ? "Add to Cart" : "Out of Stock"}
          </Button>
          <Button size="sm" variant="outline">
            View Details
          </Button>
        </div>
      </CardContent>
    </Card>
  )
}