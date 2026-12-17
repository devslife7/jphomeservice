# JP Home Services

JP Home Services is a website built using Next.js, designed specifically for a construction company. The website showcases the company's services, allows users to leave reviews and comments, and provides an admin panel to manage the app's content after login. Additionally, users can contact the company using the contact form functionality.

## Table of Contents

- [About](#about)
- [Features](#features)
- [Installation](#installation)
- [Contact form protection](#contact-form-protection)
- [Usage](#usage)
- [Admin Panel](#admin-panel)
- [Contact](#contact)
- [License](#license)

## About

JP Home Services's primary goal is to present the services offered by the construction company in an accessible and user-friendly manner. The platform enables clients to review and comment on their experiences, fostering interaction and feedback. The admin panel empowers authorized users to manage the app's content efficiently.

## Features

- **Service Display:** A section dedicated to showcasing the various services provided by the construction company.
- **User Reviews and Comments:** Users can leave reviews and comments about their experiences with the company's services.
- **Admin Content Management:** Authorized admin users can log in to manage and update the app's content.
- **Contact Form:** Users can reach out to the company using the contact form functionality.

## Installation

To install and run the project locally, follow these steps:

1. Clone the repository: `git clone <repository_url>`
2. Install dependencies: `npm install`
3. Start the Next.js server: `npm run dev`

## Contact form protection

The homepage and `/contact` use the same Cloudflare Turnstile widget. The API verifies each token with Cloudflare before sending through Resend.

### Production

1. In [Cloudflare Turnstile](https://dash.cloudflare.com/?to=/:account/turnstile), create a **Managed** widget for `jphomeservice.org` (covers `www` too). Choose **Rest of World** and leave pre-clearance off.
2. In [Vercel environment variables](https://vercel.com/devslife7s-projects/jphomeservice/settings/environment-variables), set `NEXT_PUBLIC_TURNSTILE_SITE_KEY` to the sitekey and `TURNSTILE_SECRET_KEY` to the secret key for **Production**. Keep the secret server-side.
3. Deploy the updated code after setting the keys. Next.js embeds the public sitekey at build time. Check the form on both pages at the live domain.

Without a sitekey the production form displays a phone link. Without a valid secret the API refuses delivery. The API accepts the `contact` action only from `jphomeservice.org` and `www.jphomeservice.org`. If the domain changes, update both the widget and `lib/turnstile.ts`.

### Local testing

Leave both Turnstile variables unset for `npm run dev` to use [Cloudflare's test keys](https://developers.cloudflare.com/turnstile/troubleshooting/testing/). They provide no bot protection. Local submissions can still send real email if Resend is configured. To disable delivery for a local check, use `RESEND_API_KEY='' npm run dev`.

Run `node --test tests/turnstile.test.mjs` with Node.js 24 to test server verification without sending email or contacting Cloudflare.

## Usage

Once the server is running, access the website through your web browser. Navigate through the different sections to view services, leave reviews, and use the contact form to get in touch with the company.
