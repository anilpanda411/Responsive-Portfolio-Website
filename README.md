# Responsive Portfolio Website

A clean, professional personal portfolio built with **HTML**, **CSS**, and **JavaScript** — fully responsive, no frameworks required.

## Features

- **4 Sections** — Home, About, Projects, Contact
- **Responsive Layout** — adapts to mobile, tablet, and desktop
- **Dark Mode Toggle** — persists preference via localStorage
- **Smooth Scrolling** — all nav links scroll smoothly to sections
- **Typed Hero Animation** — cycling role titles with typewriter effect
- **Animated Counters** — hero stats count up on scroll
- **Scroll Animations** — fade-in reveal on all sections
- **Active Nav Highlight** — nav link highlights as you scroll
- **Projects Showcase** — 3 project cards with tags, description & links
- **Contact Form** — fully validated (name, email, message) with success state
- **Hamburger Menu** — mobile-friendly navigation drawer

## File Structure

```
portfolio/
├── index.html   — HTML structure & content
├── style.css    — All styling, theme variables, animations, responsive rules
├── script.js    — Dark mode, typed effect, counters, scroll animations, form validation
└── README.md    — This file
```

## How to Run

Open `index.html` in any modern browser — no build step needed.

```bash
git clone https://github.com/anilpanda411/portfolio.git
cd portfolio
open index.html
```

## Customization

| What to change | Where |
|---|---|
| Your name & bio | `index.html` → Hero & About sections |
| Your photo | Replace the placeholder in the About section |
| Projects | Edit the 3 `.project-card` blocks in `index.html` |
| Color theme | Edit `--accent` in `:root` inside `style.css` |
| Skills list | Edit `.skill-tag` items in About section |
| Contact info | Update email & location in Contact section |

## Assessment Checklist

- [x] Responsive layout (mobile, tablet, desktop)
- [x] Home, About, Projects, Contact sections
- [x] Navigation with smooth scrolling
- [x] CSS animations and transitions
- [x] 3+ projects showcased with descriptions
- [x] **Dark mode toggle** (optional challenge ✓)
- [x] Clean, professional visual design

## Technologies

- **HTML5** — semantic structure
- **CSS3** — custom properties, Flexbox, Grid, keyframes, media queries
- **JavaScript (ES6+)** — IntersectionObserver, localStorage, DOM, form validation
- **Google Fonts** — Playfair Display + Lora + DM Sans