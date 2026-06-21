# TRD — Bake with Leo
**Technical Requirements Document**
Version 1.0 | Next.js 14 + Vercel

---

## 1. Tech Stack

| Layer | Technology | Rationale |
|---|---|---|
| **Framework** | Next.js 14 (App Router) | SSG/ISR for performance, SEO-friendly, Vercel-native |
| **Styling** | Tailwind CSS v3 | Utility-first, responsive, purges unused CSS |
| **Animation — Scroll** | GSAP + ScrollTrigger plugin | Industry standard for scroll-driven sequences |
| **Animation — UI** | Framer Motion | React-native, simpler for entrance/exit animations |
| **Animation — Illustrations** | Lottie (lottie-react) | For frame-level micro-animations (whisk, flour, confetti) |
| **Email** | Resend (free tier) | 3,000 emails/month free, simple API, React Email templates |
| **Hosting** | Vercel Free | 100GB bandwidth, auto-deploy from GitHub |
| **Analytics** | Vercel Analytics | Free, privacy-friendly, zero config |
| **Image Optimisation** | Next/Image | Automatic WebP conversion, lazy loading, responsive srcset |
| **Icons** | Lucide React | Consistent, lightweight icon set |
| **Form** | React Hook Form + Zod | Lightweight validation, no heavy libraries |

---

## 2. Project Structure

```
bakewithleo/
├── app/
│   ├── layout.tsx              # Root layout, fonts, metadata
│   ├── page.tsx                # Home page — assembles all sections
│   ├── globals.css             # CSS variables, base styles
│   └── api/
│       └── contact/
│           └── route.ts        # POST endpoint for contact form → Resend
│
├── components/
│   ├── layout/
│   │   ├── Navbar.tsx
│   │   └── Footer.tsx
│   ├── sections/
│   │   ├── Hero.tsx
│   │   ├── CraftNarrative.tsx  # Scroll-driven animation section
│   │   ├── AboutLeo.tsx
│   │   ├── Gallery.tsx
│   │   ├── HowItWorks.tsx
│   │   ├── Testimonials.tsx
│   │   └── Contact.tsx
│   └── ui/
│       ├── WhatsAppFloat.tsx
│       ├── GalleryFilter.tsx
│       ├── TestimonialCard.tsx
│       └── ContactForm.tsx
│
├── lib/
│   ├── constants.ts            # WhatsApp number, social links, config
│   └── emailTemplate.tsx       # React Email template for Resend
│
├── public/
│   ├── images/
│   │   ├── gallery/            # Leo's cake photos (optimised JPEGs)
│   │   ├── hero-cake.jpg
│   │   └── leo-photo.jpg
│   └── lottie/
│       ├── whisk.json
│       ├── flour-dust.json
│       └── confetti.json
│
├── data/
│   └── gallery.ts              # Gallery items array (name, image, occasion, tags)
│
├── .env.local                  # RESEND_API_KEY, WHATSAPP_NUMBER
├── next.config.js
├── tailwind.config.ts
└── tsconfig.json
```

---

## 3. CSS Design Tokens

```css
/* globals.css */
:root {
  /* Palette */
  --cream:        #FAF6EF;
  --cream-dark:   #F0E9DC;
  --chocolate:    #2C1A0E;
  --chocolate-mid:#5C3D2E;
  --gold:         #C9A84C;
  --gold-light:   #E8C97A;
  --rose:         #D4907A;
  --rose-light:   #EDB8A6;
  --white:        #FFFFFF;

  /* Typography */
  --font-heading: 'Playfair Display', Georgia, serif;
  --font-body:    'DM Sans', system-ui, sans-serif;

  /* Spacing scale */
  --section-gap:  clamp(80px, 10vw, 140px);
  --container:    min(1280px, 90vw);

  /* Animation */
  --ease-smooth:  cubic-bezier(0.25, 0.46, 0.45, 0.94);
  --ease-spring:  cubic-bezier(0.34, 1.56, 0.64, 1);

  /* Shadows */
  --shadow-card:  0 4px 24px rgba(44, 26, 14, 0.12);
  --shadow-float: 0 8px 40px rgba(44, 26, 14, 0.20);
}
```

---

## 4. Component Specifications

### 4.1 Navbar
```
State: transparent (Hero) → solid cream (on scroll, threshold: 80px)
Transition: background-color 300ms ease, box-shadow 300ms ease
Mobile: Hamburger menu, full-screen overlay nav
Links: About | Gallery | How It Works | Order
CTA in nav: "Order Now" button (gold, small)
Sticky: position: fixed, z-index: 100
```

### 4.2 Hero Section
```
Layout: Two-column desktop (text left 55%, image right 45%), stacked mobile
Background: var(--cream) with SVG grain texture overlay (opacity 0.04)
Headline animation: Staggered word reveal on load (Framer Motion)
  — Each word slides up from y:20 with fade, 80ms stagger
Hero image: Next/Image, priority={true}, eager loading
CTA buttons: 
  — Primary: chocolate bg, cream text, gold border on hover
  — Secondary: transparent, chocolate text, underline on hover
Scroll indicator: Animated chevron, CSS keyframe bounce
```

### 4.3 CraftNarrative Section (Scroll-Driven)
```
Architecture: Pinned sticky container with GSAP ScrollTrigger
Total scroll height: 600vh (pinned section takes up 6x viewport)
Background: Deep chocolate (--chocolate) for contrast/drama

Frame structure (per frame):
  - Full-screen centered illustration (SVG or Lottie)
  - Headline text fades in from bottom
  - Sub-text fades in 200ms after headline
  - Frame transition: opacity cross-dissolve + slight scale (0.95 → 1.0)

GSAP setup:
  gsap.timeline({
    scrollTrigger: {
      trigger: ".craft-section",
      start: "top top",
      end: "+=500%",
      scrub: 1,
      pin: true,
    }
  })
  .to(frame1, { opacity: 0, duration: 1 }, "+=1")
  .fromTo(frame2, { opacity: 0, y: 20 }, { opacity: 1, y: 0 }, "-=0.5")
  // ... repeat for all 6 frames

Lottie animations: Play when their frame is active (using ScrollTrigger onEnter/onLeave)
Performance: Frames preloaded, non-active frames hidden via visibility:hidden not display:none
```

### 4.4 Gallery Section
```
Filter tabs: "All" default, JS-driven filter (no page reload)
Layout: CSS Grid, masonry via column-count or CSS grid with row-span tricks
  — Desktop: 3 columns
  — Tablet: 2 columns  
  — Mobile: 1 column (square cards)
Image loading: Lazy load all below fold, priority for first 6
Hover state: 
  — Scale 1.03, transition 300ms ease
  — Overlay: chocolate bg 60% opacity with cake name + "Order Similar →" link
Filter animation: Framer Motion AnimatePresence for smooth item enter/exit
Image format: JPEG → Next/Image serves WebP automatically

Gallery data structure:
  {
    id: string,
    name: string,          // "Engagement Cake"
    occasion: string[],    // ["wedding", "engagement"]
    image: string,         // "/images/gallery/engagement-cake.jpg"
    description: string,   // "3kg Red velvet engagement cake"
    priceFrom: number,     // 4000
  }
```

### 4.5 HowItWorks Section
```
Layout: 3-column horizontal (desktop), vertical stacked (mobile)
Connector line between steps: SVG dashed line, desktop only
Step entrance: Staggered fade-up on scroll into view (Framer Motion InView)
  — 0ms, 150ms, 300ms delays
Icon: Custom SVG icons (speech bubble, cake, scooter)
```

### 4.6 Testimonials Section
```
Desktop: 3-card grid
Mobile: Horizontal scroll carousel (CSS scroll-snap, no library needed)
Card: White bg, chocolate text, gold quote mark decoration, shadow-card
Auto-play rotation: Optional — 5s interval on mobile carousel only
```

### 4.7 Contact Section
```
Layout: Two-column desktop (headline/info left, form right), stacked mobile
Form library: React Hook Form
Validation: Zod schema
  — Name: min 2 chars
  — Phone: Indian mobile regex /^[6-9]\d{9}$/
  — Email: valid email
  — Date: must be >= tomorrow
  — Message: min 10 chars
Submission: 
  1. Client validates form
  2. POST to /api/contact with form data
  3. API calls Resend SDK to send email to Leo
  4. Returns 200/error
  5. UI shows success toast or inline error message
Loading state: Submit button shows spinner, disabled during submission
Success state: Form replaced with success message + confetti burst (Lottie)
```

### 4.8 WhatsApp Float Button
```
Position: fixed, bottom: 24px, right: 24px, z-index: 90
Appearance delay: 3000ms after page load
Animation: Slide up from bottom on appear
Pulse ring: CSS animation, green (WhatsApp brand #25D366)
Link: https://wa.me/91XXXXXXXXXX?text=Hi%20Leo!%20I%27d%20like%20to%20place%20a%20custom%20cake%20order.
Tooltip on hover: "Chat with Leo" 
```

---

## 5. API Route — Contact Form

```typescript
// app/api/contact/route.ts
import { Resend } from 'resend';
import { z } from 'zod';

const resend = new Resend(process.env.RESEND_API_KEY);

const ContactSchema = z.object({
  name: z.string().min(2),
  phone: z.string().regex(/^[6-9]\d{9}$/),
  email: z.string().email(),
  occasion: z.string(),
  eventDate: z.string(),
  budget: z.string(),
  message: z.string().min(10),
});

export async function POST(request: Request) {
  const body = await request.json();
  const parsed = ContactSchema.safeParse(body);
  
  if (!parsed.success) {
    return Response.json({ error: 'Invalid form data' }, { status: 400 });
  }

  const { name, phone, email, occasion, eventDate, budget, message } = parsed.data;

  await resend.emails.send({
    from: 'orders@bakewithleo.com',       // Configure domain in Resend
    to: 'leo@email.com',                  // Leo's actual email — add to .env
    replyTo: email,
    subject: `New Order Enquiry — ${occasion} — ${name}`,
    html: `
      <h2>New order enquiry from ${name}</h2>
      <p><strong>Phone:</strong> ${phone}</p>
      <p><strong>Email:</strong> ${email}</p>
      <p><strong>Occasion:</strong> ${occasion}</p>
      <p><strong>Event Date:</strong> ${eventDate}</p>
      <p><strong>Budget:</strong> ${budget}</p>
      <p><strong>Message:</strong><br/>${message}</p>
    `,
  });

  return Response.json({ success: true });
}
```

---

## 6. Environment Variables

```bash
# .env.local
RESEND_API_KEY=re_xxxxxxxxxxxx
LEO_EMAIL=leo@youremail.com
NEXT_PUBLIC_WHATSAPP_NUMBER=91XXXXXXXXXX
NEXT_PUBLIC_INSTAGRAM_URL=https://www.instagram.com/bakewithleo
NEXT_PUBLIC_GA_ID=G-XXXXXXXXXX   # optional
```

---

## 7. Performance Targets

| Metric | Target |
|---|---|
| LCP (Largest Contentful Paint) | < 2.5s |
| CLS (Cumulative Layout Shift) | < 0.1 |
| FID / INP | < 200ms |
| Lighthouse Performance (mobile) | ≥ 85 |
| Lighthouse SEO | ≥ 95 |
| Lighthouse Accessibility | ≥ 90 |

**Optimisation strategies:**
- Hero image: preloaded with `priority`, served as WebP via Next/Image
- GSAP + Lottie: loaded only when CraftNarrative enters viewport (dynamic import)
- Gallery images: lazy loaded, compressed to < 200KB each
- Fonts: `next/font` with `display: swap`, self-hosted via Google Fonts variable
- No render-blocking scripts

---

## 8. SEO Metadata

```typescript
// app/layout.tsx
export const metadata: Metadata = {
  title: 'Bake with Leo | Custom Cakes & Pastries in Mumbai',
  description: 'Custom cakes, pastries, and cupcakes delivered across Mumbai. Birthdays, weddings, anniversaries — every occasion, every flavour. Order from Leo today.',
  keywords: ['custom cake Mumbai', 'cake delivery Mumbai', 'birthday cake Mumbai', 'wedding cake Mumbai', 'Leo baker Mumbai'],
  openGraph: {
    title: 'Bake with Leo',
    description: 'Custom cakes & pastries delivered across Mumbai',
    url: 'https://bakewithleo.com',
    images: [{ url: '/og-image.jpg', width: 1200, height: 630 }],
  },
};
```

---

## 9. Deployment Checklist

- [ ] GitHub repo created (private)
- [ ] Vercel project linked to GitHub (auto-deploy on push to main)
- [ ] Environment variables added in Vercel Dashboard
- [ ] Custom domain configured (if available)
- [ ] Resend domain verified (for custom from address)
- [ ] Test form submission end-to-end
- [ ] Test WhatsApp redirect with correct number
- [ ] Lighthouse audit run and score ≥ 85
- [ ] Check on real mobile devices (iPhone Safari + Android Chrome)
- [ ] Meta OG image renders correctly (use opengraph.xyz to test)

---

## 10. Known Limitations (Scope Constraints)

| Limitation | Notes |
|---|---|
| GSAP MorphSVG | Paid GSAP Club plugin — we use ScrollTrigger (free) + cross-dissolve instead. True shape morphing not needed for this approach. |
| Vercel Free bandwidth | 100GB/month — sufficient for a lead-gen site. No video files. |
| No CMS | Gallery images are hardcoded in `data/gallery.ts`. Leo needs a dev to add new photos. Add Sanity CMS in V2. |
| Resend free tier | 3,000 emails/month — more than enough. Custom from-domain requires DNS verification. |
| Instagram live feed | Not implemented — static curated images only (avoids Meta API flakiness) |
| GSAP ScrollTrigger + SSR | Must dynamically import GSAP with `{ ssr: false }` in Next.js to avoid hydration errors |
