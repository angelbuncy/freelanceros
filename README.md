<div align="center">

<img src="https://capsule-render.vercel.app/api?type=waving&color=0:0f0c29,50:302b63,100:24243e&height=180&section=header&text=FreelancerOS&fontSize=55&fontColor=ffffff&fontAlignY=38&desc=Full-Stack%20Freelancer%20Management%20SaaS%20Platform&descAlignY=58&descColor=a0a0ff&animation=fadeIn" width="100%"/>

[![Next.js](https://img.shields.io/badge/Next.js-15-000000?style=for-the-badge&logo=nextdotjs&logoColor=white)](https://nextjs.org)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.0-3178C6?style=for-the-badge&logo=typescript&logoColor=white)](https://www.typescriptlang.org)
[![Firebase](https://img.shields.io/badge/Firebase-FFCA28?style=for-the-badge&logo=firebase&logoColor=black)](https://firebase.google.com)
[![Vercel](https://img.shields.io/badge/Deployed%20on-Vercel-000000?style=for-the-badge&logo=vercel&logoColor=white)](https://vercel.com)
[![License](https://img.shields.io/badge/License-MIT-a78bfa?style=for-the-badge)](LICENSE)

</div>

---

## 📌 Overview

**FreelancerOS** is a comprehensive, production-ready SaaS platform engineered for independent freelancers and small agencies. It centralises every aspect of freelance operations — from project tracking and client management to automated invoicing and real-time team collaboration — into one beautifully designed dashboard.

---

## ✨ Key Features

| Feature | Description |
|---|---|
| 📋 **Project Management** | Kanban boards, milestones, deadlines, and status tracking |
| 👥 **Client CRM** | Client profiles, interaction history, and relationship management |
| 🧾 **Invoicing Engine** | Auto-generated invoices with payment status tracking |
| 💬 **Real-time Collaboration** | Live updates across team members powered by Firebase |
| 📧 **Transactional Emails** | Automated client communication via email templates |
| 🔐 **Authentication** | Secure sign-in with Google OAuth via Firebase Auth |
| 📊 **Analytics Dashboard** | Revenue tracking, project health metrics, and insights |
| 🌐 **Multi-tenant Ready** | Isolated data per user/organization |

---

## 🏗️ Architecture

```
freelanceros/
├── app/                    # Next.js App Router pages
│   ├── (auth)/             # Authentication flows
│   ├── dashboard/          # Main app dashboard
│   └── api/                # API route handlers
├── components/             # Reusable React components
├── lib/                    # Firebase config, utilities, helpers
├── emails/                 # Email templates (transactional)
├── scripts/                # Automation & setup scripts
├── public/                 # Static assets
├── firestore.rules         # Firestore security rules
├── next.config.ts          # Next.js configuration
└── vercel.json             # Deployment configuration
```

---

## 🛠️ Tech Stack

| Layer | Technology |
|---|---|
| **Framework** | Next.js 15 (App Router) |
| **Language** | TypeScript |
| **Database** | Firebase Firestore (NoSQL) |
| **Auth** | Firebase Authentication (Google OAuth) |
| **Email** | Transactional email templates |
| **Styling** | Tailwind CSS + shadcn/ui |
| **Deployment** | Vercel (Edge Functions) |
| **Linting** | ESLint + TypeScript strict mode |

---

## 🚀 Getting Started

### Prerequisites
- Node.js 18+
- Firebase project (Firestore + Auth enabled)
- Vercel account (for deployment)

### Installation

```bash
# Clone the repository
git clone https://github.com/angelbuncy/freelanceros.git
cd freelanceros

# Install dependencies
npm install

# Set up environment variables
cp .env.example .env.local
# Fill in your Firebase credentials in .env.local

# Run database setup script
npm run setup

# Start development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to view the app.

### Environment Variables

```env
NEXT_PUBLIC_FIREBASE_API_KEY=your_api_key
NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=your_project.firebaseapp.com
NEXT_PUBLIC_FIREBASE_PROJECT_ID=your_project_id
NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET=your_project.appspot.com
NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=your_sender_id
NEXT_PUBLIC_FIREBASE_APP_ID=your_app_id
```

---

## 📄 License

Distributed under the MIT License. See [`LICENSE`](LICENSE) for more information.

---

<div align="center">
  <p>Built with ❤️ by <a href="https://github.com/angelbuncy">Angel Buncy</a></p>
  <img src="https://capsule-render.vercel.app/api?type=waving&color=0:24243e,50:302b63,100:0f0c29&height=80&section=footer" width="100%"/>
</div>
