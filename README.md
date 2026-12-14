# MentorLagbe — Smart Tuition & Mentorship Platform (Client)

## Purpose
MentorLagbe is a full-stack role-based tuition management platform connecting Students and Tutors, with Admin moderation and Stripe Pro subscriptions.

## Live URL
- Production Live Link: https://mentorlagbe-client-sigma-liart.vercel.app
- Backend API Link: https://mentorlagbe-server-orpin.vercel.app

## Admin Credentials (for testing)
- Email: `admin@mentorlagbe.com`
- Password: `Admin@1234`

## Tutor Credentials (for quick testing)
- Email: `tutor@mentorlagbe.com`
- Password: `Tutor@1234`

## Key Features
- Role-based authentication (`Student`, `Tutor`, `Admin`) via BetterAuth + JWT
- Server-side search, filtering, and pagination on Browse Tuitions
- Tuition posting & management with ImgBB image upload
- Student application workflow & bookmarking (Free vs Pro limits)
- Stripe Checkout & Webhook integration for Pro Student ($10) & Pro Tutor ($15)
- Dark / Light theme toggle, custom loading, 404, and error boundary pages

## Key Packages
- `next`, `react`, `react-dom`, `typescript`, `tailwindcss`
- `better-auth`, `lucide-react`, `sonner`, `clsx`, `tailwind-merge`
