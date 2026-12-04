"use client";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { useSession } from "@fullauth/react";
import {
  Activity,
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  Shield,
  TrendingUp,
  Zap,
} from "lucide-react";
import Link from "next/link";

import { useState, useEffect } from "react";
export default function Home() {
  const { session } = useSession();
  const [currentSlide, setCurrentSlide] = useState(0);

  const slides: {
    image: string;
    alt: string;
    caption: string;
  }[] = [
    {
      image: "/images/slide-fitness.jpg",
      alt: "Health Dashboard Overview",
      caption: "Comprehensive health metrics at a glance",
    },
    {
      image: "/images/slide-wellness.jpg",
      alt: "Real-time Monitoring",
      caption: "Seamless integration with your devices",
    },
    {
      image: "/images/features-sleep.jpg",
      alt: "Health Dashboard Overview",
      caption: "Seamless integration with your devices",
    },
    
  ];

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % slides.length);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);
  };
   // AUTO SLIDE EVERY 3 SECONDS
useEffect(() => {
  const interval = setInterval(() => {
    setCurrentSlide((prev) => (prev + 1) % slides.length);
  }, 3000); // 3 seconds

  return () => clearInterval(interval);
}, [slides.length]);

  return (
    <div className="flex min-h-screen flex-col">
      {/* Hero Section */}
      <section className="from-background to-muted/30 relative overflow-hidden bg-gradient-to-b py-20 md:py-32">
        <div className="container mx-auto px-4 md:px-6 lg:px-8">
          <div className="mx-auto max-w-4xl text-center">
            <div className="border-border bg-card text-muted-foreground mb-6 inline-flex items-center gap-2 rounded-full border px-4 py-1.5 text-sm">
              <Zap className="text-accent h-3.5 w-3.5" />
              <span>Real-time health monitoring</span>
            </div>

            <h1 className="mb-6 text-4xl font-bold tracking-tight text-balance md:text-6xl lg:text-7xl">
              Your Health, <span className="text-primary">Visualized</span>
            </h1>

            <p className="text-muted-foreground mx-auto mb-10 max-w-2xl text-lg leading-relaxed text-balance md:text-xl">
              Track your vital signs with precision. Monitor heart rate, body
              temperature, and more with our intuitive dashboard designed for
              clarity and insight.
            </p>

            <div className="flex flex-col items-center justify-center gap-4 sm:flex-row">
              {session?.user ? (
                <Button size="lg" asChild className="w-full sm:w-auto">
                  <Link href="/dashboard">
                    View Dashboard
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Link>
                </Button>
              ) : (
                <>
                  <Button size="lg" asChild className="w-full sm:w-auto">
                    <Link href="/signup">
                      Get Started Now
                      <ArrowRight className="ml-2 h-4 w-4" />
                    </Link>
                  </Button>
                  <Button
                    size="lg"
                    variant="outline"
                    asChild
                    className="w-full bg-transparent sm:w-auto"
                  >
                    <Link href="/login">Sign In</Link>
                  </Button>
                </>
              )}
            </div>
          </div>

          <div className="mx-auto mt-20 max-w-5xl">
            <Card className="relative overflow-hidden p-0 ">
              <div className="relative aspect-video h-full w-full p-0 md:aspect-[2/1]">
                {slides.map((slide, index) => (
                  <div
                    key={index}
                    className={`absolute inset-0 h-full w-full transition-opacity duration-500 ${
                      index === currentSlide ? "opacity-100" : "opacity-0"
                    }`}
                  >
                    <img
                      src={slide.image || "/placeholder.svg"}
                      alt={slide.alt}
                      className="h-full w-full object-cover"
                    />
                    <div className="absolute right-0 bottom-0 left-0 bg-gradient-to-t from-black/60 to-transparent p-6">
                      <p className="text-lg font-medium text-white">
                        {slide.caption}
                      </p>
                    </div>
                  </div>
                ))}

                {/* Navigation Buttons */}
                <button
                  onClick={prevSlide}
                  className="bg-background/80 hover:bg-background absolute top-1/2 left-4 -translate-y-1/2 rounded-full p-2 transition-colors"
                  aria-label="Previous slide"
                >
                  <ChevronLeft className="h-6 w-6" />
                </button>
                <button
                  onClick={nextSlide}
                  className="bg-background/80 hover:bg-background absolute top-1/2 right-4 -translate-y-1/2 rounded-full p-2 transition-colors"
                  aria-label="Next slide"
                >
                  <ChevronRight className="h-6 w-6" />
                </button>

                {/* Slide Indicators */}
                <div className="absolute bottom-4 left-1/2 flex -translate-x-1/2 gap-2">
                  {slides.map((_, index) => (
                    <button
                      key={index}
                      onClick={() => setCurrentSlide(index)}
                      className={`h-2 rounded-full transition-all ${
                        index === currentSlide
                          ? "w-8 bg-white"
                          : "w-2 bg-white/50"
                      }`}
                      aria-label={`Go to slide ${index + 1}`}
                    />
                  ))}
                </div>
              </div>
            </Card>
          </div>
        </div>
      </section>
      {/* Features Section */}
      <section id="features" className="bg-background py-20 md:py-32">
        <div className="container mx-auto px-4 md:px-6 lg:px-8">
          <div className="mb-16 text-center">
            <h2 className="mb-4 text-3xl font-bold tracking-tight text-balance md:text-5xl">
              Everything you need to stay healthy
            </h2>
            <p className="text-muted-foreground mx-auto max-w-2xl text-lg text-balance">
              Comprehensive health tracking with real-time insights and secure
              data storage
            </p>
          </div>

          <div className="mx-auto grid max-w-6xl grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
            <div className="flex flex-col items-start">
              <div className="bg-accent/10 mb-4 rounded-lg p-3">
                <Activity className="text-accent h-6 w-6" />
              </div>
              <h3 className="mb-2 text-xl font-semibold">
                Real-time Monitoring
              </h3>
              <p className="text-muted-foreground leading-relaxed">
                Track your vital signs in real-time with automatic updates and
                instant notifications
              </p>
            </div>

            <div className="flex flex-col items-start">
              <div className="bg-primary/10 mb-4 rounded-lg p-3">
                <TrendingUp className="text-primary h-6 w-6" />
              </div>
              <h3 className="mb-2 text-xl font-semibold">Trend Analysis</h3>
              <p className="text-muted-foreground leading-relaxed">
                Visualize your health data over time with interactive charts and
                comprehensive analytics
              </p>
            </div>

            <div className="flex flex-col items-start">
              <div className="bg-secondary/10 mb-4 rounded-lg p-3">
                <Shield className="text-secondary h-6 w-6" />
              </div>
              <h3 className="mb-2 text-xl font-semibold">Secure & Private</h3>
              <p className="text-muted-foreground leading-relaxed">
                Your health data is encrypted and stored securely with
                industry-standard protection
              </p>
            </div>
          </div>
        </div>
      </section>
      {/* CTA Section */}
      <section className="bg-muted/30 py-20 md:py-32">
        <div className="container mx-auto px-4 md:px-6 lg:px-8">
          <div className="mx-auto max-w-3xl text-center">
            <h2 className="mb-6 text-3xl font-bold tracking-tight text-balance md:text-5xl">
              Ready to take control of your health?
            </h2>
            <p className="text-muted-foreground mb-8 text-lg text-balance">
              Start tracking your vital signs today and gain insights into your
              wellbeing
            </p>
            {session?.user ? (
              <Button size="lg" asChild>
                <Link href="/dashboard">
                  Go to Dashboard
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
            ) : (
              <Button size="lg" asChild>
                <Link href="/signup">
                  Get Started Now
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
            )}
          </div>
        </div>
      </section>
      {/* Footer */}
      <footer className="border-border bg-background border-t py-12">
        <div className="container mx-auto px-4 md:px-6 lg:px-8">
          <div className="flex flex-col items-center justify-between gap-4 md:flex-row">
            <div className="flex items-center gap-2">
              <Activity className="text-primary h-5 w-5" />
              <span className="font-semibold">VitalTrack</span>
            </div>
            <p className="text-muted-foreground text-sm">
              © 2025 VitalTrack. All rights reserved.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
