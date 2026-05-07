import React from 'react';

// Contact page - contact information and form
const Contact = () => {
  return (
    <div className="page contact-page">
      <h2>Contact Us</h2>
      <p>This is the Contact page. Add your contact information here.</p>
      <section>
        <h3>Get in Touch</h3>
        <form>
          <input type="email" placeholder="Your email" />
          <textarea placeholder="Your message"></textarea>
          <button type="submit">Submit</button>
        </form>
      </section>
    </div>
  );
};

export default Contact;
