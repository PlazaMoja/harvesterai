import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar";
import Link from "next/link";
import { Tractor, ArrowRight, TrendingUp, BarChart } from "lucide-react";
import Image from "next/image";

export default function LandingPage() {
  const thandiMokoena = {
    name: 'Thandi Mokoena',
    role: 'Smallholder Farmer',
    location: 'Mpumalanga',
    description: "Farms 5 hectares of maize and vegetables. Struggles with unpredictable rainfall patterns and doesn't know which crops will perform best each season. Wants to feed her family and generate surplus income, but lacks reliable information sources.",
    avatar: 'https://picsum.photos/seed/farmer1/200/200',
    avatarHint: 'farmer portrait'
  };

  const jacquesPretorius = {
    name: 'Jacques Pretorius',
    role: 'Commercial Winemaker',
    location: 'Stellenbosch',
    description: 'Manages 50 hectares of vineyards. Climate change has disrupted traditional grape growing patterns. Needs data to determine which varieties will thrive as temperatures rise and rainfall patterns shift. Business depends on getting this right.',
    avatar: 'https://picsum.photos/seed/winemaker/200/200',
    avatarHint: 'winemaker portrait'
  };

  return (
    <div className="flex flex-col min-h-screen bg-background">
      <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="container flex h-14 items-center">
          <div className="mr-4 flex items-center">
            <Tractor className="h-6 w-6 mr-2 text-primary" />
            <span className="font-bold font-headline text-lg">HarvesterAI</span>
          </div>
          <div className="flex flex-1 items-center justify-end space-x-2">
            <Button asChild>
              <Link href="/dashboard">
                Go to App <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
          </div>
        </div>
      </header>

      <main className="flex-1">
        {/* Hero Section */}
        <section className="container grid lg:grid-cols-2 items-center pt-16 pb-24 md:pt-24 md:pb-32">
          <div className="flex flex-col items-start gap-4">
            <p className="text-primary font-medium">Developed by Automated Intelligence for the AgriTech Hackathon.</p>
            <h1 className="font-headline text-4xl font-bold tracking-tight md:text-5xl lg:text-6xl">
              Intelligent farming for a food-secure South Africa.
            </h1>
            <p className="max-w-prose text-lg text-muted-foreground">
              HarvesterAI provides data-driven insights to help farmers across South Africa make smarter crop choices, increasing yields and securing livelihoods.
            </p>
            <Button size="lg" asChild className="mt-4">
              <Link href="/dashboard">
                Access Dashboard
              </Link>
            </Button>
          </div>
          <div className="hidden lg:block relative">
             <Image 
                src="https://picsum.photos/seed/hero-farm/1200/900" 
                alt="Lush green farm field" 
                width={1200}
                height={900}
                className="rounded-xl shadow-lg"
                data-ai-hint="farm landscape"
              />
          </div>
        </section>
        
        {/* Problem Section */}
        <section className="bg-secondary py-20">
          <div className="container text-center">
            <h2 className="font-headline text-3xl font-bold md:text-4xl">The Problem: Farming Without Data</h2>
            <div className="max-w-3xl mx-auto">
              <p className="mt-4 text-lg text-muted-foreground">
                Across South Africa's diverse agricultural landscape, farmers—from smallholders in Mpumalanga to commercial vineyards in Stellenbosch—face a critical challenge: what should I plant? Without access to localized, data-driven insights, crop selection becomes a gamble that directly impacts food security and livelihoods.
              </p>
              <p className="mt-4 text-lg text-muted-foreground">
                The consequences ripple through the entire agricultural ecosystem. Poor crop choices lead to reduced yields, wasted water and fertilizer resources, financial losses that compound season after season, and market oversupply that depresses prices. In a nation where climate variability is increasing, these decisions carry even greater risk.
              </p>
            </div>
            <div className="mt-8 italic text-xl font-medium text-foreground/80 border-l-4 border-primary pl-4 inline-block">
              "Farming is a gamble when you don't have data."
            </div>
          </div>
        </section>

        {/* Farmers Section */}
        <section className="container py-20 md:py-24">
          <h2 className="font-headline text-3xl font-bold text-center md:text-4xl">Meet Our Farmers</h2>
          <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto mt-12">
            {[thandiMokoena, jacquesPretorius].map((farmer) => (
              <Card key={farmer.name} className="flex flex-col">
                <CardHeader className="flex-row items-center gap-4">
                   <Avatar className="h-16 w-16">
                      <AvatarImage src={farmer.avatar} alt={farmer.name} data-ai-hint={farmer.avatarHint} />
                      <AvatarFallback>{farmer.name.charAt(0)}</AvatarFallback>
                  </Avatar>
                  <div>
                    <CardTitle className="font-headline text-xl">{farmer.name}</CardTitle>
                    <CardDescription>{farmer.role} - {farmer.location}</CardDescription>
                  </div>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground">{farmer.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>

        {/* Future Section */}
        <section className="bg-secondary py-20">
            <div className="container">
                <h2 className="font-headline text-3xl font-bold text-center md:text-4xl">From Guesswork to Intelligence</h2>
                <p className="mt-4 text-lg text-muted-foreground max-w-3xl mx-auto text-center">
                    HarvesterAI transforms the journey for farmers like Jacques. Instead of relying on tradition, he can now leverage climate projections and soil data to make informed decisions for his vineyard.
                </p>
                <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto mt-12">
                    <Card>
                        <CardHeader>
                            <CardTitle className="flex items-center gap-2">
                                <BarChart className="text-destructive"/>
                                Current Reality
                            </CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-2 text-sm text-muted-foreground">
                            <p>Reliance on historical anecdotes.</p>
                            <p>High risk of planting unsuitable varieties.</p>
                            <p>Potential for major financial loss.</p>
                            <p>Reactive approach to climate change.</p>
                        </CardContent>
                    </Card>
                    <Card className="border-primary bg-primary/5">
                        <CardHeader>
                             <CardTitle className="flex items-center gap-2">
                                <TrendingUp className="text-primary"/>
                                HarvesterAI Future
                            </CardTitle>
                        </CardHeader>
                         <CardContent className="space-y-2 text-sm text-muted-foreground">
                            <p>Data-driven crop recommendations.</p>
                            <p>Optimized variety selection for future climates.</p>
                            <p>Increased profitability and sustainability.</p>
                            <p>Proactive adaptation to environmental shifts.</p>
                        </CardContent>
                    </Card>
                </div>
            </div>
        </section>

      </main>
      
      <footer className="border-t">
        <div className="container flex items-center justify-between py-4">
            <p className="text-sm text-muted-foreground">© 2024 HarvesterAI. All rights reserved.</p>
            <p className="text-sm text-muted-foreground">An AgriTech Hackathon Project</p>
        </div>
      </footer>
    </div>
  );
}
