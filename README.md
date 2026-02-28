# MindHaven 🌿

MindHaven is a gentle, empathetic digital space designed for mental well-being. It provides users with tools to reflect on their emotions, practice mindfulness through guided breathing, and engage with an AI companion that uses Socratic questioning to help reframe negative thought patterns.

## ✨ Features

- **Daily Mood Check-ins**: Quickly log how you're feeling with an intuitive emoji-based selector.
- **Deep Reflect Journal**: Write your thoughts and receive AI-powered reflection prompts tailored to your current sentiment.
- **AI Socratic Companion**: Chat with "MindHaven," an AI partner designed to help you identify and explore your thoughts without judgment or unsolicited advice.
- **Guided Breathing Tool**: A 4-4-4-4 Box Breathing exercise to help regulate your nervous system during stressful moments.
- **Safety Hub**: Immediate access to crisis resources and hotlines if you're feeling overwhelmed.
- **Privacy First**: Designed with a focus on personal growth and data sensitivity.

## 🛠️ Tech Stack

- **Framework**: [Next.js 15](https://nextjs.org/) (App Router)
- **AI Engine**: [Genkit](https://firebase.google.com/docs/genkit) with Google Gemini
- **Styling**: [Tailwind CSS](https://tailwindcss.com/)
- **UI Components**: [Shadcn UI](https://ui.shadcn.com/)
- **Icons**: [Lucide React](https://lucide.dev/)
- **Database/Auth**: [Firebase](https://firebase.google.com/) (Integration Ready)

## 🚀 Getting Started

### Prerequisites

- Node.js installed
- A Google Cloud/Firebase project with Gemini API access

### Installation

1. Install dependencies:
   ```bash
   npm install
   ```

2. Set up your environment variables in a `.env` file:
   ```env
   GEMINI_API_KEY=your_api_key_here
   ```

3. Run the development server:
   ```bash
   npm run dev
   ```

4. Start Genkit (for AI flow debugging):
   ```bash
   npm run genkit:dev
   ```

## ⚠️ Medical Disclaimer

MindHaven is a tool for self-reflection and personal growth. It is **not** a substitute for professional clinical advice, diagnosis, or treatment. If you are in a crisis, please contact local emergency services or a crisis hotline immediately. Resources can be found in the app's **Safety Hub**.

---

Built with empathy and code.

