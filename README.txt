SAPPHIRE NEXGEN AI WEBSITE
==========================

Files
-----
index.html          Home page
products.html       Sapphire AI product suite
solutions.html      AI solutions
services.html       Software, IT, cloud, data and consulting services
industries.html     Industry solutions
about.html          Company overview
contact.html        Enquiry form (opens WhatsApp)
privacy.html        Starter privacy policy
assets/style.css    Responsive design and visual styling
assets/main.js      Navigation and enquiry interactions
assets/config.js    Business contact settings
assets/logo.webp    Cropped version of supplied SNG logo
assets/sng-logo-original.webp  Original uploaded logo

IMPORTANT: CONFIGURE BEFORE PUBLISHING
--------------------------------------
1. Open assets/config.js.
2. Set whatsappNumber to your WhatsApp Business number with country code, digits only.
   Example format for India: 91XXXXXXXXXX
3. Set email to your official business email address.
4. Save and upload the complete SapphireNexGenAI folder.

CONTACT FORM BEHAVIOUR
----------------------
The contact form validates the required fields and prepares a WhatsApp message.
The visitor reviews and sends the message from WhatsApp. This version does not
store enquiries in a CRM or database and does not silently transmit form data.

DEPLOYMENT: CLOUDFLARE PAGES DIRECT UPLOAD
------------------------------------------
1. Extract the ZIP file.
2. Upload the complete folder contents (not just index.html) to Cloudflare Pages
   using Direct Upload.
3. Keep the assets folder alongside the HTML pages.
4. Configure the custom domain in Cloudflare Pages if it is not already connected.

NOTES
-----
- Static HTML/CSS/JavaScript. No build step or package installation is required.
- Google Fonts are loaded from Google Fonts; system fallbacks are included.
- Voice AI is presented as a product page/marketing page. The live voice demo,
  telephony, OpenAI API and server-side components are a separate implementation.
- Privacy policy is a starter template and should be reviewed against the actual
  production tools and data practices before launch.
