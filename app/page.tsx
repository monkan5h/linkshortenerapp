"use client";

import { useAuth } from "@clerk/nextjs";
import { useRouter } from "next/navigation";
import { useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Link2,
  BarChart3,
  Shield,
  Zap,
  Share2,
  Clock,
  CheckCircle2,
} from "lucide-react";

export default function Home() {
  const { isSignedIn, isLoaded } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (isLoaded && isSignedIn) {
      router.push("/dashboard");
    }
  }, [isLoaded, isSignedIn, router]);

  if (!isLoaded) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-background">
        <div className="space-y-4 text-center">
          <div className="h-8 w-32 bg-muted rounded animate-pulse mx-auto"></div>
          <p className="text-muted-foreground">Loading...</p>
        </div>
      </div>
    );
  }

  const features = [
    {
      icon: Link2,
      title: "Smart URL Shortening",
      description:
        "Convert long, complex URLs into short, shareable links in seconds",
    },
    {
      icon: BarChart3,
      title: "Detailed Analytics",
      description:
        "Track clicks, views, and engagement metrics for every link you create",
    },
    {
      icon: Shield,
      title: "Secure & Reliable",
      description:
        "Your links are protected with enterprise-grade security and reliability",
    },
    {
      icon: Zap,
      title: "Lightning Fast",
      description:
        "Instant link generation with optimized redirects for maximum speed",
    },
    {
      icon: Share2,
      title: "Easy Sharing",
      description:
        "Share your shortened links across social media and messaging platforms",
    },
    {
      icon: Clock,
      title: "Real-time Updates",
      description:
        "Monitor your link performance with live, real-time statistics",
    },
  ];

  const benefits = [
    "Save time with instant link shortening",
    "Track engagement and click-through rates",
    "Custom branding options for professional links",
    "Free tier with unlimited link creation",
    "API access for developers",
    "Export analytics reports",
  ];

  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <section className="relative py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          <div className="text-center space-y-8">
            {/* Headline */}
            <div className="space-y-4">
              <h1 className="text-5xl sm:text-6xl font-bold tracking-tight">
                Shorten URLs,{" "}
                <span className="text-primary">Amplify Reach</span>
              </h1>
              <p className="text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed">
                Transform long URLs into intelligent, trackable short links.
                Monitor performance, share with confidence, and grow your
                audience.
              </p>
            </div>

            {/* CTA Buttons */}
            {!isSignedIn && (
              <div className="flex flex-col sm:flex-row gap-4 justify-center pt-4">
                <Button size="lg" className="min-w-40 text-base h-12" asChild>
                  <a href="#signup">Get Started Free</a>
                </Button>
              </div>
            )}

            {/* Stats Row */}
            <div className="grid grid-cols-3 gap-8 pt-8 border-t border-border">
              <div className="space-y-2">
                <div className="text-3xl font-bold text-primary">10K+</div>
                <p className="text-sm text-muted-foreground">Active Users</p>
              </div>
              <div className="space-y-2">
                <div className="text-3xl font-bold text-primary">1M+</div>
                <p className="text-sm text-muted-foreground">Links Created</p>
              </div>
              <div className="space-y-2">
                <div className="text-3xl font-bold text-primary">100%</div>
                <p className="text-sm text-muted-foreground">Uptime</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section
        id="features"
        className="py-20 px-4 sm:px-6 lg:px-8 bg-secondary/50"
      >
        <div className="max-w-6xl mx-auto">
          <div className="text-center space-y-4 mb-16">
            <h2 className="text-4xl font-bold tracking-tight">
              Powerful Features
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Everything you need to manage and track your shortened links
            </p>
          </div>

          {/* Feature Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {features.map((feature, index) => {
              const Icon = feature.icon;
              return (
                <Card
                  key={index}
                  className="border border-border hover:border-primary/50 transition-colors"
                >
                  <CardHeader>
                    <div className="flex items-center gap-3 mb-2">
                      <div className="p-2 bg-primary/10 rounded-lg">
                        <Icon className="w-6 h-6 text-primary" />
                      </div>
                    </div>
                    <CardTitle className="text-xl">{feature.title}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-muted-foreground">
                      {feature.description}
                    </p>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            {/* Left Column */}
            <div className="space-y-4">
              <h2 className="text-3xl font-bold tracking-tight mb-6">
                Why Choose LinkShortener?
              </h2>
              <div className="space-y-4">
                {benefits.map((benefit, index) => (
                  <div key={index} className="flex items-start gap-3">
                    <CheckCircle2 className="w-5 h-5 text-primary mt-0.5 flex-shrink-0" />
                    <span className="text-foreground">{benefit}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Right Column */}
            <div className="bg-secondary/50 rounded-lg p-8 border border-border flex flex-col justify-center">
              <div className="space-y-4">
                <h3 className="text-2xl font-bold">Quick Start</h3>
                <ol className="space-y-3 text-muted-foreground">
                  <li className="flex gap-3">
                    <span className="font-semibold text-primary">1.</span>
                    <span>Sign up for a free account in seconds</span>
                  </li>
                  <li className="flex gap-3">
                    <span className="font-semibold text-primary">2.</span>
                    <span>Paste your long URL into the shortener</span>
                  </li>
                  <li className="flex gap-3">
                    <span className="font-semibold text-primary">3.</span>
                    <span>Get your short link instantly</span>
                  </li>
                  <li className="flex gap-3">
                    <span className="font-semibold text-primary">4.</span>
                    <span>Track clicks and analytics in real-time</span>
                  </li>
                </ol>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section
        id="signup"
        className="py-20 px-4 sm:px-6 lg:px-8 bg-secondary/50"
      >
        <div className="max-w-2xl mx-auto text-center space-y-8">
          <div className="space-y-4">
            <h2 className="text-4xl font-bold tracking-tight">
              Ready to Shorten Your Links?
            </h2>
            <p className="text-lg text-muted-foreground">
              Join thousands of users who are already shortening and tracking
              their URLs. Start free today, no credit card required.
            </p>
          </div>

          {isSignedIn ? (
            <Button size="lg" className="h-12 text-base min-w-48" asChild>
              <a href="/dashboard">Go to Dashboard</a>
            </Button>
          ) : (
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" className="h-12 text-base sm:min-w-40" asChild>
                <a href="#signup">Sign Up Now</a>
              </Button>
            </div>
          )}
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border py-8 px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto text-center text-sm text-muted-foreground">
          <p>&copy; 2025 LinkShortener. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}
