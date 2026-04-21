# Lofoten By Sea — PRD

## Problem Statement
Modern, responsive bilingual (NO/EN) tourism website for "Lofoten By Sea", a family-run operator in Lofoten, Norway offering exclusive sea-based experiences aboard a Viknes 1080.

## Tech
- Frontend: React + Tailwind + shadcn/ui + framer-motion + sonner (toasts) + react-router-dom
- Backend: FastAPI + MongoDB (motor)
- Fonts: Outfit (headings), Manrope (body)
- Design: Scandinavian minimalism — deep blue #0B192C, white, beige #E5D9C5, ocean tones

## Architecture
- `/api/bookings` (POST/GET) — booking requests stored in `bookings` collection
- `/api/contact` (POST/GET) — contact messages stored in `contact_messages` collection
- Frontend LanguageContext persists NO/EN choice in localStorage
- Routes: /, /about, /activities, /booking, /contact

## Personas
- International tourists seeking premium, low-crowd Arctic experiences
- Norwegian domestic travellers
- Photographers, fishing enthusiasts, aurora chasers, private groups

## Core Requirements (static)
- Bilingual NO/EN toggle in navbar
- Hero with large Lofoten imagery + dual CTAs
- Activities grid with 16 experiences (Bento layout: lg/md/sm spans)
- Booking form with shadcn Select + Calendar (Popover) + validation
- Contact form + Google Maps iframe
- Gallery + FAQ (Accordion) sections
- Sticky glassmorphic navbar + dark footer
- Responsive (mobile menu)
- `data-testid` on every interactive/key element

## Implemented (Dec 2025)
- ✅ All 5 pages (Home, About, Activities, Booking, Contact)
- ✅ Bilingual content (NO default, EN toggle with localStorage persistence)
- ✅ 16 activities with bilingual titles/durations/descriptions
- ✅ Booking form: POST /api/bookings with calendar date picker + activity select + guest count (pre-fill via ?activity= query param)
- ✅ Contact form: POST /api/contact + Google Maps embed iframe
- ✅ Gallery section on Home
- ✅ FAQ Accordion on Activities page
- ✅ Testimonials (3 bilingual quotes)
- ✅ Sticky navbar + mobile menu + language toggle
- ✅ Framer Motion page/section animations
- ✅ Tested 100% — backend 6/6 pytest, frontend e2e booking + contact + testid uniqueness

## Backlog (P1/P2)
- P1: Email notification on booking (Resend/SendGrid integration — deferred per user choice)
- P1: Admin panel to view/manage bookings & messages
- P2: Activity detail pages (/activities/:id) with gallery, pricing, schedule
- P2: Multi-step booking wizard with pricing calculator
- P2: Date availability calendar (capacity per day)
- P2: Payment integration (Stripe) for deposits
- P2: Blog / Journal section for SEO
- P2: Open Graph meta tags + structured data per activity
