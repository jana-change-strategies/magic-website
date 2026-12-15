import React from 'react';
import { Header } from '../components/layout/Header';
import { Footer } from '../components/layout/Footer';
import '../styles/global.css';
import '../styles/sections.css';
import '../styles/legal.css';

export function Privacy() {
  return (
    <>
      <Header transparentOnTop={false} />
      <section className="legal-page page-offset">
        <div className="container-narrow">
          <h1>privacy policy</h1>
          <div className="body-copy">
            <p>When you fill out a form on this site — to place an order or make a wholesale inquiry — we collect what you enter: your name, email, and any other details the form asks for (location, quantity, message, etc.).</p>
            <p>That information is sent to us through Formspree, a third-party service that handles form submissions. We use it only to respond to your inquiry or order — we don't sell it, share it with anyone else, or use it for marketing without your permission.</p>
            <p>To understand how visitors use this site and to measure our ads, we use Google Tag Manager, Google Analytics, Microsoft Clarity, Google Ads and Meta (Facebook/Instagram) tracking. These services set cookies and collect usage data such as pages visited, device and browser information, and approximate location. When you send a form, we pass your email address to Google Ads and Meta in hashed form so they can attribute the request to an ad; they don't receive the rest of your message.</p>
            <p>If you'd like your information deleted, email <a href="mailto:hello@magicsurf.co">hello@magicsurf.co</a> and we'll take care of it.</p>
          </div>
        </div>
      </section>
      <Footer />
    </>
  );
}
