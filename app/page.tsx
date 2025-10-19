"use client"

import { useState, useEffect } from "react"
import { ColorPanel } from "@/components/color-panel"
import { PreviewArea } from "@/components/preview-area"

function getLuminance(hex: string): number {
  const rgb = Number.parseInt(hex.slice(1), 16)
  const r = (rgb >> 16) & 0xff
  const g = (rgb >> 8) & 0xff
  const b = (rgb >> 0) & 0xff

  const [rs, gs, bs] = [r, g, b].map((c) => {
    const val = c / 255
    return val <= 0.03928 ? val / 12.92 : Math.pow((val + 0.055) / 1.055, 2.4)
  })

  return 0.2126 * rs + 0.7152 * gs + 0.0722 * bs
}

function getContrastColor(bgColor: string): string {
  const luminance = getLuminance(bgColor)
  return luminance > 0.5 ? "#0a0a0a" : "#fafafa"
}

const darkTheme = {
  primary: "#6366f1",
  secondary: "#8b5cf6",
  background: "#0a0a0a",
  foreground: "#fafafa",
  muted: "#27272a",
  mutedForeground: "#a1a1aa",
  accent: "#ec4899",
  card: "#1a1a1a",
  popover: "#18181b",
  popoverForeground: "#fafafa",
  border: "#27272a",
  input: "#27272a",
  ring: "#6366f1",
  chart1: "#6366f1",
  chart2: "#8b5cf6",
  chart3: "#ec4899",
  chart4: "#f59e0b",
  chart5: "#10b981",
}

const lightTheme = {
  primary: "#4f46e5",
  secondary: "#7c3aed",
  background: "#ffffff",
  foreground: "#0a0a0a",
  muted: "#f4f4f5",
  mutedForeground: "#71717a",
  accent: "#db2777",
  card: "#f9fafb",
  popover: "#ffffff",
  popoverForeground: "#0a0a0a",
  border: "#e4e4e7",
  input: "#f4f4f5",
  ring: "#4f46e5",
  chart1: "#4f46e5",
  chart2: "#7c3aed",
  chart3: "#db2777",
  chart4: "#ea580c",
  chart5: "#059669",
}

export default function Home() {
  const [theme, setTheme] = useState<"dark" | "light">("dark")
  const [colors, setColors] = useState(darkTheme)

  const [fonts, setFonts] = useState({
    heading: "font-sans",
    body: "font-sans",
  })

  const [autoContrast, setAutoContrast] = useState(true)

  const toggleTheme = () => {
    const newTheme = theme === "dark" ? "light" : "dark"
    setTheme(newTheme)
    setColors(newTheme === "dark" ? darkTheme : lightTheme)
  }

  useEffect(() => {
    if (autoContrast) {
      setColors((prev) => ({
        ...prev,
        foreground: getContrastColor(prev.background),
        mutedForeground: getContrastColor(prev.muted),
        popoverForeground: getContrastColor(prev.popover),
      }))
    }
  }, [autoContrast, colors.background, colors.muted, colors.popover])

  return (
    <div className="flex h-screen overflow-hidden bg-background">
      <ColorPanel
        colors={colors}
        setColors={setColors}
        fonts={fonts}
        setFonts={setFonts}
        autoContrast={autoContrast}
        setAutoContrast={setAutoContrast}
        theme={theme}
        toggleTheme={toggleTheme}
      />
      <PreviewArea colors={colors} fonts={fonts} />
    </div>
  )
}
