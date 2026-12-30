(() => {
  const config = window.SAPPHIRE_CONFIG || {};
  const $ = (s, root = document) => root.querySelector(s);
  const menu = $('.menu-toggle');
  const nav = $('.nav');
  if (menu && nav) menu.addEventListener('click', () => {
    const open = nav.classList.toggle('open');
    menu.setAttribute('aria-expanded', String(open));
    menu.textContent = open ? '✕' : '☰';
  });
  const year = $('#year'); if (year) year.textContent = new Date().getFullYear();
  const footer = $('[data-site-footer]');
  if (footer) footer.innerHTML = `<footer class="footer"><div class="container footer-main"><div class="footer-brand"><img src="assets/logo.webp" alt="Sapphire NexGen AI"><p>Intelligent Solutions. Smarter Businesses.</p><span>AI • IT Solutions • Digital Transformation</span></div><div><h4>Explore</h4><a href="products.html">AI Products</a><a href="solutions.html">AI Solutions</a><a href="services.html">Services</a><a href="industries.html">Industries</a></div><div><h4>Company</h4><a href="about.html">About Us</a><a href="contact.html">Contact</a><a href="privacy.html">Privacy Policy</a></div><div><h4>Start a Conversation</h4><p>Have a project or an idea in mind?</p><a class="footer-contact" href="contact.html">Get in touch ↗</a></div></div><div class="container footer-bottom"><span>© ${new Date().getFullYear()} Sapphire NexGen AI. All rights reserved.</span><span>Intelligent Solutions. Smarter Businesses.</span></div></footer>`;
  const wa = config.whatsappNumber ? `https://wa.me/${String(config.whatsappNumber).replace(/\D/g, '')}` : '';
  const waLink = $('#contact-whatsapp');
  if (waLink && wa) { waLink.href = wa; waLink.textContent = 'Message us on WhatsApp ↗'; waLink.target = '_blank'; waLink.rel = 'noopener'; }
  const email = $('#contact-email');
  if (email && config.email) email.innerHTML = `<a href="mailto:${config.email}">${config.email}</a>`;
  const form = $('#enquiry-form');
  if (form) {
    const params = new URLSearchParams(location.search); const product = params.get('product');
    if (product && $('#interest')) { const match = [...$('#interest').options].find(o => o.text.toLowerCase().includes(product.toLowerCase().split(' ')[0])); if (match) $('#interest').value = match.value; }
    form.addEventListener('submit', e => {
      e.preventDefault();
      const status = $('#form-status');
      if (!config.whatsappNumber) { status.textContent = 'Please add your WhatsApp number in assets/config.js before using the enquiry form.'; status.className = 'form-status error'; return; }
      const data = new FormData(form);
      const message = `Hello Sapphire NexGen AI,\n\nI would like to make an enquiry.\nName: ${data.get('name')}\nEmail: ${data.get('email')}\nPhone: ${data.get('phone') || 'Not provided'}\nArea of interest: ${data.get('interest') || 'Not specified'}\nRequirement: ${data.get('message')}`;
      const url = `https://wa.me/${String(config.whatsappNumber).replace(/\D/g, '')}?text=${encodeURIComponent(message)}`;
      window.open(url, '_blank', 'noopener');
      status.textContent = 'Your message is ready in WhatsApp. Review it and press Send.'; status.className = 'form-status success';
    });
  }
})();
