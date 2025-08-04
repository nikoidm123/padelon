import React from 'react'
import { Button } from './ui/button'
import { ImageWithFallback } from './figma/ImageWithFallback'

export function Hero() {
  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden">
      <div className="absolute inset-0">
        <ImageWithFallback
          src="https://images.unsplash.com/photo-1557804506-669a67965ba0?ixlib=rb-4.0.3&auto=format&fit=crop&w=2074&q=80"
          alt="Business hero background"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 racing-green-gradient opacity-80"></div>
      </div>
      
      <div className="relative z-10 text-center text-white px-4">
        <h1 className="text-5xl md:text-6xl mb-6">
          Welcome to Our Company
        </h1>
        <p className="text-xl md:text-2xl mb-8 max-w-3xl mx-auto">
          Driving innovation and excellence in everything we do
        </p>
        <div className="space-x-4">
          <Button size="lg" className="bg-white text-primary hover:bg-gray-100">
            Get Started
          </Button>
          <Button size="lg" variant="outline" className="border-white text-white hover:bg-white hover:text-primary">
            Learn More
          </Button>
        </div>
      </div>
    </section>
  )
}