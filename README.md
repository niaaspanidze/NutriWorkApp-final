# NutriWork — Premium Healthy Workplace Food Subscription

**Modern, vibrant Single Page Application** for NutriWork — a premium healthy meal delivery service focused on Tbilisi offices.

Built with love by a Senior Frontend Developer & UI/UX Expert.

![NutriWork Hero](https://via.placeholder.com/1200x600/22C55E/ffffff?text=NutriWork+Hero)

---

## ✨ About NutriWork

NutriWork delivers fresh, chef-crafted healthy meals directly to offices in Tbilisi. We serve only **50 employees per day** to maintain exceptional quality and personalization.

**Vibrant. Premium. Delicious.**

---

## 🎨 Design Highlights

- **Strict Color Palette**:
  - Primary Green: `#22C55E`
  - Coral Accent: `#FF6B6B`
  - Warm Yellow: `#FBBF24`
  - Background: `#FFFDF9`
  - Dark Text: `#1F2937`

- Premium feel inspired by high-end foodtech (Nooma, Caviar, etc.)
- Bold typography, rich shadows, rounded-3xl cards, vibrant food photography
- Smooth animations with Framer Motion
- Fully responsive (mobile-first, excellent on desktop)

---

## 🚀 Features

### Public Pages
- **Landing Page** (`/`)
  - Sticky blurred header
  - Hero with strong CTA
  - Social proof
  - How It Works (3 cards)
  - Pricing (3 plans, "Most Popular" highlighted)
  - Menu Preview (Mon–Fri)

### Authentication
- Beautiful centered auth card
- Google Sign-In
- Georgian phone number input (`+995`) with validation
- Seamless redirect to Dashboard

### User Features
- **Dashboard** (`/dashboard`)
  - Personalized greeting
  - Active subscription banner
  - Delivery time management (per day or same for all week)
  - Meal selection (SlimMenu ↔ BalanceMenu)
  - Change meal modal with international + Georgian healthy options
  - Live courier tracking with progress bar

- **Checkout** (`/checkout`)
  - Multi-step subscription flow
  - Office address + floor details
  - Delivery time picker
  - Review & mock payment

---

## 🛠 Tech Stack

- **Framework**: React 18 + Vite
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **UI Library**: shadcn/ui + Radix UI
- **State Management**: Zustand
- **Routing**: React Router v6
- **Animations**: Framer Motion
- **Icons**: Lucide React
- **Date Handling**: date-fns

---

## 📁 Project Structure

```bash
nutriwork/
├── public/
│   └── images/              # Food photos and logo
├── src/
│   ├── components/
│   │   ├── ui/              # shadcn components
│   │   ├── layout/
│   │   ├── dashboard/
│   │   ├── checkout/
│   │   └── common/
│   ├── pages/
│   ├── store/               # Zustand stores
│   ├── lib/                 # utils, validators
│   ├── hooks/
│   ├── constants/
│   └── assets/
├── README.md
├── package.json
├── tailwind.config.ts
├── vite.config.ts
└── tsconfig.json
