# App Flow — Bake with Leo
**Interaction & Navigation Flow Document**
Version 1.0

---

## 1. Page Load Flow

```
User lands on site
      │
      ▼
[Root layout loads]
  - Fonts preloaded (Playfair Display, DM Sans)
  - Metadata injected
  - WhatsApp float button scheduled (3s delay)
      │
      ▼
[Hero section renders first]
  - Hero image loads (priority, LCP element)
  - Staggered word animation plays (headline words slide up, 80ms each)
  - Subtext fades in (300ms delay)
  - CTA buttons fade in (500ms delay)
      │
      ▼ (after 3 seconds)
[WhatsApp float button slides up from bottom-right]
  - Pulse ring animation starts (CSS, infinite)
      │
      ▼
[Navbar transitions]
  - Starts: transparent, no shadow
  - On scroll past 80px: cream background, subtle shadow appears
```

---

## 2. Full Scroll Journey

```
┌─────────────────────────────────────────────┐
│  SECTION 1 — HERO                           │
│                                             │
│  • Headline animates in on load             │
│  • "Order Now" → jumps to #contact          │
│  • "See the work" → jumps to #gallery       │
│  • Scroll down indicator bounces            │
└──────────────────┬──────────────────────────┘
                   │ scroll
                   ▼
┌─────────────────────────────────────────────┐
│  SECTION 2 — THE CRAFT (Pinned, 600vh)      │
│                                             │
│  [Pin begins — viewport locked]             │
│                                             │
│  scroll 0–16%  → Frame 1: Ingredients      │
│  scroll 16–32% → Frame 2: Whisking         │
│  scroll 32–48% → Frame 3: Pouring batter   │
│  scroll 48–64% → Frame 4: Oven timer       │
│  scroll 64–80% → Frame 5: Piping/decorating│
│  scroll 80–100%→ Frame 6: Final cake reveal │
│                                             │
│  [Pin ends — scroll continues]              │
└──────────────────┬──────────────────────────┘
                   │ scroll
                   ▼
┌─────────────────────────────────────────────┐
│  SECTION 3 — ABOUT LEO                     │
│                                             │
│  • Bio text and photo fade up on enter      │
│  • 3 stat counters animate up (100+, etc.)  │
│  • Instagram link → opens in new tab        │
└──────────────────┬──────────────────────────┘
                   │ scroll
                   ▼
┌─────────────────────────────────────────────┐
│  SECTION 4 — GALLERY                       │
│                                             │
│  • Filter tabs: All (default selected)      │
│  • Images lazy-load as section enters view  │
│  • User clicks filter tab:                  │
│    → Items not matching filter exit (fade)  │
│    → Matching items re-arrange (spring)     │
│  • Hover on card:                           │
│    → Overlay appears, cake name shows       │
│    → "Order Similar →" link shows           │
│    → Clicking → scrolls to #contact        │
│      with occasion pre-filled (optional)    │
└──────────────────┬──────────────────────────┘
                   │ scroll
                   ▼
┌─────────────────────────────────────────────┐
│  SECTION 5 — HOW IT WORKS                  │
│                                             │
│  • Steps stagger-animate in (0/150/300ms)   │
│  • Dashed connector line draws SVG stroke   │
│  • "Starting from ₹350" callout pulses once │
└──────────────────┬──────────────────────────┘
                   │ scroll
                   ▼
┌─────────────────────────────────────────────┐
│  SECTION 6 — TESTIMONIALS                  │
│                                             │
│  • Cards fade up staggered                  │
│  • Mobile: horizontal scroll-snap carousel  │
│  • Desktop: 3-col static grid               │
└──────────────────┬──────────────────────────┘
                   │ scroll
                   ▼
┌─────────────────────────────────────────────┐
│  SECTION 7 — CONTACT                       │
│                                             │
│  • Left col: headline + WhatsApp CTA card   │
│  • Right col: contact form                  │
│  • Form interaction flow below (Section 3)  │
└─────────────────────────────────────────────┘
```

---

## 3. Contact Form Flow

```
User fills form
      │
      ▼
[Client-side validation on submit — Zod + React Hook Form]
      │
      ├─ Validation fails
      │     → Red border + error message under each field
      │     → Scroll to first error field
      │     → Submit button re-enabled
      │
      └─ Validation passes
            │
            ▼
      [Submit button: text changes to "Sending..." + spinner]
      [Button disabled]
            │
            ▼
      [POST /api/contact with form JSON]
            │
            ├─ API Error (network / server)
            │     → Toast: "Something went wrong. Try WhatsApp instead."
            │     → Button re-enabled
            │     → WhatsApp link highlighted
            │
            └─ API Success (200)
                  │
                  ▼
            [Form replaced with success state]
              - Lottie confetti burst animation plays
              - Message: "Thank you, [Name]! 🎂"
              - Sub-message: "Leo will reach out within 24 hours."
              - "Send another enquiry" link resets form
```

---

## 4. WhatsApp Float Button Flow

```
Page loads
      │ (3000ms delay)
      ▼
[WhatsApp button slides up, bottom-right]
      │
      ▼
User clicks
      │
      ▼
[Opens: wa.me/91XXXXXXXXXX?text=Hi%20Leo!%20I%27d%20like%20to%20place%20a%20custom%20cake%20order.]
  → Opens WhatsApp app (mobile) or WhatsApp Web (desktop)
  → Pre-filled message ready to send
  → New tab / app switch
```

---

## 5. Navbar Navigation Flow

```
Navbar Links:
  "About"        → smooth scroll to #about
  "Gallery"      → smooth scroll to #gallery
  "How It Works" → smooth scroll to #how-it-works
  "Order"        → smooth scroll to #contact
  "Order Now"    → smooth scroll to #contact (CTA button)

Mobile nav:
  Hamburger icon tapped
      → Full-screen overlay opens (dark chocolate bg)
      → Nav links listed vertically, large
      → Any link tapped → overlay closes, scroll to section
      → X button or swipe right → overlay closes
```

---

## 6. Gallery Filter Flow

```
Default state: All items shown
      │
User clicks "Birthday" tab
      │
      ▼
[Filter applied]
  - "Birthday" tab gets active style (gold underline, chocolate bg)
  - Items tagged with "birthday" remain (fade-in spring animation)
  - Items NOT tagged "birthday" exit (fade-out, layout reflows)
  - Item count updates (optional: "Showing 8 cakes")
      │
User clicks "All" tab
      │
      ▼
[All items return]
  - All items animate back in, staggered
  - "All" tab becomes active
```

---

## 7. Section Entry Animations Summary

| Section | Animation Trigger | Animation Type |
|---|---|---|
| Hero | Page load | Staggered word slide-up |
| Craft Narrative | Scroll position (pin) | GSAP ScrollTrigger scrub |
| About Leo | InView (Framer Motion) | Fade up, scale from 0.95 |
| Gallery | InView | Staggered grid item fade-up |
| How It Works | InView | Staggered step cards + SVG line draw |
| Testimonials | InView | Staggered card fade-up |
| Contact | InView | Split fade (left col, right col) |

---

## 8. Responsive Behaviour Summary

| Section | Desktop (≥1280px) | Tablet (768–1279px) | Mobile (<768px) |
|---|---|---|---|
| Hero | Two-column, image right | Two-column compressed | Stacked, image below text |
| Craft Narrative | Full-bleed pinned | Full-bleed pinned | Full-bleed pinned (reduced height per frame) |
| About Leo | Two-column | Two-column | Stacked |
| Gallery | 3-col masonry | 2-col masonry | 1-col |
| How It Works | 3-col horizontal + connector line | 3-col (smaller) | Vertical stack, no connector line |
| Testimonials | 3-col grid | 2-col grid | Horizontal scroll carousel |
| Contact | Two-column (info + form) | Two-column | Stacked (info above form) |
| Navbar | Full links visible | Full links visible | Hamburger menu |

---

## 9. External Link Behaviour

| Link | Destination | Behaviour |
|---|---|---|
| Instagram (footer + about) | instagram.com/bakewithleo | Opens new tab |
| WhatsApp (float + contact) | wa.me/91XXXXXXXXXX | Opens app/new tab |
| "Order Similar →" (gallery hover) | Scrolls to #contact | Same page |
| "Let's talk" (below gallery) | Scrolls to #contact | Same page |
| All nav links | Same-page sections | Smooth scroll |
