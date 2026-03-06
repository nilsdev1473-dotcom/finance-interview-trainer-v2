# Design System — Finance Interview Trainer v2

**Project type:** Finance SaaS / Voice Interview Tool  
**Aesthetic:** Professional, premium, Bloomberg-inspired  
**Target:** Mobile-first (iPhone primary), responsive desktop

## Typography
- **Primary:** IBM Plex Sans (400, 500, 600, 700)
- **Mono:** IBM Plex Mono (400, 600)
- Use next/font/google

## Colors (Finance Premium — Navy/Gold)
```css
:root {
  --background: 0 0% 100%;
  --foreground: 222 47% 11%;
  --primary: 220 90% 50%;
  --secondary: 43 100% 50%;
  --success: 142 71% 45%;
  --danger: 0 84% 60%;
  --border: 215 20% 90%;
  --radius: 0.75rem;
}
```

## Components
- All buttons need hover/active states (Framer Motion scale)
- Cards use rounded-2xl with glassmorphism
- Voice indicator has pulse animation
- Score counter has count-up animation

## Quality Gates
- Framer Motion on all page loads
- Lucide React icons only (no emoji)
- TypeScript zero errors
- npm run build must pass
