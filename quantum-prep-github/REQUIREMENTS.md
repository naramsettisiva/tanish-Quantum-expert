# Gamer Tanish's Quantum Quest ⚛️🎮 — Requirements

## Vision
A gamified, mobile-responsive learning platform for Tanish Venkata Naramsetti (14, 9th grade) to master Quantum Physics AND Quantum Computing over 9 months. Fun, engaging, with XP leveling, boss battles, and progress tracking.

## Learner Profile
- **Name:** Tanish Venkata Naramsetti (aka Gamer Tanish)
- **Age:** 14, 9th grade high school
- **Skills:** Basic Python
- **Goal:** Deep understanding of quantum physics AND quantum computing
- **Style:** Gamified, fun, not formal/professional
- **Parent email:** venkatasivakumar@yahoo.com (receives progress reports)

---

## Schedule: 9 Months, 36 Weeks, 4 hrs/week (Apr 1 – Dec 23, 2026)

| Chapter | Month | Focus | Track |
|---------|-------|-------|-------|
| 1 | 🌱 The Quantum Awakening | Planck, photoelectric, double-slit, Bohr | Physics |
| 2 | 🌊 Waves, States & Spooky Math | Superposition, entanglement, gates, linear algebra | Physics + Math |
| 3 | ⚔️ Algorithm Arena | Deutsch-Jozsa, Grover's, teleportation, Shor's | Computing |
| 4 | 🔧 Building Quantum Machines | Error correction, QML intro, real hardware, mid-project | Computing |
| 5 | 🧪 The Quantum Lab | Chemistry simulation, information theory, QAOA | Both |
| 6 | 📜 Certification Trials | Review, practice, IBM badges | Both |
| 7 | 🚀 Deep Quantum Computing | Circuit optimization, Hamiltonian simulation, quantum internet, QML deep dive | Computing |
| 8 | 🔬 Advanced Physics Unlocked | Schrödinger equation, hydrogen atom, Bell tests, error correction deep dive | Physics |
| 9 | 👑 The Final Boss & Beyond | Industry, capstone project, certification, next steps | Both |

## Gamification Features

### XP & Leveling (9 levels)
- 10 XP per completed topic
- 🌱 Quantum Newbie (0) → ⚡ Photon Apprentice (100) → 🌊 Wave Rider (250) → ⚛️ Atom Smasher (450) → 🔮 Superposition Master (650) → 🌀 Entanglement Wizard (850) → 🧠 Quantum Architect (1050) → 🚀 Qubit Commander (1250) → 👑 Quantum Legend (1400)
- XP progress bar in header

### Boss Battles (Weekly Quizzes)
- 10 MCQ per week, 80+ unique questions
- Score 80%+ = boss defeated (green)
- Results with fun messages: "LEGENDARY! Rare quantum crystal earned! 💎"
- "Email Results to Dad" button after each quiz

### Profile
- Photo with animated glowing ring (WhatsApp status style)
- 🎮 gamer badge
- Game-style nav: Quest Map, Boss Battle, Achievements, Inventory, Stats

## Dynamic Tracking

### Pace Tracker (header)
- Compares expected week vs actual completed weeks
- Shows: "On track 🎯" / "1 week behind ⚡" / "3 weeks behind ⚠️"
- Calculates new completion date when behind

### Context-Aware Tips (30 per focus area)
- Tips match Tanish's CURRENT topic (not calendar month)
- Determined by first incomplete week in localStorage
- 180 total tips across 6 focus areas (months 7-9 reuse relevant sets)
- "More →" expands via Ollama or links to Google/Perplexity/Phind

### Email Progress Reports
- Sends to venkatasivakumar@yahoo.com via mailto:
- Includes: XP, level, pace status, all quiz scores, weak areas, completion estimate
- Available after every quiz + manual button in Boss Battle tab

## Content Level
- High school appropriate, gradually raising the bar
- Videos: Kurzgesagt, Veritasium, 3Blue1Brown, MinutePhysics, PBS Space Time
- Interactive: PhET simulations, Quirk circuit builder, Brilliant.org
- Coding: Python → NumPy → Matplotlib → Qiskit (week 5+) → PennyLane (month 7+)
- Math: Algebra → trig → linear algebra → complex numbers (via 3Blue1Brown)
- Real hardware: IBM Quantum (free) by month 4

## Certification Path
- Month 2: 🥉 IBM Quantum Basics Badge (free)
- Month 4: 🥈 IBM Quantum Algorithms Badge (free)
- Month 5: 🥇 Brilliant.org Quantum Computing
- Month 9: 🏆 Coursera/edX/Microsoft certificate

## Technical
- Pure static HTML/CSS/JS, no backend
- Photo: tanish.jpg (WhatsApp status style with glow animation)
- Persistence: localStorage (XP, quiz scores, topic checkboxes, pace)
- Mobile responsive (3 breakpoints + touch-friendly)
- 11 files, 164KB zipped

## Files
```
index.html, styles.css, app.js, countdown.js, tips-data.js,
data-months12.js, data-months34.js, data-months56.js, data-months789.js,
data-quizzes.js, tanish.jpg
```

## Deployment
Upload all 11 files to GitHub → Settings → Pages → main → Save
