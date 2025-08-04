import { useState } from "react"
import { ShopCard } from "./ShopCard"
import { Button } from "./ui/button"
import { Input } from "./ui/input"
import { Badge } from "./ui/badge"
import { shopCategories, shopProducts } from "../constants/shop"
import whatsappIcon from "figma:asset/d781c6c808f232be71c9142e853a45c02820619c.png"

export function Shop() {
  const [selectedCategory, setSelectedCategory] = useState("All Products")
  const [searchQuery, setSearchQuery] = useState("")

  const filteredProducts = shopProducts.filter(product => {
    const matchesCategory = selectedCategory === "All Products" || product.category === selectedCategory
    const matchesSearch = product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         product.description.toLowerCase().includes(searchQuery.toLowerCase())
    return matchesCategory && matchesSearch
  })

  const featuredProducts = shopProducts.filter(product => product.featured)

  return (
    <section id="shop" className="py-20">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold mb-4">Padelon Shop</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Gear up with premium padel equipment and exclusive Padelon merchandise. 
            Everything you need to elevate your game and express your padel lifestyle.
          </p>
        </div>

        {/* Featured Products */}
        <div className="mb-16">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-2xl font-bold">Featured Products</h3>
            <Badge variant="default" className="bg-red-600">
              ⭐ Best Sellers
            </Badge>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {featuredProducts.map((product) => (
              <ShopCard key={product.id} {...product} />
            ))}
          </div>
        </div>

        {/* Search and Filter */}
        <div className="mb-8">
          <div className="flex flex-col md:flex-row gap-4 mb-6">
            <div className="flex-1">
              <Input
                placeholder="Search products..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full"
              />
            </div>
            <Button variant="outline">
              🛒 Cart (0)
            </Button>
          </div>

          {/* Category Filter */}
          <div className="flex flex-wrap gap-2 mb-6">
            {shopCategories.map((category) => (
              <Button
                key={category}
                variant={selectedCategory === category ? "default" : "outline"}
                size="sm"
                onClick={() => setSelectedCategory(category)}
              >
                {category}
              </Button>
            ))}
          </div>
        </div>

        {/* Products Grid */}
        <div className="mb-8">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-xl font-bold">
              {selectedCategory === "All Products" 
                ? `All Products (${filteredProducts.length})` 
                : `${selectedCategory} (${filteredProducts.length})`}
            </h3>
            {searchQuery && (
              <Badge variant="outline">
                Search: "{searchQuery}"
              </Badge>
            )}
          </div>
          
          {filteredProducts.length > 0 ? (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {filteredProducts.map((product) => (
                <ShopCard key={product.id} {...product} />
              ))}
            </div>
          ) : (
            <div className="text-center py-12">
              <p className="text-lg text-muted-foreground mb-4">
                No products found matching your criteria.
              </p>
              <Button onClick={() => {
                setSearchQuery("")
                setSelectedCategory("All Products")
              }}>
                Clear Filters
              </Button>
            </div>
          )}
        </div>

        {/* Shop Info */}
        <div className="bg-muted/30 rounded-2xl p-8 text-center">
          <h3 className="text-2xl font-bold mb-4">Visit Our Physical Store</h3>
          <p className="text-muted-foreground mb-4">
            Try before you buy! Visit our flagship store at Padelon Tamblong to test equipment 
            and get expert advice from our team.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg">
              📍 Visit Store
            </Button>
            <Button size="lg" variant="outline" asChild>
              <a 
                href="https://wa.me/6208888113746"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2"
              >
                <img src={whatsappIcon} alt="WhatsApp" className="w-6 h-6" />
                08888113746
              </a>
            </Button>
          </div>
          <p className="text-sm text-muted-foreground mt-4">
            Free shipping on orders over IDR 500,000 • 30-day return policy • Expert fitting available
          </p>
        </div>
      </div>
    </section>
  )
}