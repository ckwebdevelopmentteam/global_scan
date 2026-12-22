# Content review — 22 December 2026

These changes are local only. No push or deployment was requested.

## Sources checked

- Clinic overview: https://www.drnhc.com/dngsdc/
- Clinic service directory: https://www.drnhc.com/dngsdc/services/
- TMT: https://www.drnhc.com/dngsdc/services/treadmill-test-tmt/
- MRI: https://www.drnhc.com/dngsdc/services/mri/
- About: https://www.drnhc.com/dngsdc/about-us/
- Contact: https://www.drnhc.com/dngsdc/contact/

The clinic publishes 1.5 Tesla MRI, 128-slice CT, ultrasound, mammography,
echocardiography, digital X-ray and TMT. TMT is intentionally omitted from the catalogue, footer and enquiry forms
following the client’s removal request. The six-service radial explorer and hero
grid remain intact. Technical specifications are clinic-published, not independently certified.

The contact page publishes “24/7 Service”. The location panel reproduces that
service-hours statement and asks patients to confirm examination availability.
This does not promise every modality or doctor is available at every hour.
The booking form collects preferred dates/times only. The old unsupported Sunday
closure and 9 AM–4:30 PM schedule have been removed.

## Approval still required

- **Doctor profiles:** approve each name, title, credentials, registration,
  speciality, professional experience and matching portrait. Existing incomplete
  profiles are hidden on the homepage and About page, and omitted from the
  booking preference list. The team photograph and contact CTA remain visible.
- **Interventional procedures:** supply the procedures actually offered at the
  Malappuram centre, their categories, descriptions and enquiry destinations.
  The related interventional clinic's published procedures refer to a different
  location and have not been copied into Global Scans' offer. The existing row
  layout is retained, showing a referral enquiry until approved categories exist.
- **Patient reviews:** obtain genuine reviews and consent for names/media.
  Testimonials are hidden entirely while no approved reviews exist.
- **Preparation and reports:** approve examination-specific instructions,
  turnaround times and report delivery methods. Current FAQs direct patients to
  the clinic rather than invent fasting rules, medicine changes or collection times.
- **Service hours and access:** confirm modality-specific appointment schedules,
  parking and accessibility. Parking claims are omitted. The contact phone and
  directions remain available.
- **Prices:** provide approved examination charges and inclusions. No prices are
  fabricated; pricing enquiries open the existing dialogue with phone/email routes.
- **Media:** the three showcase videos are labelled illustrative. The user-supplied
  ultrasound clip remains video 2. Confirm rights and replace with genuine centre
  footage when available; imagery is not evidence of equipment or procedures.
- **Privacy:** the existing privacy dialogue is preserved; clinic sign-off on the
  policy, data handling and any future report portal remains outstanding.

## Publishing approved content

Populate the typed arrays in `src/lib/content-approvals.ts` only after approval.
Doctor records require experience and portrait identification as well as clinical
credentials. Testimonials require approved patient attribution and media. Procedure
records require a meaningful destination. Empty collections never render preview
profiles, invented procedures or placeholder reviews.

## Scope and design

Updated the existing homepage components in place. Preserved the white/gold
palette, typography, responsive rules, button animations, radial explorer, timeline,
video transitions, booking/WhatsApp integration, email enquiries and map controls.
Removed developer credits and duplicate footer links. Footer services now link to
the full catalogue; patient assistance and privacy remain available. SEO metadata
was preserved as requested, including legacy “First Complete” text in metadata;
unsupported “first” copy was removed from the visible About heading.

## Subsequent client adjustments

- Removed the final CTA panels from About and Facility; the Services panel remains.
- Standardised navbar, logo and booking-button sizes across all routes using the
  homepage masthead, including the tablet/mobile and scrolled states.
