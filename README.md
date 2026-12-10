# Achyu Group website

The website for the Achyu group of businesses. Built with Next.js 16, React 19,
Tailwind CSS 4 and a handful of Radix UI primitives.

## How the site is laid out

The whole site is **one continuous page** at `/`, so visitors never jump between separate pages:

1. **Hero**: a full-screen slideshow (safari, stays, celebrations, photo shoots)
2. **Two worlds**: image panels for Achyu Ranthambore and Achyu Events
3. **Chapter 01, Achyu Ranthambore**: services, safari guide, how booking works, and the safari + hotel booking form (`#book`)
4. **Chapter 02, Achyu Events**: what we plan, how we work, gallery, availability, and the consultation form (`#consult`)
5. **Contact**: phone, WhatsApp, email, address and a map

The nav highlights the business you're currently scrolling through. The old `/events` and
`/ranthambore` URLs redirect to their chapters (`/#events`, `/#ranthambore`).

| API route | Purpose |
|---|---|
| `/api/booking` | Emails Ranthambore booking requests |
| `/api/consultation` | Emails Events consultation requests |

## Contact details

Phone, email, address and WhatsApp live in **`src/lib/contact.ts`**.

## Email (forms → inbox)

Both forms send email through [Resend](https://resend.com).

1. Create a free Resend account and an API key.
2. Copy `.env.example` to `.env.local` and set `RESEND_API_KEY`.
3. In production, set the same variables in your host (e.g. Vercel → Settings → Environment Variables).

| Variable | Purpose |
|---|---|
| `RESEND_API_KEY` | Required in production. |
| `MAIL_TO` | Inbox that receives enquiries (default `kasanasawariya@gmail.com`). |
| `MAIL_FROM` | Sender. If you leave it empty, Resend's test sender `onboarding@resend.dev` is used. That sender **only delivers to the email the Resend account was created with**, so either sign up to Resend with the `MAIL_TO` address, or verify your own domain in Resend and set `MAIL_FROM` to an address on it. |

Each email has **Reply-To** set to the guest's address, so you can hit Reply to answer them.
Without `RESEND_API_KEY`, `npm run dev` prints the email to the terminal instead of sending it.
In production it returns an error, so a missing key never silently drops a booking.

## Photos

All images are set in **`src/components/site/images.ts`**. They're currently free Unsplash photos.
To use the client's own, put files in `public/photos/` and replace the URLs with `/photos/your-file.jpg`.

## Run it locally

```bash
npm install
npm run dev
```

Then open http://localhost:3000.

## Build for production

```bash
npm run build
npm run start
```

## Project structure

```
src/
  app/
    page.tsx                  # the single landing page (assembles every section)
    api/booking/route.ts      # Ranthambore booking -> email
    api/consultation/route.ts # Events consultation -> email
    layout.tsx, globals.css
  components/
    group/                    # hero slideshow, business panels, chapter opener, contact
    ranthambore/              # Ranthambore chapter body + booking form
    site/                     # nav, footer, Events sections, images, WhatsApp button
    ui/                       # shadcn/ui primitives
  lib/
    contact.ts                # contact details
    mail.ts                   # Resend email helper
```
