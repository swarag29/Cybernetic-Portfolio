# Cyberpunk Portfolio Design Guidelines

## Design Approach
**Reference-Based**: Inspired by Cyberpunk 2077 UI (futuristic interfaces, neon glows), Stripe's gradient effects (smooth color transitions), and Apple's glassmorphism (frosted glass aesthetic).

## Typography System
- **Primary Display**: Orbitron (headings, hero text) - cyberpunk mechanical aesthetic
- **Body Text**: Space Grotesk (paragraphs, descriptions) - modern geometric clarity  
- **Code/Technical**: JetBrains Mono (skills, tech stack) - monospace technical feel
- **Hierarchy**: 
  - Hero headline: text-5xl to text-7xl, font-bold
  - Section headings: text-3xl to text-4xl, font-semibold
  - Card titles: text-xl to text-2xl
  - Body: text-base to text-lg

## Layout System
**Grid-based with 24px spacing units** (Tailwind: gap-6, p-6, m-6 as base)
- Container max-width: max-w-7xl
- Section padding: py-16 to py-24
- Card spacing: gap-6 to gap-8
- Mobile-first responsive breakpoints

## Color Palette (Neon Cyberpunk)
- **Primary Purple**: #BB86FC (neon accents, buttons, highlights)
- **Secondary Cyan**: #03DAC6 (complementary glows, borders)
- **Accent Pink**: #CF6679 (hover states, special emphasis)
- **Background Dark**: #0A0A0F (almost black base)
- **Surface Grey**: #1E1E28 (card backgrounds)
- **Text Off-White**: #E1E1E6 (primary readable text)
- **Glow Purple**: #9D4EDD (vibrant glow effects)

## Core Components

### Hero Section
- Full viewport height with animated gradient background (purple-to-cyan gradients with particle/grid effects)
- Self-typing animated headline cycling through: "Aspiring Computer Science Student", "Cybersecurity Enthusiast", "AI/ML Developer"
- Neon glowing CTA button with blur-backdrop
- Floating neon-outlined geometric shapes as background elements

### Glassmorphism Cards
Apply to About Me, Projects, Experience, Education, Certifications sections:
- Background: bg-white/5 or bg-gray-900/30
- Backdrop blur: backdrop-blur-lg
- Border: 1px solid with gradient (purple/cyan) at low opacity
- Neon glow on hover: box-shadow with purple/cyan spread
- Rounded corners: rounded-xl to rounded-2xl

### Skills Section
Display as **floating animated tags**:
- Each skill (Python, Java, Cybersecurity, AI, Web Development) as pill-shaped badges
- Neon border glow effect
- Gentle float animation on hover
- Arranged in flowing grid layout

### Projects Gallery
Responsive grid (grid-cols-1 md:grid-cols-2 lg:grid-cols-3):
- Glassmorphism cards with project thumbnails
- **Hover effects**: Lift animation (translate-y), intensified neon glow border, scale subtle increase
- Project details: title, tech stack tags, description

### Experience & Education Timelines
- Vertical timeline with glassmorphism cards
- Neon-glowing connection lines between items
- Extract from resume: Cynosylix internship, BSc Computer Science (2023-2026), JB Skill Park Diploma

### About Me Section
Extract and display:
- Name: SWARAG M
- Email: swaragmuralidharan@gmail.com
- Phone: +91 6382636801
- Location: Palakkad, Kerala
- LinkedIn: linkedin.com/in/swaragmuralidharan
- Professional summary from resume

## Interactive Elements

### Buttons
- Primary: Neon purple background with cyan glow, backdrop-blur
- Hover: Intensified glow, slight scale increase
- Pressed: Reduced glow, subtle translate

### Card Hovers
- Lift: -translate-y-2
- Glow border intensification
- Smooth transition-all duration-300

### Navigation (if included)
- Glassmorphism header bar with backdrop-blur
- Neon underline on active/hover states

## Animations & Effects
- **Self-typing text**: Letter-by-letter reveal for hero headline
- **Particle effects**: Subtle floating particles in hero background
- **Gradient animations**: Slow moving purple-to-cyan gradients
- **Parallax**: Gentle depth on scroll for hero elements
- **Glow effects**: CSS box-shadow with neon colors
- **Smooth transitions**: 300ms ease-in-out for all interactions

## Responsive Behavior
- Mobile: Single column, stacked cards, reduced spacing (p-4, gap-4)
- Tablet: Two-column grids where appropriate
- Desktop: Full multi-column layouts with expanded spacing

## Images
**Hero Background**: Abstract cyberpunk cityscape with neon lights or digital grid pattern with particle effects - use as overlay beneath gradient, low opacity for depth
**Project Thumbnails**: Screenshots or mockups of Veryifeye and other projects within glassmorphism cards

## Special Considerations
- Ensure text contrast meets WCAG standards on dark backgrounds
- Use neon glows sparingly to avoid visual fatigue
- Maintain glassmorphism blur consistency across all cards
- Balance animation performance with visual impact
- Extract all resume data dynamically for About, Experience, Education, Skills, and Certifications sections