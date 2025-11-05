<template>
  <div class="contact-page">
    <h2>Get In Touch</h2>
    <p>We'd love to hear from you! Whether it's for a custom order or just to say hi.</p>

    <div class="contact-methods">
      <h3>Direct Links</h3>
      <p>Click a link below to chat with us directly.</p>

      <a
        href="https://wa.me/1234567890"
        target="_blank"
        class="btn contact-btn whatsapp"
      >
        Chat on WhatsApp
      </a>

      <a
        href="https://m.me/your-facebook-page-username"
        target="_blank"
        class="btn contact-btn messenger"
      >
        Chat on Messenger
      </a>

      <h3>Traditional Contact</h3>
      <p>
        <strong>Phone:</strong> <a href="tel:+1234567890">(123) 456-7890</a>
      </p>
      <p>
        <strong>Email:</strong> <a href="mailto:hello@yourbakery.com">hello@yourbakery.com</a>
      </p>

      </div>
  </div>
</template>

<script setup>
// Simple page, no logic needed
</script>

<style scoped>
.contact-page {
  max-width: 800px;
  margin: 0 auto;
}
.contact-methods {
  margin-top: 30px;
}
.contact-btn {
  display: block;
  margin: 15px 0;
  padding: 15px;
  text-align: center;
  font-size: 18px;
  text-transform: uppercase;
}
.whatsapp {
  background-color: #25D366;
}
.whatsapp:hover {
  background-color: #1EAE53;
}
.messenger {
  background-color: #0078FF;
}
.messenger:hover {
  background-color: #0056B3;
}
</style>
