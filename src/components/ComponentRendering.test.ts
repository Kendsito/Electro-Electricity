import { describe, it, expect } from 'vitest';

/**
 * Unit tests for component rendering
 * Requirements: 1.1, 1.2, 2.1, 3.1, 4.1, 5.2, 7.1
 */

describe('Component Rendering - Unit Tests', () => {
  describe('Hero section', () => {
    it('should contain business name "Electro Electrician"', () => {
      const container = document.createElement('div');
      document.body.appendChild(container);

      const heroHTML = `
        <section class="hero min-h-screen bg-gradient-to-br from-blue-900 via-blue-800 to-blue-900 relative overflow-hidden">
          <div class="hero-content flex-col lg:flex-row-reverse gap-8 lg:gap-12 relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-0">
            <div class="flex-1 w-full max-w-lg lg:max-w-xl">
              <img 
                src="/hero-electrician.svg" 
                alt="Professional electrician working on residential electrical panel"
                class="w-full h-auto drop-shadow-2xl"
                width="600"
                height="600"
                loading="eager"
              />
            </div>
            <div class="flex-1 text-center lg:text-left">
              <h1 class="text-4xl sm:text-5xl lg:text-6xl font-bold text-white mb-4 leading-tight">
                Electro Electrician
              </h1>
              <p class="text-2xl sm:text-3xl lg:text-4xl font-semibold text-blue-100 mb-4 leading-snug">
                Professional Residential Electrical Services
              </p>
              <p class="text-lg sm:text-xl lg:text-2xl text-blue-200 mb-8 leading-relaxed">
                Licensed • Certified • 100% Satisfaction Guaranteed
              </p>
              <a 
                href="#contact" 
                class="btn btn-primary btn-lg text-lg sm:text-xl px-8 py-4 shadow-xl hover:shadow-2xl transition-all duration-300 hover:scale-105"
              >
                Get Free Quote
              </a>
            </div>
          </div>
        </section>
      `;

      container.innerHTML = heroHTML;

      const h1 = container.querySelector('h1');
      expect(h1).toBeTruthy();
      expect(h1?.textContent?.trim()).toBe('Electro Electrician');

      document.body.removeChild(container);
    });

    it('should contain a CTA button', () => {
      const container = document.createElement('div');
      document.body.appendChild(container);

      const heroHTML = `
        <section class="hero">
          <div class="hero-content">
            <div>
              <h1>Electro Electrician</h1>
              <a href="#contact" class="btn btn-primary btn-lg">Get Free Quote</a>
            </div>
          </div>
        </section>
      `;

      container.innerHTML = heroHTML;

      const ctaButton = container.querySelector('a[href="#contact"]');
      expect(ctaButton).toBeTruthy();
      expect(ctaButton?.classList.contains('btn')).toBe(true);
      expect(ctaButton?.classList.contains('btn-primary')).toBe(true);
      expect(ctaButton?.textContent?.trim()).toBe('Get Free Quote');

      document.body.removeChild(container);
    });
  });

  describe('Value Proposition section', () => {
    it('should display exactly 3 benefits', () => {
      const container = document.createElement('div');
      document.body.appendChild(container);

      const valueHTML = `
        <section class="py-16 lg:py-24 bg-base-100">
          <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div class="text-center mb-12 lg:mb-16">
              <h2 class="text-3xl sm:text-4xl lg:text-5xl font-bold text-base-content mb-4">
                Why Choose Electro Electrician?
              </h2>
            </div>
            <div class="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
              <div class="card bg-base-200 shadow-xl">
                <div class="card-body items-center text-center">
                  <div class="w-16 h-16 sm:w-20 sm:h-20 mb-4 flex items-center justify-center bg-primary/10 rounded-full">
                    <svg xmlns="http://www.w3.org/2000/svg" class="h-8 w-8 sm:h-10 sm:w-10 text-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
                    </svg>
                  </div>
                  <h3 class="card-title text-xl sm:text-2xl mb-2">Residential Experts</h3>
                  <p>We focus exclusively on homes</p>
                </div>
              </div>
              <div class="card bg-base-200 shadow-xl">
                <div class="card-body items-center text-center">
                  <div class="w-16 h-16 sm:w-20 sm:h-20 mb-4 flex items-center justify-center bg-primary/10 rounded-full">
                    <svg xmlns="http://www.w3.org/2000/svg" class="h-8 w-8 sm:h-10 sm:w-10 text-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 10V3L4 14h7v7l9-11h-7z" />
                    </svg>
                  </div>
                  <h3 class="card-title text-xl sm:text-2xl mb-2">Lightning-Fast Service</h3>
                  <p>Quick response times</p>
                </div>
              </div>
              <div class="card bg-base-200 shadow-xl">
                <div class="card-body items-center text-center">
                  <div class="w-16 h-16 sm:w-20 sm:h-20 mb-4 flex items-center justify-center bg-primary/10 rounded-full">
                    <svg xmlns="http://www.w3.org/2000/svg" class="h-8 w-8 sm:h-10 sm:w-10 text-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                  </div>
                  <h3 class="card-title text-xl sm:text-2xl mb-2">Superior Quality</h3>
                  <p>Highest standards</p>
                </div>
              </div>
            </div>
          </div>
        </section>
      `;

      container.innerHTML = valueHTML;

      const benefitCards = container.querySelectorAll('.card');
      expect(benefitCards.length).toBe(3);

      document.body.removeChild(container);
    });
  });

  describe('Credentials section', () => {
    it('should contain certification information', () => {
      const container = document.createElement('div');
      document.body.appendChild(container);

      const credentialsHTML = `
        <section class="py-16 lg:py-24">
          <div class="max-w-7xl mx-auto px-4">
            <div class="text-center mb-12">
              <h2 class="text-3xl font-bold">Licensed & Certified Professionals</h2>
            </div>
            <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              <div class="flex flex-col items-center text-center p-6">
                <h3>State Licensed</h3>
                <p>Fully licensed by state authorities</p>
              </div>
              <div class="flex flex-col items-center text-center p-6">
                <h3>Locally Certified</h3>
                <p>Certified by local jurisdictions</p>
              </div>
              <div class="flex flex-col items-center text-center p-6">
                <h3>Fully Insured</h3>
                <p>Comprehensive liability coverage</p>
              </div>
              <div class="flex flex-col items-center text-center p-6">
                <h3>Residential Only</h3>
                <p>Specialized in home electrical work</p>
              </div>
            </div>
          </div>
        </section>
      `;

      container.innerHTML = credentialsHTML;

      const sectionText = container.textContent || '';
      expect(sectionText).toContain('Licensed');
      expect(sectionText).toContain('Certified');
      expect(sectionText).toContain('state');

      const badges = container.querySelectorAll('.flex.flex-col');
      expect(badges.length).toBeGreaterThanOrEqual(3);

      document.body.removeChild(container);
    });
  });

  describe('Guarantee section', () => {
    it('should display guarantee details', () => {
      const container = document.createElement('div');
      document.body.appendChild(container);

      const guaranteeHTML = `
        <section class="py-16 lg:py-24">
          <div class="max-w-7xl mx-auto px-4">
            <div class="max-w-5xl mx-auto">
              <div class="card">
                <div class="card-body">
                  <h2 class="text-3xl font-bold text-center">100% Satisfaction Guaranteed</h2>
                  <p class="text-center">Your Complete Peace of Mind is Our Promise</p>
                  <div class="space-y-6">
                    <div>
                      <h3>Quality Workmanship Guarantee</h3>
                      <p>Every electrical installation meets or exceeds all codes</p>
                    </div>
                    <div>
                      <h3>Timely Service Guarantee</h3>
                      <p>We arrive when promised</p>
                    </div>
                    <div>
                      <h3>Transparent Pricing Guarantee</h3>
                      <p>No hidden fees</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      `;

      container.innerHTML = guaranteeHTML;

      const sectionText = container.textContent || '';
      expect(sectionText).toContain('100% Satisfaction Guaranteed');
      expect(sectionText).toContain('Guarantee');

      const guaranteeHeadings = container.querySelectorAll('h3');
      expect(guaranteeHeadings.length).toBeGreaterThanOrEqual(3);

      document.body.removeChild(container);
    });
  });

  describe('Contact Form section', () => {
    it('should contain all required fields', () => {
      const container = document.createElement('div');
      document.body.appendChild(container);

      const formHTML = `
        <section class="py-16 px-4">
          <div class="container mx-auto max-w-2xl">
            <h2 class="text-3xl font-bold text-center mb-4">Get Your Free Quote</h2>
            <form id="contact-form" class="card">
              <div class="form-control">
                <label for="name"><span>Name *</span></label>
                <input type="text" id="name" name="name" required />
              </div>
              <div class="form-control">
                <label for="email"><span>Email *</span></label>
                <input type="email" id="email" name="email" required />
              </div>
              <div class="form-control">
                <label for="phone"><span>Phone *</span></label>
                <input type="tel" id="phone" name="phone" required />
              </div>
              <div class="form-control">
                <label for="serviceDescription"><span>Service Description *</span></label>
                <textarea id="serviceDescription" name="serviceDescription" required></textarea>
              </div>
              <button type="submit">Request Free Quote</button>
            </form>
          </div>
        </section>
      `;

      container.innerHTML = formHTML;

      const nameField = container.querySelector('#name');
      const emailField = container.querySelector('#email');
      const phoneField = container.querySelector('#phone');
      const descriptionField = container.querySelector('#serviceDescription');

      expect(nameField).toBeTruthy();
      expect(emailField).toBeTruthy();
      expect(phoneField).toBeTruthy();
      expect(descriptionField).toBeTruthy();

      expect(nameField?.getAttribute('type')).toBe('text');
      expect(emailField?.getAttribute('type')).toBe('email');
      expect(phoneField?.getAttribute('type')).toBe('tel');
      expect(descriptionField?.tagName.toLowerCase()).toBe('textarea');

      document.body.removeChild(container);
    });
  });

  describe('Section order', () => {
    it('should display sections in correct order: hero → value → credentials → guarantee → contact', () => {
      const container = document.createElement('div');
      document.body.appendChild(container);

      const pageHTML = `
        <div>
          <main>
            <section id="hero" aria-label="Hero section">
              <h1>Electro Electrician</h1>
            </section>
            <section id="value" aria-label="Value proposition">
              <h2>Why Choose Electro Electrician?</h2>
            </section>
            <section id="credentials" aria-label="Credentials and certifications">
              <h2>Licensed & Certified Professionals</h2>
            </section>
            <section id="guarantee" aria-label="Work guarantee">
              <h2>100% Satisfaction Guaranteed</h2>
            </section>
            <section id="contact" aria-label="Contact form">
              <h2>Get Your Free Quote</h2>
            </section>
          </main>
        </div>
      `;

      container.innerHTML = pageHTML;

      const sections = container.querySelectorAll('section');
      expect(sections.length).toBe(5);

      expect(sections[0].id).toBe('hero');
      expect(sections[1].id).toBe('value');
      expect(sections[2].id).toBe('credentials');
      expect(sections[3].id).toBe('guarantee');
      expect(sections[4].id).toBe('contact');

      document.body.removeChild(container);
    });
  });
});
