# Califax-Tech Digital Solutions Website

A static, responsive website with separate pages for Home, Services, About, Portfolio, Pricing and Contact. It is built with HTML5, CSS3 and vanilla JavaScript.

## Pages

- `index.html` — Home
- `services.html` — Services, website inclusions and the project process
- `about.html` — About Califax-Tech and company values
- `portfolio.html` — Sample website concepts
- `pricing.html` — Starting prices
- `contact.html` — Contact details and WhatsApp inquiry form
- `Califax-Tech-Logo-Primary.png` — Company logo used in the header and footer on every page
- `Califax-Tech Neon Dashboard Interface-1.png` — Growth dashboard image used in the home page hero
- `Green School Website Concept-4.png`, `Neon Green Restaurant Website Mockup-5.png` and `Neon Green Electronics Store UI Mockup-6.png` — Sample concept images used in the portfolio

## Edit the contact details

Open `config.js` and update `CALIFAX_CONFIG`:

- `whatsappNumber`: the real WhatsApp number in international format, digits only. For example, `256761254896`.
- `emailAddress`: the real business email address.

The values are used by the WhatsApp buttons, floating button, form and footer.

## Preview locally

1. Open this project folder in VS Code.
2. Install the Live Server extension if it is not already installed.
3. Right-click `index.html` and choose **Open with Live Server**.
4. The page will open in your default browser and refresh after saved changes.

You can also open `index.html` directly, but Live Server is recommended.

## Deploy to Netlify

### Drag and drop

1. Sign in to Netlify.
2. Open **Add new project** and choose **Deploy manually**.
3. Drag this project folder into the upload area.
4. Netlify will publish the uploaded files.

### GitHub

1. Push this project to a GitHub repository.
2. In Netlify, choose **Add new project** and then **Import an existing project**.
3. Select the GitHub repository.
4. Leave the build command empty and set the publish directory to `/`.
5. Deploy the site.

## Add a custom domain

1. Buy a domain from a domain registrar.
2. In Netlify, open **Domain management** and add your domain.
3. Follow Netlify's DNS instructions.
4. In every HTML page, replace the placeholder canonical URL and Open Graph URL with the matching final page URL on your domain.
5. Wait for DNS propagation and verify that HTTPS is active.

## Pre-launch checklist

- Replace the placeholder WhatsApp number and email in `config.js`.
- Replace the canonical and Open Graph placeholder URLs in all six HTML pages.
- Working hours are published as Monday–Thursday 8:00 AM–6:00 PM and Friday 8:00 AM–4:30 PM.
- Confirm every navigation link and button works.
- Test the inquiry form and WhatsApp handoff on a phone.
- Replace the Netlify or other hosting default domain with the final domain.
- Check the page on mobile, tablet and desktop.
- Test keyboard navigation and visible focus states.
- Enable `prefers-reduced-motion` and confirm the page remains usable.
- Ask someone to proofread all website copy.
