# Global Scans — premium imaging clinic homepage

A responsive Next.js App Router, TypeScript, and Tailwind CSS website for Dr Nisar’s Global Scans & Diagnostic Centre, Malappuram.

## Run locally

```bash
npm install
npm run dev
```

Open http://localhost:3000. Run `npm run build` for a production build, `npm start` to serve it, and `npm run typecheck` to check TypeScript.

The current design uses self-hosted Inter typography, white and cool off-white surfaces, charcoal and navy text, and cobalt blue actions. It replaces the earlier green palette and lighter Manrope typography.

## Structure

- `src/app/page.tsx`: homepage sections and patient journey.
- `src/app/globals.css`: design tokens, responsive layouts, and Tailwind import.
- `src/components/header.tsx`: desktop and mobile navigation.
- `src/components/service-explorer.tsx`: interactive service explorer with service-specific Get an Appointment actions.
- `src/components/site-actions.tsx`: shared accessible dialogs for booking, pricing, reports, packages, and privacy.
- `src/components/technology.tsx`: interactive scanner hotspots and descriptions.
- `src/components/location-map.tsx`: clinic photograph and click-to-load Google Maps embed.
- `src/components/motion.tsx`: lightweight IntersectionObserver reveals with reduced-motion support.
- `src/lib/clinic.ts`: clinic details, service data, FAQs, and WhatsApp link builder.
- `public/images`: images sourced from the existing clinic website.

## Homepage and conversion strategy

The homepage includes the hero, quick patient actions, verified equipment information, diagnostic services, interactive technology showcase, care principles, a four-step patient journey, specialist profile preview, screening package previews, patient review placeholder, clinician referrals, FAQs, location, final booking CTA, and structured footer. Mobile visitors have persistent Call, WhatsApp, and Schedule a Visit actions.

Booking asks only for a scan choice and an optional date. Browser date validation prevents past dates. The selected scan and date are passed to WhatsApp when the visitor chooses to continue; the visitor then decides whether to send the prepared message. Availability, pricing, and preparation are confirmed by clinic staff. No appointment database, patient accounts, payment flow, or report portal is connected.

The report action explains the pending portal connection and provides the clinic phone number. It never asks for a patient ID or password. Google Maps loads only after a visitor requests it; doing so contacts Google. No analytics or marketing trackers have been added. The frontend does not store patient data. Hosting, WhatsApp, and Google have their own data handling policies. Security headers add MIME sniffing, framing, referrer, and device permission restrictions; they do not make this a production medical record system.

## Content and launch notes

Services, equipment descriptions, phone number, address, email, and images were checked against [the existing website](https://www.drnhc.com/dngsdc/), its [MRI page](https://www.drnhc.com/dngsdc/services/mri/), [contact page](https://www.drnhc.com/dngsdc/contact/), and [clinic gallery](https://www.drnhc.com/dngsdc/gallery/). The seven modalities count includes ECHO and TMT separately. MRI strength and CT slice count are described as listed by the clinic, rather than independently certified.

Art direction draws on the editorial approach of [Neko Health](https://www.nekohealth.com/), [Prenuvo](https://prenuvo.com/), and [Ezra](https://ezra.com/). Their services, clinical promises, pricing, and testimonials have not been copied into this clinic’s offer. Photography comes from the clinic site; no generated medical imagery is used.

Accreditations, prices, opening hours, clinician qualifications, portrait identification, package inclusions, report timings, Google rating, review counts, and patient testimonials remain explicitly marked as pending. Package categories are illustrative, not purchasable offers. No clinical achievements, patient statistics, or reviews have been invented. The named clinician appears on the source website; identification of the portrait still requires approval.

Before a public launch, confirm the pending information and photography rights, replace the proposed logo treatment with approved artwork, approve the privacy policy, and connect any real patient service through an approved secure provider. Add the deployment domain, canonical metadata, sitemap, and individual service pages when those destinations are confirmed. The present app provides semantic server-rendered content, page metadata, Open Graph metadata, optimized images, and no fabricated structured ratings.

Google Fonts are bundled by `next/font` during build. A network connection is needed the first time those fonts are fetched.
