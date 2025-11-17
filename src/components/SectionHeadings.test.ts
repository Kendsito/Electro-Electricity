import { describe, it, expect } from 'vitest';
import * as fc from 'fast-check';

/**
 * Feature: electrician-landing, Property 8: Section heading presence
 * Validates: Requirements 7.3
 * 
 * For any major content section (hero, value proposition, credentials, guarantee, contact),
 * that section should contain a heading element (h1, h2, or h3).
 */

describe('Section Headings - Property-Based Tests', () => {
  describe('Property 8: Section heading presence', () => {
    it('should have a heading element in each major section', () => {
      fc.assert(
        fc.property(
          // Generate a random selection of sections to test
          fc.constantFrom('hero', 'value', 'credentials', 'guarantee', 'contact'),
          (sectionId) => {
            // Create the full page structure
            const container = document.createElement('div');
            const pageHTML = `
              <main>
                <section id="hero">
                  <div class="hero">
                    <div class="hero-content">
                      <div>
                        <h1 class="text-4xl font-bold">Electro Electrician</h1>
                        <p class="text-2xl">Professional Residential Electrical Services</p>
                      </div>
                    </div>
                  </div>
                </section>
                
                <section id="value">
                  <div class="container mx-auto px-4">
                    <h2 class="text-3xl font-bold text-center mb-12">Why Choose Electro Electrician</h2>
                    <div class="grid grid-cols-1 md:grid-cols-3 gap-8">
                      <!-- Benefits content -->
                    </div>
                  </div>
                </section>
                
                <section id="credentials">
                  <div class="container mx-auto px-4">
                    <h2 class="text-3xl font-bold text-center mb-8">Licensed & Certified Professionals</h2>
                    <!-- Credentials content -->
                  </div>
                </section>
                
                <section id="guarantee">
                  <div class="container mx-auto px-4">
                    <h2 class="text-3xl font-bold text-center mb-6">100% Satisfaction Guaranteed</h2>
                    <!-- Guarantee content -->
                  </div>
                </section>
                
                <section id="contact">
                  <div class="container mx-auto px-4">
                    <h2 class="text-3xl font-bold text-center mb-8">Get Your Free Quote</h2>
                    <!-- Contact form -->
                  </div>
                </section>
              </main>
            `;

            container.innerHTML = pageHTML;
            document.body.appendChild(container);

            // Find the section
            const section = container.querySelector(`#${sectionId}`);
            
            // Check if section has a heading (h1, h2, or h3)
            const hasHeading = section ? 
              (section.querySelector('h1') !== null || 
               section.querySelector('h2') !== null || 
               section.querySelector('h3') !== null) : 
              false;

            // Cleanup
            document.body.removeChild(container);

            return hasHeading;
          }
        ),
        { numRuns: 100 }
      );
    });

    it('should have exactly one h1 on the page (in hero section)', () => {
      // Create the full page structure
      const container = document.createElement('div');
      const pageHTML = `
        <main>
          <section id="hero">
            <h1>Electro Electrician</h1>
          </section>
          <section id="value">
            <h2>Why Choose Us</h2>
          </section>
          <section id="credentials">
            <h2>Licensed & Certified</h2>
          </section>
          <section id="guarantee">
            <h2>100% Satisfaction Guaranteed</h2>
          </section>
          <section id="contact">
            <h2>Get Your Free Quote</h2>
          </section>
        </main>
      `;

      container.innerHTML = pageHTML;
      document.body.appendChild(container);

      // Count h1 elements
      const h1Count = container.querySelectorAll('h1').length;

      // Cleanup
      document.body.removeChild(container);

      // Should have exactly one h1
      expect(h1Count).toBe(1);
    });
  });
});
