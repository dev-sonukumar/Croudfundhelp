# Technical Architecture: HopeFund

## 1. System Overview
HopeFund is built as a Single Page Application (SPA) using React. The architecture emphasizes modularity, scalability, and high performance.

## 2. Component Hierarchy
The application follows a strict tree structure:
- **App.jsx (Root)**
  - **Navbar.jsx** (Navigation Global)
  - **Hero.jsx** (Landing/Marketing)
  - **CampaignGrid.jsx** (Data Orchestrator)
    - **CampaignCard.jsx** (UI Primitive)
  - **DonationModal.jsx** (Stateful Transaction Layer)
  - **Footer.jsx** (Information Global)

## 3. State Management
- **Local State:** Utilized `useState` for UI-specific tasks like modal visibility, step tracking in checkout, and mobile menu toggling.
- **Props Flow:** Unidirectional data flow from `CampaignGrid` to `CampaignCard` ensuring a "single source of truth" for campaign data.

## 4. Styling Engine: Tailwind CSS v4
The project utilizes the groundbreaking Tailwind v4 engine, which features:
- **Zero-runtime CSS:** All styles are pre-compiled for maximum performance.
- **PostCSS Orchestration:** Seamlessly handles vendor prefixing and CSS optimization.
- **Theming:** Custom color palettes (Primary: Blue, Secondary: Teal, Neutral: Slate) defined via Tailwind's robust configuration.

## 5. Animation Strategy
Powered by `framer-motion`, the animation logic is decentralized into components to ensure performance:
- **Layout Animations:** `AnimatePresence` manages the graceful entry and exit of the donation modal.
- **Micro-interactions:** `whileHover` and `whileTap` provide immediate tactile feedback.

---
*This document details the skeletal structure of the HopeFund digital ecosystem.*
