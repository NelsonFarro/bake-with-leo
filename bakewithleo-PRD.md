# PRD — Bake with Leo
**Product Requirements Document**
Version 1.0 | Lead-Gen Website | Mumbai

---

## 1. Overview

### 1.1 Product Summary
A premium lead-generation website for **Bake with Leo**, a Mumbai-based custom baker who takes orders for cakes, pastries, cupcakes, and bespoke occasion-based creations. The site's primary goal is to convert visitors into enquiries via a contact form and WhatsApp redirect. No ecommerce, no cart, no payments.

### 1.2 Business Goals
| Goal | Metric |
|---|---|
| Generate inbound order enquiries | Contact form submissions per month |
| Build brand credibility & trust | Time on site, bounce rate |
| Showcase Leo's work | Gallery engagement |
| Drive WhatsApp conversations | WhatsApp button click-throughs |

### 1.3 Target Audience
- Mumbai residents planning events: birthdays, weddings, anniversaries, communions, corporate events
- Age 22–45, mobile-first users
- Discovery via Instagram (@bakewithleo) or word-of-mouth
- Budget-conscious but quality-seeking (₹350 cupcakes → ₹5,500 spacer cakes)

---

## 2. Brand Identity

### 2.1 Brand Voice
Warm, personal, artisan. Not a faceless bakery — Leo is the product. Tone: "Your favourite baker, who just happens to be really, really good."

### 2.2 Visual Identity
| Element | Decision |
|---|---|
| **Primary Palette** | Warm Cream `#FAF6EF`, Deep Chocolate `#2C1A0E`, Brushed Gold `#C9A84C` |
| **Accent** | Dusty Rose `#D4907A` |
| **Heading Font** | Playfair Display (serif, editorial weight) |
| **Body Font** | DM Sans (humanist, clean) |
| **Vibe** | Luxury artisan patisserie meets Mumbai warmth — not cutesy, not corporate |

### 2.3 Logo
To be designed. Placeholder: wordmark "Bake with Leo" in Playfair Display, gold on cream. Can be refined by a designer post-launch.

---

## 3. Site Structure & Sections

### Section 1 — Hero
**Purpose:** Immediate emotional hook. Establish who Leo is and what he does.

**Content:**
- Full-bleed background (warm cream with subtle grain texture)
- Large editorial headline: *"Every occasion. Every flavour. Baked for you."*
- Sub-copy: *"Custom cakes & pastries, delivered across Mumbai"*
- Primary CTA button: **"Order Now"** → scrolls to Contact section
- Secondary CTA: **"See the work"** → scrolls to Gallery
- Sticky floating WhatsApp button (bottom-right corner, appears after 3 seconds)
- Subtle scroll indicator arrow

**Visual anchor:** A single hero image — Leo's most striking cake (e.g., Spacer cake or Engagement cake) positioned right-of-center on desktop, full bleed on mobile.

---

### Section 2 — The Craft (Scroll-Driven Narrative Animation)
**Purpose:** The centrepiece of the site. A cinematic, scroll-triggered sequence that tells the story of how a cake is made — from raw ingredients to finished masterpiece.

**Animation Sequence (scroll-driven, 6 frames):**
| Frame | Visual | Headline |
|---|---|---|
| 1 | Floating ingredients: flour bag, eggs, butter, sugar, vanilla pod | *"It starts with the finest ingredients"* |
| 2 | A whisk blending batter in a bowl, flour dust particles floating | *"Mixed with patience"* |
| 3 | Batter being poured into a round tin | *"Poured with precision"* |
| 4 | Oven timer ticking, warm glow | *"Baked with love"* |
| 5 | Piping bag decorating a cake — roses forming | *"Finished by hand"* |
| 6 | Final reveal: a stunning finished tiered cake with confetti burst | *"Made for your moment"* |

**Technical note:** Each frame is a full-screen illustrated scene. Transition between frames uses GSAP ScrollTrigger with opacity/scale cross-dissolve. Lottie animations preferred for individual elements (whisk spinning, flour dust, confetti).

---

### Section 3 — About Leo
**Purpose:** Build personal trust. Leo is a one-person operation — his story is the differentiator.

**Content:**
- Section heading: *"Hi, I'm Leo"*
- 2–3 sentence personal bio (placeholder — Leo to provide):
  > *"I've been baking for [X] years, turning simple ingredients into edible memories. Every cake I make is custom — your occasion, your flavour, your budget. Based in Mumbai, I deliver citywide so your celebration never has to compromise."*
- Key callout stats (3 icons):
  - 🎂 **100+ Cakes** delivered
  - 📍 **Pan-Mumbai** delivery
  - ✨ **100% Custom** — no fixed menus
- Leo's photo (from Instagram or provided by client)

---

### Section 4 — Gallery
**Purpose:** Social proof through visual work. Let the cakes sell themselves.

**Content:**
- Section heading: *"The Work"*
- Masonry grid layout, 3-col desktop / 2-col tablet / 1-col mobile
- **Filter tabs by occasion:** All | Birthday | Wedding & Engagement | Anniversary | Theme Cakes | Cupcakes & Hampers
- Images sourced from Instagram @bakewithleo + WP Business catalogue
- On hover: subtle zoom + overlay showing cake name and "Order Similar →"
- CTA below grid: *"Don't see what you're looking for? I can bake anything."* → **"Let's talk"** button → scrolls to Contact

**Catalogue items to include (from WP catalogue):**
Confirmation Cake, Rasmalai Cake, Rabdi Cake, Anniversary Cake, Dutch Chocolate Cake, BTS Theme Cake, 50th Birthday Theme Cake, Barbie Doll Cake, Spacer Cake, Coco Melon Theme Cake, Cupcakes, Engagement Cake, First Holy Communion Cake, 25 Anniversary Theme Cake, Cake Hamper, Green Beauty, Chocolate Overloaded *(and more as Leo provides)*

---

### Section 5 — How It Works
**Purpose:** Reduce friction. Show how easy ordering from Leo is.

**Content:**
- Section heading: *"How it works"*
- 3-step horizontal flow (desktop) / vertical (mobile):

| Step | Icon | Title | Description |
|---|---|---|---|
| 01 | 💬 | **Tell me your dream** | Share your occasion, flavour preference, and budget via the form or WhatsApp |
| 02 | 🎂 | **Leo bakes it** | Custom-crafted fresh, just for your event — no mass production, ever |
| 03 | 🛵 | **Delivered to your door** | On-time delivery across Mumbai, handled with care |

- Sub-note: *"Starting from just ₹350 — custom orders welcome at any budget"*

---

### Section 6 — Testimonials
**Purpose:** Third-party social proof to seal the deal before the contact form.

**Content:**
- Section heading: *"What people are saying"*
- 3–4 testimonial cards in a horizontal scroll carousel (mobile) / 3-col grid (desktop)
- Each card: Quote, Customer Name, Occasion type (e.g., "Birthday cake for my daughter")
- Source: Pull from Instagram comments, Google reviews, or WhatsApp feedback
- **Placeholder cards** to be replaced by Leo's real reviews

---

### Section 7 — Contact / Order
**Purpose:** Convert the visitor. Make enquiring feel effortless.

**Content:**
- Section heading: *"Need me to bake something?"*
- Sub-heading: *"Tell me about your occasion and I'll get back to you within 24 hours."*
- Contact form fields:
  - Your Name *
  - Phone Number * (WhatsApp preferred)
  - Email Address *
  - Occasion (dropdown: Birthday / Wedding / Anniversary / Engagement / Theme Cake / Cupcakes / Other)
  - Event Date (date picker)
  - Budget Range (dropdown: Under ₹1,000 / ₹1,000–₹2,500 / ₹2,500–₹5,000 / ₹5,000+)
  - Tell me more (textarea — cake description, flavour, servings, special requests)
- Submit button: *"Send my order details"*
- Form success state: *"Thank you! Leo will reach out within 24 hours 🎂"*
- **OR divider** between form and WhatsApp CTA
- WhatsApp CTA card: *"Prefer to chat directly?"* → **"Message on WhatsApp"** button → `wa.me/91XXXXXXXXXX?text=Hi Leo! I'd like to place a custom cake order.`

---

### Persistent UI Elements
| Element | Behaviour |
|---|---|
| **Navbar** | Transparent on Hero, solid cream on scroll. Logo left, nav links right: About / Gallery / How It Works / Order |
| **WhatsApp Float Button** | Fixed bottom-right, appears after 3s delay, green with WhatsApp icon, subtle pulse animation |
| **Footer** | Simple: Logo, Instagram link (@bakewithleo), "Made with ❤️ in Mumbai", copyright |

---

## 4. Non-Functional Requirements

| Area | Requirement |
|---|---|
| **Performance** | Lighthouse score ≥ 90 on mobile |
| **Responsiveness** | Mobile-first. Breakpoints: 375px / 768px / 1280px |
| **Accessibility** | WCAG AA — alt text on all images, keyboard nav, focus states |
| **SEO** | Meta title, description, OG tags. Target keyword: "custom cake delivery Mumbai" |
| **Analytics** | Vercel Analytics (free) or Google Analytics 4 |
| **Contact form** | Resend free tier — form submissions emailed to Leo's address |

---

## 5. Out of Scope (V1)
- Ecommerce / cart / payments
- User accounts / login
- CMS (Sanity to be added in V2 if Leo wants self-editing)
- Multi-language support
- Blog

---

## 6. Success Criteria
- Site live on Vercel within agreed timeline
- Contact form successfully delivers to Leo's email via Resend
- WhatsApp button correctly routes to Leo's number with pre-filled message
- Mobile Lighthouse performance score ≥ 85
- Leo can share the link with Instagram followers and generate first enquiry within 2 weeks of launch
