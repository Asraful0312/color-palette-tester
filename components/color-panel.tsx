"use client"

import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Switch } from "@/components/ui/switch"
import { Button } from "@/components/ui/button"
import { Palette, Type, Sparkles, Moon, Sun } from "lucide-react"

interface ColorPanelProps {
  colors: {
    primary: string
    secondary: string
    background: string
    foreground: string
    muted: string
    mutedForeground: string
    accent: string
    card: string
    popover: string
    popoverForeground: string
    border: string
    input: string
    ring: string
    chart1: string
    chart2: string
    chart3: string
    chart4: string
    chart5: string
  }
  setColors: (colors: any) => void
  fonts: {
    heading: string
    body: string
  }
  setFonts: (fonts: any) => void
  autoContrast: boolean
  setAutoContrast: (value: boolean) => void
  theme: "dark" | "light"
  toggleTheme: () => void
}

export function ColorPanel({
  colors,
  setColors,
  fonts,
  setFonts,
  autoContrast,
  setAutoContrast,
  theme,
  toggleTheme,
}: ColorPanelProps) {
  const handleColorChange = (key: string, value: string) => {
    setColors({ ...colors, [key]: value })
  }

  const handleFontChange = (type: "heading" | "body", value: string) => {
    setFonts({ ...fonts, [type]: value })
  }

  return (
    <aside className="w-80 border-r border-border bg-card flex flex-col overflow-hidden">
      <div className="p-6 border-b border-border">
        <h1 className="text-xl font-semibold text-foreground flex items-center gap-2">
          <Palette className="w-5 h-5" />
          {"Color Palette Tester"}
        </h1>
        <p className="text-sm text-muted-foreground mt-1">{"Experiment with colors and fonts"}</p>
      </div>

      <div className="flex-1 overflow-y-auto p-6 space-y-8">
        <div className="p-4 rounded-lg bg-muted/50 border border-border">
          <div className="flex items-center justify-between mb-2">
            <Label className="text-sm font-semibold text-foreground">Theme Mode</Label>
            <Button
              variant="outline"
              size="sm"
              onClick={toggleTheme}
              className="h-9 px-3 gap-2 bg-background hover:bg-muted"
            >
              {theme === "dark" ? (
                <>
                  <Moon className="w-4 h-4" />
                  <span>Dark</span>
                </>
              ) : (
                <>
                  <Sun className="w-4 h-4" />
                  <span>Light</span>
                </>
              )}
            </Button>
          </div>
          <p className="text-xs text-muted-foreground leading-relaxed">
            {"Toggle between dark and light theme presets"}
          </p>
        </div>

        {/* Auto Contrast Toggle */}
        <div className="p-4 rounded-lg bg-muted/50 border border-border space-y-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-primary" />
              <Label htmlFor="auto-contrast" className="text-sm font-semibold text-foreground">
                {"Auto Contrast"}
              </Label>
            </div>
            <Switch id="auto-contrast" checked={autoContrast} onCheckedChange={setAutoContrast} />
          </div>
          <p className="text-xs text-muted-foreground leading-relaxed">
            {"Automatically adjusts text colors based on background brightness for optimal readability"}
          </p>
        </div>

        {/* Color Controls */}
        <div className="space-y-4">
          <div className="flex items-center gap-2 mb-4">
            <Palette className="w-4 h-4 text-muted-foreground" />
            <h2 className="text-sm font-semibold text-foreground uppercase tracking-wide">{"Colors"}</h2>
          </div>

          <ColorInput
            label="Primary"
            value={colors.primary}
            onChange={(value) => handleColorChange("primary", value)}
            description="Main brand color"
          />

          <ColorInput
            label="Secondary"
            value={colors.secondary}
            onChange={(value) => handleColorChange("secondary", value)}
            description="Secondary brand color"
          />

          <ColorInput
            label="Background"
            value={colors.background}
            onChange={(value) => handleColorChange("background", value)}
            description="Page background"
          />

          <ColorInput
            label="Foreground"
            value={colors.foreground}
            onChange={(value) => handleColorChange("foreground", value)}
            description="Primary text color"
            disabled={autoContrast}
          />

          <ColorInput
            label="Muted"
            value={colors.muted}
            onChange={(value) => handleColorChange("muted", value)}
            description="Muted background"
          />

          <ColorInput
            label="Muted Foreground"
            value={colors.mutedForeground}
            onChange={(value) => handleColorChange("mutedForeground", value)}
            description="Muted text color"
            disabled={autoContrast}
          />

          <ColorInput
            label="Accent"
            value={colors.accent}
            onChange={(value) => handleColorChange("accent", value)}
            description="Highlight color"
          />

          <ColorInput
            label="Card"
            value={colors.card}
            onChange={(value) => handleColorChange("card", value)}
            description="Card background"
          />

          <ColorInput
            label="Popover"
            value={colors.popover}
            onChange={(value) => handleColorChange("popover", value)}
            description="Popover background"
          />

          <ColorInput
            label="Popover Foreground"
            value={colors.popoverForeground}
            onChange={(value) => handleColorChange("popoverForeground", value)}
            description="Popover text color"
            disabled={autoContrast}
          />

          <ColorInput
            label="Border"
            value={colors.border}
            onChange={(value) => handleColorChange("border", value)}
            description="Border color"
          />

          <ColorInput
            label="Input"
            value={colors.input}
            onChange={(value) => handleColorChange("input", value)}
            description="Input background"
          />

          <ColorInput
            label="Ring"
            value={colors.ring}
            onChange={(value) => handleColorChange("ring", value)}
            description="Focus ring color"
          />
        </div>

        {/* Chart Colors */}
        <div className="space-y-4 pt-6 border-t border-border">
          <div className="flex items-center gap-2 mb-4">
            <Palette className="w-4 h-4 text-muted-foreground" />
            <h2 className="text-sm font-semibold text-foreground uppercase tracking-wide">{"Chart Colors"}</h2>
          </div>

          <ColorInput
            label="Chart 1"
            value={colors.chart1}
            onChange={(value) => handleColorChange("chart1", value)}
            description="First chart color"
          />

          <ColorInput
            label="Chart 2"
            value={colors.chart2}
            onChange={(value) => handleColorChange("chart2", value)}
            description="Second chart color"
          />

          <ColorInput
            label="Chart 3"
            value={colors.chart3}
            onChange={(value) => handleColorChange("chart3", value)}
            description="Third chart color"
          />

          <ColorInput
            label="Chart 4"
            value={colors.chart4}
            onChange={(value) => handleColorChange("chart4", value)}
            description="Fourth chart color"
          />

          <ColorInput
            label="Chart 5"
            value={colors.chart5}
            onChange={(value) => handleColorChange("chart5", value)}
            description="Fifth chart color"
          />
        </div>

        {/* Font Controls */}
        <div className="space-y-4 pt-6 border-t border-border">
          <div className="flex items-center gap-2 mb-4">
            <Type className="w-4 h-4 text-muted-foreground" />
            <h2 className="text-sm font-semibold text-foreground uppercase tracking-wide">{"Typography"}</h2>
          </div>

          <div className="space-y-2">
            <Label htmlFor="heading-font" className="text-sm text-muted-foreground">
              {"Heading Font"}
            </Label>
            <Select value={fonts.heading} onValueChange={(value) => handleFontChange("heading", value)}>
              <SelectTrigger id="heading-font" className="bg-background">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="font-sans">Geist Sans</SelectItem>
                <SelectItem value="font-mono">Geist Mono</SelectItem>
                <SelectItem value="font-serif">Serif</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-2">
            <Label htmlFor="body-font" className="text-sm text-muted-foreground">
              {"Body Font"}
            </Label>
            <Select value={fonts.body} onValueChange={(value) => handleFontChange("body", value)}>
              <SelectTrigger id="body-font" className="bg-background">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="font-sans">Geist Sans</SelectItem>
                <SelectItem value="font-mono">Geist Mono</SelectItem>
                <SelectItem value="font-serif">Serif</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>
      </div>
    </aside>
  )
}

function ColorInput({
  label,
  value,
  onChange,
  description,
  disabled = false,
}: {
  label: string
  value: string
  onChange: (value: string) => void
  description: string
  disabled?: boolean
}) {
  return (
    <div className="space-y-2">
      <div className="flex items-center justify-between">
        <Label htmlFor={label} className="text-sm font-medium text-foreground">
          {label}
          {disabled && <span className="ml-2 text-xs text-muted-foreground">(Auto)</span>}
        </Label>
        <span className="text-xs text-muted-foreground font-mono">{value}</span>
      </div>
      <div className="flex gap-2">
        <div className="relative flex-1">
          <input
            type="color"
            id={label}
            value={value}
            onChange={(e) => onChange(e.target.value)}
            disabled={disabled}
            className="absolute inset-0 w-full h-full opacity-0 cursor-pointer disabled:cursor-not-allowed"
          />
          <div
            className={`h-10 rounded-md border-2 border-border transition-colors ${
              disabled ? "opacity-50 cursor-not-allowed" : "cursor-pointer hover:border-ring"
            }`}
            style={{ backgroundColor: value }}
          />
        </div>
        <input
          type="text"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          disabled={disabled}
          className="flex-1 h-10 px-3 rounded-md bg-background border border-border text-sm font-mono focus:outline-none focus:ring-2 focus:ring-ring disabled:opacity-50 disabled:cursor-not-allowed"
        />
      </div>
      <p className="text-xs text-muted-foreground">{description}</p>
    </div>
  )
}
