"use client";

import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Sparkles,
  Zap,
  Star,
  TrendingUp,
  Home,
  Settings,
  User,
  BarChart3,
  Menu,
  Bell,
  Search,
  Mail,
  Phone,
  MapPin,
  Github,
  Twitter,
  Linkedin,
} from "lucide-react";

interface PreviewAreaProps {
  colors: {
    primary: string;
    secondary: string;
    background: string;
    foreground: string;
    muted: string;
    mutedForeground: string;
    accent: string;
    card: string;
    popover: string;
    popoverForeground: string;
    border: string;
    input: string;
    ring: string;
    chart1: string;
    chart2: string;
    chart3: string;
    chart4: string;
    chart5: string;
  };
  fonts: {
    heading: string;
    body: string;
  };
}

export function PreviewArea({ colors, fonts }: PreviewAreaProps) {
  return (
    <main
      className="flex-1 overflow-y-auto"
      style={{
        backgroundColor: colors.background,
        color: colors.foreground,
      }}
    >
      {/* Navbar */}
      <nav
        className="sticky top-0 z-50 border-b backdrop-blur-sm"
        style={{
          backgroundColor: colors.card + "f0",
          borderColor: colors.border,
        }}
      >
        <div className="max-w-7xl mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-8">
              <div className="flex items-center gap-2">
                <div
                  className="w-8 h-8 rounded-lg flex items-center justify-center"
                  style={{ backgroundColor: colors.primary }}
                >
                  <Sparkles
                    className="w-5 h-5"
                    style={{ color: colors.background }}
                  />
                </div>
                <span
                  className={`text-lg font-bold ${fonts.heading}`}
                  style={{ color: colors.foreground }}
                >
                  ColorLab
                </span>
              </div>

              <div className="hidden md:flex items-center gap-6">
                <a
                  href="#"
                  className={`text-sm font-medium ${fonts.body} hover:opacity-80 transition-opacity`}
                  style={{ color: colors.primary }}
                >
                  Home
                </a>
                <a
                  href="#"
                  className={`text-sm ${fonts.body} hover:opacity-80 transition-opacity`}
                  style={{ color: colors.mutedForeground }}
                >
                  Features
                </a>
                <a
                  href="#"
                  className={`text-sm ${fonts.body} hover:opacity-80 transition-opacity`}
                  style={{ color: colors.mutedForeground }}
                >
                  Pricing
                </a>
                <a
                  href="#"
                  className={`text-sm ${fonts.body} hover:opacity-80 transition-opacity`}
                  style={{ color: colors.mutedForeground }}
                >
                  About
                </a>
              </div>
            </div>

            <div className="flex items-center gap-4">
              <button
                className="p-2 rounded-lg hover:bg-muted/50 transition-colors"
                style={{ color: colors.mutedForeground }}
              >
                <Search className="w-5 h-5" />
              </button>
              <button
                className="p-2 rounded-lg hover:bg-muted/50 transition-colors relative"
                style={{ color: colors.mutedForeground }}
              >
                <Bell className="w-5 h-5" />
                <span
                  className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full"
                  style={{ backgroundColor: colors.accent }}
                />
              </button>
              <Button
                className={`hidden md:inline-flex ${fonts.body}`}
                style={{
                  backgroundColor: colors.primary,
                  color: colors.background,
                }}
              >
                Sign In
              </Button>
              <button
                className="md:hidden p-2"
                style={{ color: colors.foreground }}
              >
                <Menu className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>
      </nav>

      <div className="max-w-6xl mx-auto p-8 space-y-12">
        {/* Hero Section */}
        <section className="space-y-6 py-12">
          <div
            className="inline-flex items-center gap-2 px-3 py-1 rounded-full border"
            style={{
              borderColor: colors.primary + "40",
              backgroundColor: colors.primary + "10",
            }}
          >
            <Sparkles className="w-4 h-4" style={{ color: colors.primary }} />
            <span
              className={`text-sm ${fonts.body}`}
              style={{ color: colors.primary }}
            >
              New Feature Available
            </span>
          </div>

          <h1
            className={`text-6xl font-bold leading-tight text-balance ${fonts.heading}`}
            style={{ color: colors.foreground }}
          >
            Test Your Color Palette in Real-Time
          </h1>

          <p
            className={`text-xl leading-relaxed max-w-2xl ${fonts.body}`}
            style={{ color: colors.foreground + "cc" }}
          >
            Experiment with different color combinations and see how they look
            on actual UI components. Perfect for designers and developers.
          </p>

          <div className="flex gap-4 pt-4">
            <Button
              size="lg"
              className={`${fonts.body}`}
              style={{
                backgroundColor: colors.primary,
                color: colors.background,
              }}
            >
              Get Started
            </Button>
            <Button
              size="lg"
              variant="outline"
              className={`${fonts.body}`}
              style={{
                borderColor: colors.foreground + "40",
                color: colors.foreground,
                backgroundColor: colors.background,
              }}
            >
              Learn More
            </Button>
          </div>
        </section>

        {/* Feature Cards */}
        <section className="grid md:grid-cols-3 gap-6">
          <Card
            style={{
              backgroundColor: colors.card,
              borderColor: colors.foreground + "20",
            }}
          >
            <CardHeader>
              <div
                className="w-12 h-12 rounded-lg flex items-center justify-center mb-4"
                style={{ backgroundColor: colors.primary + "20" }}
              >
                <Zap className="w-6 h-6" style={{ color: colors.primary }} />
              </div>
              <CardTitle
                className={fonts.heading}
                style={{ color: colors.foreground }}
              >
                Lightning Fast
              </CardTitle>
              <CardDescription
                className={fonts.body}
                style={{ color: colors.foreground + "99" }}
              >
                See changes instantly as you adjust colors and fonts
              </CardDescription>
            </CardHeader>
          </Card>

          <Card
            style={{
              backgroundColor: colors.card,
              borderColor: colors.foreground + "20",
            }}
          >
            <CardHeader>
              <div
                className="w-12 h-12 rounded-lg flex items-center justify-center mb-4"
                style={{ backgroundColor: colors.accent + "20" }}
              >
                <Star className="w-6 h-6" style={{ color: colors.accent }} />
              </div>
              <CardTitle
                className={fonts.heading}
                style={{ color: colors.foreground }}
              >
                Beautiful Designs
              </CardTitle>
              <CardDescription
                className={fonts.body}
                style={{ color: colors.foreground + "99" }}
              >
                Create stunning color palettes that work perfectly
              </CardDescription>
            </CardHeader>
          </Card>

          <Card
            style={{
              backgroundColor: colors.card,
              borderColor: colors.foreground + "20",
            }}
          >
            <CardHeader>
              <div
                className="w-12 h-12 rounded-lg flex items-center justify-center mb-4"
                style={{ backgroundColor: colors.primary + "20" }}
              >
                <TrendingUp
                  className="w-6 h-6"
                  style={{ color: colors.primary }}
                />
              </div>
              <CardTitle
                className={fonts.heading}
                style={{ color: colors.foreground }}
              >
                Easy to Use
              </CardTitle>
              <CardDescription
                className={fonts.body}
                style={{ color: colors.foreground + "99" }}
              >
                Simple controls make testing colors effortless
              </CardDescription>
            </CardHeader>
          </Card>
        </section>

        {/* Sidebar & Navigation Preview */}
        <section className="space-y-6">
          <h2
            className={`text-3xl font-bold ${fonts.heading}`}
            style={{ color: colors.foreground }}
          >
            Sidebar & Navigation
          </h2>

          <div className="flex flex-col md:flex-row gap-6">
            <div
              className="w-full md:w-64 rounded-lg border p-4 space-y-2"
              style={{
                backgroundColor: colors.card,
                borderColor: colors.border,
              }}
            >
              <div
                className="flex items-center gap-3 p-2 rounded-md"
                style={{ backgroundColor: colors.muted }}
              >
                <Home className="w-5 h-5" style={{ color: colors.primary }} />
                <span
                  className={`text-sm font-medium ${fonts.body}`}
                  style={{ color: colors.foreground }}
                >
                  Home
                </span>
              </div>

              <div className="flex items-center gap-3 p-2 rounded-md hover:bg-muted/50 transition-colors">
                <BarChart3
                  className="w-5 h-5"
                  style={{ color: colors.mutedForeground }}
                />
                <span
                  className={`text-sm ${fonts.body}`}
                  style={{ color: colors.mutedForeground }}
                >
                  Analytics
                </span>
              </div>

              <div className="flex items-center gap-3 p-2 rounded-md hover:bg-muted/50 transition-colors">
                <User
                  className="w-5 h-5"
                  style={{ color: colors.mutedForeground }}
                />
                <span
                  className={`text-sm ${fonts.body}`}
                  style={{ color: colors.mutedForeground }}
                >
                  Profile
                </span>
              </div>

              <div className="flex items-center gap-3 p-2 rounded-md hover:bg-muted/50 transition-colors">
                <Settings
                  className="w-5 h-5"
                  style={{ color: colors.mutedForeground }}
                />
                <span
                  className={`text-sm ${fonts.body}`}
                  style={{ color: colors.mutedForeground }}
                >
                  Settings
                </span>
              </div>
            </div>

            <Card
              style={{
                backgroundColor: colors.card,
                borderColor: colors.border,
              }}
              className="flex-1"
            >
              <CardHeader>
                <CardTitle
                  className={fonts.heading}
                  style={{ color: colors.foreground }}
                >
                  Popover Example
                </CardTitle>
                <CardDescription
                  className={fonts.body}
                  style={{ color: colors.mutedForeground }}
                >
                  This shows how popover colors look
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div
                  className="p-4 rounded-lg border space-y-3"
                  style={{
                    backgroundColor: colors.popover,
                    borderColor: colors.border,
                  }}
                >
                  <h4
                    className={`font-semibold ${fonts.heading}`}
                    style={{ color: colors.popoverForeground }}
                  >
                    Popover Content
                  </h4>
                  <p
                    className={`text-sm ${fonts.body}`}
                    style={{ color: colors.popoverForeground + "cc" }}
                  >
                    This is how text appears inside a popover with your selected
                    colors.
                  </p>
                  <Button
                    size="sm"
                    className={fonts.body}
                    style={{
                      backgroundColor: colors.primary,
                      color: colors.background,
                    }}
                  >
                    Action
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        </section>

        {/* Form Inputs */}
        <section className="space-y-6">
          <h2
            className={`text-3xl font-bold ${fonts.heading}`}
            style={{ color: colors.foreground }}
          >
            Form Inputs
          </h2>

          <Card
            style={{ backgroundColor: colors.card, borderColor: colors.border }}
          >
            <CardHeader>
              <CardTitle
                className={fonts.heading}
                style={{ color: colors.foreground }}
              >
                Contact Form
              </CardTitle>
              <CardDescription
                className={fonts.body}
                style={{ color: colors.mutedForeground }}
              >
                See how inputs and borders look with your colors
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label
                  className={fonts.body}
                  style={{ color: colors.foreground }}
                >
                  Email
                </Label>
                <Input
                  type="email"
                  placeholder="Enter your email"
                  className={fonts.body}
                  style={{
                    backgroundColor: colors.input,
                    borderColor: colors.border,
                    color: colors.foreground,
                  }}
                />
              </div>

              <div className="space-y-2">
                <Label
                  className={fonts.body}
                  style={{ color: colors.foreground }}
                >
                  Message
                </Label>
                <textarea
                  placeholder="Your message here..."
                  rows={4}
                  className={`w-full px-3 py-2 rounded-md border resize-none ${fonts.body}`}
                  style={{
                    backgroundColor: colors.input,
                    borderColor: colors.border,
                    color: colors.foreground,
                  }}
                />
              </div>

              <div className="flex gap-3">
                <Button
                  className={fonts.body}
                  style={{
                    backgroundColor: colors.primary,
                    color: colors.background,
                  }}
                >
                  Submit
                </Button>
                <Button
                  className={fonts.body}
                  style={{
                    backgroundColor: colors.secondary,
                    color: colors.background,
                  }}
                >
                  Secondary Action
                </Button>
              </div>
            </CardContent>
          </Card>
        </section>

        {/* Chart Colors */}
        <section className="space-y-6">
          <h2
            className={`text-3xl font-bold ${fonts.heading}`}
            style={{ color: colors.foreground }}
          >
            Chart Colors
          </h2>

          <Card
            style={{ backgroundColor: colors.card, borderColor: colors.border }}
          >
            <CardHeader>
              <CardTitle
                className={fonts.heading}
                style={{ color: colors.foreground }}
              >
                Data Visualization
              </CardTitle>
              <CardDescription
                className={fonts.body}
                style={{ color: colors.mutedForeground }}
              >
                Preview your chart color palette
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {[
                  { name: "Chart Color 1", color: colors.chart1 },
                  { name: "Chart Color 2", color: colors.chart2 },
                  { name: "Chart Color 3", color: colors.chart3 },
                  { name: "Chart Color 4", color: colors.chart4 },
                  { name: "Chart Color 5", color: colors.chart5 },
                ].map((item) => (
                  <div key={item.name} className="flex items-center gap-3">
                    <div
                      className="w-12 h-12 rounded"
                      style={{ backgroundColor: item.color }}
                    />
                    <div className="flex-1">
                      <p
                        className={`text-sm font-medium ${fonts.body}`}
                        style={{ color: colors.foreground }}
                      >
                        {item.name}
                      </p>
                      <p
                        className={`text-xs font-mono ${fonts.body}`}
                        style={{ color: colors.mutedForeground }}
                      >
                        {item.color}
                      </p>
                    </div>
                  </div>
                ))}

                <div className="pt-4">
                  <div className="flex gap-2 items-end h-32">
                    <div
                      className="flex-1 rounded-t"
                      style={{ backgroundColor: colors.chart1, height: "60%" }}
                    />
                    <div
                      className="flex-1 rounded-t"
                      style={{ backgroundColor: colors.chart2, height: "80%" }}
                    />
                    <div
                      className="flex-1 rounded-t"
                      style={{ backgroundColor: colors.chart3, height: "45%" }}
                    />
                    <div
                      className="flex-1 rounded-t"
                      style={{ backgroundColor: colors.chart4, height: "90%" }}
                    />
                    <div
                      className="flex-1 rounded-t"
                      style={{ backgroundColor: colors.chart5, height: "70%" }}
                    />
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </section>

        {/* Button Showcase */}
        <section className="space-y-6">
          <h2
            className={`text-3xl font-bold ${fonts.heading}`}
            style={{ color: colors.foreground }}
          >
            Button Styles
          </h2>

          <div className="flex flex-wrap gap-4">
            <Button
              className={fonts.body}
              style={{
                backgroundColor: colors.primary,
                color: colors.background,
              }}
            >
              Primary Button
            </Button>

            <Button
              variant="outline"
              className={fonts.body}
              style={{
                borderColor: colors.primary,
                color: colors.primary,
                backgroundColor: colors.background,
              }}
            >
              Outline Button
            </Button>

            <Button
              className={fonts.body}
              style={{
                backgroundColor: colors.accent,
                color: colors.background,
              }}
            >
              Accent Button
            </Button>

            <Button
              variant="ghost"
              className={fonts.body}
              style={{
                color: colors.foreground,
              }}
            >
              Ghost Button
            </Button>
          </div>
        </section>

        {/* Content Section */}
        <section className="space-y-6">
          <div className="flex items-center gap-3">
            <h2
              className={`text-3xl font-bold ${fonts.heading}`}
              style={{ color: colors.foreground }}
            >
              Popular Features
            </h2>
            <Badge
              style={{
                backgroundColor: colors.accent,
                color: colors.background,
              }}
            >
              Trending
            </Badge>
          </div>

          <Card
            style={{
              backgroundColor: colors.card,
              borderColor: colors.foreground + "20",
            }}
          >
            <CardHeader>
              <CardTitle
                className={fonts.heading}
                style={{ color: colors.foreground }}
              >
                Real-time Preview
              </CardTitle>
              <CardDescription
                className={fonts.body}
                style={{ color: colors.foreground + "99" }}
              >
                Watch your design come to life as you make changes
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <p
                className={`leading-relaxed ${fonts.body}`}
                style={{ color: colors.foreground + "dd" }}
              >
                Our color palette tester gives you instant feedback on your
                design choices. Adjust primary colors, backgrounds, text colors,
                and accents to find the perfect combination for your project.
              </p>

              <div className="flex gap-2 flex-wrap">
                <Badge
                  variant="secondary"
                  className={fonts.body}
                  style={{
                    backgroundColor: colors.primary + "20",
                    color: colors.primary,
                  }}
                >
                  Design
                </Badge>
                <Badge
                  variant="secondary"
                  className={fonts.body}
                  style={{
                    backgroundColor: colors.accent + "20",
                    color: colors.accent,
                  }}
                >
                  Colors
                </Badge>
                <Badge
                  variant="secondary"
                  className={fonts.body}
                  style={{
                    backgroundColor: colors.primary + "20",
                    color: colors.primary,
                  }}
                >
                  Typography
                </Badge>
              </div>

              <Button
                className={fonts.body}
                style={{
                  backgroundColor: colors.primary,
                  color: colors.background,
                }}
              >
                Try It Now
              </Button>
            </CardContent>
          </Card>
        </section>
      </div>

      {/* Stats Section */}
      <section
        className="py-16 border-y"
        style={{
          backgroundColor: colors.muted,
          borderColor: colors.border,
        }}
      >
        <div className="max-w-6xl mx-auto px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {[
              { value: "10k+", label: "Active Users", color: colors.primary },
              {
                value: "50k+",
                label: "Palettes Created",
                color: colors.accent,
              },
              { value: "99.9%", label: "Uptime", color: colors.primary },
              { value: "24/7", label: "Support", color: colors.accent },
            ].map((stat) => (
              <div key={stat.label} className="text-center space-y-2">
                <div
                  className={`text-4xl font-bold ${fonts.heading}`}
                  style={{ color: stat.color }}
                >
                  {stat.value}
                </div>
                <div
                  className={`text-sm ${fonts.body}`}
                  style={{ color: colors.mutedForeground }}
                >
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-16" style={{ backgroundColor: colors.background }}>
        <div className="max-w-6xl mx-auto px-8 space-y-8">
          <div className="text-center space-y-4">
            <h2
              className={`text-4xl font-bold ${fonts.heading}`}
              style={{ color: colors.foreground }}
            >
              What People Say
            </h2>
            <p
              className={`text-lg ${fonts.body}`}
              style={{ color: colors.mutedForeground }}
            >
              Loved by designers and developers worldwide
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {[
              {
                text: "This tool saved me hours of work. The real-time preview is incredibly helpful!",
                name: "Sarah Chen",
                role: "UI Designer",
                color: colors.primary,
              },
              {
                text: "Perfect for testing accessibility. The auto-contrast feature is a game changer.",
                name: "Mike Johnson",
                role: "Frontend Dev",
                color: colors.secondary,
              },
              {
                text: "Best color palette tool I've used. Clean interface and powerful features.",
                name: "Emma Davis",
                role: "Product Designer",
                color: colors.accent,
              },
            ].map((testimonial) => (
              <Card
                key={testimonial.name}
                style={{
                  backgroundColor: colors.card,
                  borderColor: colors.border,
                }}
              >
                <CardContent className="pt-6 space-y-4">
                  <div className="flex gap-1">
                    {[1, 2, 3, 4, 5].map((i) => (
                      <Star
                        key={i}
                        className="w-4 h-4 fill-current"
                        style={{ color: colors.accent }}
                      />
                    ))}
                  </div>
                  <p
                    className={`${fonts.body}`}
                    style={{ color: colors.foreground }}
                  >
                    {testimonial.text}
                  </p>
                  <div className="flex items-center gap-3 pt-2">
                    <div
                      className="w-10 h-10 rounded-full"
                      style={{ backgroundColor: testimonial.color }}
                    />
                    <div>
                      <p
                        className={`text-sm font-medium ${fonts.body}`}
                        style={{ color: colors.foreground }}
                      >
                        {testimonial.name}
                      </p>
                      <p
                        className={`text-xs ${fonts.body}`}
                        style={{ color: colors.mutedForeground }}
                      >
                        {testimonial.role}
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20" style={{ backgroundColor: colors.primary }}>
        <div className="max-w-4xl mx-auto px-8 text-center space-y-6">
          <h2
            className={`text-4xl md:text-5xl font-bold ${fonts.heading}`}
            style={{ color: colors.background }}
          >
            Ready to Create Amazing Palettes?
          </h2>
          <p
            className={`text-lg ${fonts.body}`}
            style={{ color: colors.background, opacity: 0.9 }}
          >
            Start experimenting with colors today. No credit card required.
          </p>
          <div className="flex gap-4 justify-center pt-4">
            <Button
              size="lg"
              className={fonts.body}
              style={{
                backgroundColor: colors.background,
                color: colors.primary,
              }}
            >
              Get Started Free
            </Button>
            <Button
              size="lg"
              variant="outline"
              className={fonts.body}
              style={{
                borderColor: colors.background,
                color: colors.background,
                backgroundColor: "transparent",
              }}
            >
              View Documentation
            </Button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer
        className="border-t"
        style={{ backgroundColor: colors.card, borderColor: colors.border }}
      >
        <div className="max-w-6xl mx-auto px-8 py-12">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
            <div className="space-y-4">
              <div className="flex items-center gap-2">
                <div
                  className="w-8 h-8 rounded-lg flex items-center justify-center"
                  style={{ backgroundColor: colors.primary }}
                >
                  <Sparkles
                    className="w-5 h-5"
                    style={{ color: colors.background }}
                  />
                </div>
                <span
                  className={`text-lg font-bold ${fonts.heading}`}
                  style={{ color: colors.foreground }}
                >
                  ColorLab
                </span>
              </div>
              <p
                className={`text-sm ${fonts.body}`}
                style={{ color: colors.mutedForeground }}
              >
                The ultimate tool for testing and creating beautiful color
                palettes.
              </p>
              <div className="flex gap-3">
                <a
                  href="#"
                  className="p-2 rounded-lg hover:bg-muted/50 transition-colors"
                  style={{ color: colors.mutedForeground }}
                >
                  <Github className="w-5 h-5" />
                </a>
                <a
                  href="#"
                  className="p-2 rounded-lg hover:bg-muted/50 transition-colors"
                  style={{ color: colors.mutedForeground }}
                >
                  <Twitter className="w-5 h-5" />
                </a>
                <a
                  href="#"
                  className="p-2 rounded-lg hover:bg-muted/50 transition-colors"
                  style={{ color: colors.mutedForeground }}
                >
                  <Linkedin className="w-5 h-5" />
                </a>
              </div>
            </div>

            <div className="space-y-4">
              <h3
                className={`text-sm font-semibold ${fonts.heading}`}
                style={{ color: colors.foreground }}
              >
                Product
              </h3>
              <ul className="space-y-2">
                {["Features", "Pricing", "Documentation", "API"].map((item) => (
                  <li key={item}>
                    <a
                      href="#"
                      className={`text-sm ${fonts.body} hover:opacity-80 transition-opacity`}
                      style={{ color: colors.mutedForeground }}
                    >
                      {item}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div className="space-y-4">
              <h3
                className={`text-sm font-semibold ${fonts.heading}`}
                style={{ color: colors.foreground }}
              >
                Company
              </h3>
              <ul className="space-y-2">
                {["About", "Blog", "Careers", "Press"].map((item) => (
                  <li key={item}>
                    <a
                      href="#"
                      className={`text-sm ${fonts.body} hover:opacity-80 transition-opacity`}
                      style={{ color: colors.mutedForeground }}
                    >
                      {item}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div className="space-y-4">
              <h3
                className={`text-sm font-semibold ${fonts.heading}`}
                style={{ color: colors.foreground }}
              >
                Contact
              </h3>
              <ul className="space-y-3">
                <li className="flex items-center gap-2">
                  <Mail
                    className="w-4 h-4"
                    style={{ color: colors.mutedForeground }}
                  />
                  <span
                    className={`text-sm ${fonts.body}`}
                    style={{ color: colors.mutedForeground }}
                  >
                    hello@colorlab.com
                  </span>
                </li>
                <li className="flex items-center gap-2">
                  <Phone
                    className="w-4 h-4"
                    style={{ color: colors.mutedForeground }}
                  />
                  <span
                    className={`text-sm ${fonts.body}`}
                    style={{ color: colors.mutedForeground }}
                  >
                    +1 (555) 123-4567
                  </span>
                </li>
                <li className="flex items-center gap-2">
                  <MapPin
                    className="w-4 h-4"
                    style={{ color: colors.mutedForeground }}
                  />
                  <span
                    className={`text-sm ${fonts.body}`}
                    style={{ color: colors.mutedForeground }}
                  >
                    San Francisco, CA
                  </span>
                </li>
              </ul>
            </div>
          </div>

          <div className="pt-8 border-t" style={{ borderColor: colors.border }}>
            <div className="flex flex-col md:flex-row justify-between items-center gap-4">
              <p
                className={`text-sm ${fonts.body}`}
                style={{ color: colors.mutedForeground }}
              >
                © 2025 ColorLab. All rights reserved.
              </p>
              <div className="flex gap-6">
                {["Privacy Policy", "Terms of Service", "Cookie Policy"].map(
                  (item) => (
                    <a
                      key={item}
                      href="#"
                      className={`text-sm ${fonts.body} hover:opacity-80 transition-opacity`}
                      style={{ color: colors.mutedForeground }}
                    >
                      {item}
                    </a>
                  )
                )}
              </div>
            </div>
          </div>
        </div>
      </footer>
    </main>
  );
}
