# Ebeneza Tech Solutions Ltd — Website

A responsive, multi-page static company website built with **HTML5, CSS3 and vanilla JavaScript**.

## Pages

- `index.html` — Homepage, service overview, project showcase, pricing, project workflow and conversion sections.
- `services.html` — Detailed services.
- `solutions.html` — Industry solutions.
- `work.html` — Selected portfolio applications and live demo links.
- `pricing.html` — Website packages, maintenance options, FAQs and project brief builder.
- `about.html` — Company approach, founder profile and workflow.
- `blog.html` — Insights landing page.
- `contact.html` — Enquiry and consultation request forms.

## Run locally

Open the folder in VS Code and use the **Live Server** extension, or run any local static server from this directory. For example:

```bash
npx serve .
```

Then open the local URL shown by the server.

## Customisation before launch

1. Confirm the final logo and brand guidelines.
2. Replace the illustrative stock photos with approved company/team/project photography.
3. Review all company details, claims, contact information and social links.
4. Confirm the indicative UGX 500,000 and UGX 1,200,000 package starting prices or replace them with approved prices.
5. Add genuine client testimonials only after receiving permission and confirming the wording.
6. Connect the newsletter form to a mailing-list provider.
7. Connect a production backend or form service if you need server-side enquiry storage, file uploads, automated email notifications or CRM integration.
8. Configure analytics, cookie/privacy notices where required, domain, hosting and SSL.

## Forms and interactions

- Mobile navigation and dropdown menus are handled by `assets/js/main.js`.
- Contact, quote, website-audit request and consultation forms prepare a WhatsApp message to `+256 774 185 964`. Visitors review and send the message themselves.
- The website health-check form requests a human review; it does **not** run an automated scan.
- The project brief builder collects requirements and sends them to WhatsApp; it does **not** generate a binding price.
- Newsletter submission currently shows a front-end notice only. Connect a mailing-list service to collect subscriptions.

## Images and fonts

The current design uses remote images from Unsplash and Google Fonts. Replace them with locally licensed/owned assets for a fully self-hosted deployment. An internet connection is required for these remote assets to load.

## Technical notes

- No framework, build step or package installation is required.
- All pages share a consistent design system in `assets/css/styles.css`.
- Shared navigation, forms, dropdowns, accordions and back-to-top interactions are in `assets/js/main.js`.
- The live portfolio project links point to the deployed showcase applications supplied for this build. Their deployed capabilities may differ from a fully configured production system.
