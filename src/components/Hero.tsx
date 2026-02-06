


import React from "react";
import { Button } from "@/components/ui/button";
import HeroBG from "../assets/images/hero.webp";

interface HeroProps {
  scrollToSection: (id: string) => void;
}

const Hero: React.FC<HeroProps> = ({ scrollToSection }) => {
  return (
    <section
      id="hero"
      className="relative min-h-[100svh] flex items-center justify-center bg-cover bg-center bg-no-repeat px-4 sm:px-6 lg:px-8"
      style={{
        backgroundImage: `linear-gradient(rgba(0,0,0,0.65), rgba(0,0,0,0.45)), url(${HeroBG})`,
      }}
    >
      {/* Overlay */}
      <div className="absolute inset-0 bg-black/40" />

      {/* Content */}
      <div className="relative z-10 w-full max-w-5xl text-center py-24 sm:py-32">
        <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-extrabold text-white mb-6 leading-tight">
          Welcome to{" "}
          <span className="text-primary block sm:inline">RestoOne</span>
        </h1>

        <p className="text-sm sm:text-base md:text-lg text-gray-200 mb-10 max-w-xl sm:max-w-2xl mx-auto">
          Where culinary artistry meets exceptional hospitality. Discover
          unforgettable vegetarian flavors crafted with passion and freshness.
        </p>


        <div className="flex flex-col sm:flex-row gap-4 sm:gap-6 justify-center items-stretch sm:items-center">
  <Button
    size="lg"
    className="
      w-full 
      sm:w-auto
      bg-primary 
      text-white 
      py-4 
      px-6 
      text-base 
      sm:text-lg 
      font-semibold 
      rounded-xl
      hover:bg-primary/90 
      transition
    "
    onClick={() => scrollToSection("menu")}
  >
    Explore Menu
  </Button>

  <Button
    size="lg"
    variant="outline"
    className="
      w-full 
      sm:w-auto
      border-white 
      text-white 
      py-4 
      px-6 
      text-base 
      sm:text-lg 
      font-semibold 
      rounded-xl
      hover:bg-white 
      hover:text-black 
      transition
    "
    onClick={() => scrollToSection("chefs")}
  >
    Meet Our Chefs
  </Button>
</div>

      </div>
    </section>
  );
};

export default Hero;
