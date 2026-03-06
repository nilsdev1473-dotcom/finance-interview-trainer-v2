+-----------------------------------------------------------------------------------------+
|  TARGET: finance-interview-trainer-v2 - RECOMMENDED DESIGN SYSTEM                       |
+-----------------------------------------------------------------------------------------+
|                                                                                          |
|  PATTERN: Video-First Hero                                                              |
|     Conversion: 86% higher engagement with video. Add captions for accessibility. Compress video for performance.|
|     CTA: Overlay on video (center/bottom) + Bottom section                              |
|     Sections:                                                                           |
|       1. 1. Hero with video background, 2. Key features overlay, 3. Benefits section, 4. CTA|
|                                                                                          |
|  STYLE: Dark Mode (OLED)                                                                |
|     Keywords: Dark theme, low light, high contrast, deep black, midnight blue,          |
|     eye-friendly, OLED, night mode, power efficient                                     |
|     Best For: Night-mode apps, coding platforms, entertainment, eye-strain prevention,  |
|     OLED devices, low-light                                                             |
|     Performance: ⚡ Excellent | Accessibility: ✓ WCAG AAA                                |
|                                                                                          |
|  COLORS:                                                                                |
|     Primary:    #0F172A                                                                 |
|     Secondary:  #1E3A8A                                                                 |
|     CTA:        #CA8A04                                                                 |
|     Background: #F8FAFC                                                                 |
|     Text:       #020617                                                                 |
|     Notes: Trust navy + premium gold                                                    |
|                                                                                          |
|  TYPOGRAPHY: Lexend / Source Sans 3                                                     |
|     Mood: corporate, trustworthy, accessible, readable, professional, clean             |
|     Best For: Enterprise, government, healthcare, finance, accessibility-focused        |
|     Google Fonts: https://fonts.google.com/share?selection.family=Lexend:wght@300;400;500;600;700|Source+Sans+3:wght@300;400;500;600;700|
|     CSS Import: @import url('https://fonts.googleapis.com/css2?family=Lexend:wght@300;...|
|                                                                                          |
|  KEY EFFECTS:                                                                           |
|     Minimal glow (text-shadow: 0 0 10px), dark-to-light transitions, low white          |
|     emission, high readability, visible focus                                           |
|                                                                                          |
|  AVOID (Anti-patterns):                                                                 |
|     Poor audio player + Cluttered layout                                                |
|                                                                                          |
|  PRE-DELIVERY CHECKLIST:                                                                |
|     [ ] No emojis as icons (use SVG: Heroicons/Lucide)                                  |
|     [ ] cursor-pointer on all clickable elements                                        |
|     [ ] Hover states with smooth transitions (150-300ms)                                |
|     [ ] Light mode: text contrast 4.5:1 minimum                                         |
|     [ ] Focus states visible for keyboard nav                                           |
|     [ ] prefers-reduced-motion respected                                                |
|     [ ] Responsive: 375px, 768px, 1024px, 1440px                                        |
|                                                                                          |
+-----------------------------------------------------------------------------------------+
# DESIGN SYSTEM — MANDATORY STANDARDS
## Spacing
- Strict 4px/8px grid. Min touch targets: 44px. Container: max-w-7xl mx-auto px-4 sm:px-6 lg:px-8.
## Typography
- Max 2 font families via next/font/google. NEVER Inter/Roboto/Arial.
- Heading: text-3xl+ font-bold tracking-tight. Body: text-sm/base leading-relaxed.
## Color
- Max 5 colors + opacity variants as CSS variables. Dark bg: #09090B not #000000. Text: #FAFAFA not #FFFFFF.
## Corners & Borders
- Cards: rounded-xl/2xl. Buttons: rounded-lg. Dark borders: border-white/5 or /10.
## Glassmorphism
- backdrop-blur-xl bg-white/5 border border-white/10. Never bg-white/20+.
## Animations (Framer Motion required)
- Page load: stagger fadeInUp. Hover: scale(1.02) 150-200ms. Active: scale(0.98).
## Icons
- Lucide React ONLY. Never emoji. Nav: w-5 h-5, inline: w-4 h-4, hero: w-8 h-8.
## Responsive
- Mobile-first: 375px base, sm:640, md:768, lg:1024, xl:1440.
## Interactive States (EVERY element)
- Default, Hover, Active, Focus, Disabled. Focus: ring-2 ring-accent.
## Required Deps
- framer-motion, lucide-react, recharts (if charts needed)
