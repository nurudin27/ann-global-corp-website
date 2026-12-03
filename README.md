# PT ANN GLOBAL CORP Website

A bilingual (English / Bahasa Indonesia) multi-page company profile website built with Next.js 14, React and Tailwind CSS, prepared for deployment on Vercel.

## Included pages
- Home
- About
- Business Model
- Products (visual product categories)
- Sourcing & Supplier Coordination
- Contact / Inquiry form
- Request a Quotation

## Run locally
1. Install Node.js 18.17+.
2. Extract this folder.
3. Open a terminal in the project folder.
4. Run `npm install`
5. Run `npm run dev`
6. Open http://localhost:3000

## Deploy to Vercel
1. Create a GitHub repository and upload the project files.
2. Sign in to https://vercel.com and choose **Add New → Project**.
3. Import the GitHub repository.
4. Keep the default Next.js build settings and click **Deploy**.
5. In Project Settings → Domains, add `anntglobalcorp.vercel.app` if available.
   Note: Vercel's `*.vercel.app` subdomain is assigned through the Vercel project settings and must be available.

## Important configuration
- Contact email: `annglobalc@gmail.com`
- WhatsApp / phone: `+62 878-8342-5241`
- The inquiry form opens the visitor's email application using a prefilled `mailto:` message. It does not store submissions on a server.
- Product and hero photography currently use remote Unsplash image URLs. Replace these with company-owned product and factory images before production if available.
- The website content reflects the supplied company profile and avoids claiming completed export performance, certifications or supplier relationships.

## Suggested next production upgrades
- Connect a real inquiry backend (Resend, Formspree or CRM endpoint).
- Add the official high-resolution logo and company-owned product photography.
- Add sitemap, robots.txt, analytics and Search Console.
- Confirm legal footer details and final contact information before launch.
