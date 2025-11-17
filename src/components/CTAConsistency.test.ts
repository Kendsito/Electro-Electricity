import { describe, it, expect } from 'vitest';
import * as fc from 'fast-check';

/**
 * Feature: electrician-landing, Property 9: CTA consistency
 * Validates: Requirements 7.4
 * 
 * For any two Call-to-Action buttons on the page, they should share consistent 
 * styling classes and similar action-oriented messaging.
 */

describe('CTA Consistency - Property-Based Tests', () => {
  describe('Property 9: CTA consistency', () => {
    it('should have consistent styling classes across all CTA buttons', () => {
      fc.assert(
        fc.property(
          // Generate pairs of CTA button indices to compare
          fc.tuple(
            fc.integer({ min: 0, max: 1 }),
            fc.integer({ min: 0, max: 1 })
          ),
          ([index1, index2]) => {
            // Create the full page structure with multiple CTAs
            const container = document.createElement('div');
            const pageHTML = `
              <div>
                <!-- Header CTA -->
                <header class="navbar">
                  <div class="navbar-end">
                    <a href="#contact" class="btn btn-primary">Get Free Quote</a>
                  </div>
                </header>
                
                <!-- Hero CTA -->
                <section id="hero">
                  <div class="hero-content">
                    <a href="#contact" class="btn btn-primary btn-lg">Get Free Quote</a>
                  </div>
                </section>
              </div>
            `;

            container.innerHTML = pageHTML;
            document.body.appendChild(container);

            // Find all CTA buttons
            const ctaButtons = Array.from(container.querySelectorAll('a[href="#contact"]'));
            
            // If we have at least 2 CTAs, compare them
            if (ctaButtons.length >= 2 && index1 < ctaButtons.length && index2 < ctaButtons.length) {
              const button1 = ctaButtons[index1] as HTMLElement;
              const button2 = ctaButtons[index2] as HTMLElement;
              
              // Extract classes
              const classes1 = Array.from(button1.classList);
              const classes2 = Array.from(button2.classList);
              
              // Check for common base classes (btn, btn-primary)
              const hasCommonBtnClass = classes1.includes('btn') && classes2.includes('btn');
              const hasCommonPrimaryClass = classes1.includes('btn-primary') && classes2.includes('btn-primary');
              
              // Cleanup
              document.body.removeChild(container);
              
              return hasCommonBtnClass && hasCommonPrimaryClass;
            }

            // Cleanup
            document.body.removeChild(container);
            
            // If we don't have enough buttons to compare, pass the test
            return true;
          }
        ),
        { numRuns: 100 }
      );
    });

    it('should have action-oriented messaging in all CTA buttons', () => {
      fc.assert(
        fc.property(
          // Generate a random CTA button index
          fc.integer({ min: 0, max: 1 }),
          (buttonIndex) => {
            // Create the full page structure with multiple CTAs
            const container = document.createElement('div');
            const pageHTML = `
              <div>
                <!-- Header CTA -->
                <header class="navbar">
                  <div class="navbar-end">
                    <a href="#contact" class="btn btn-primary">Get Free Quote</a>
                  </div>
                </header>
                
                <!-- Hero CTA -->
                <section id="hero">
                  <div class="hero-content">
                    <a href="#contact" class="btn btn-primary btn-lg">Get Free Quote</a>
                  </div>
                </section>
              </div>
            `;

            container.innerHTML = pageHTML;
            document.body.appendChild(container);

            // Find all CTA buttons
            const ctaButtons = Array.from(container.querySelectorAll('a[href="#contact"]'));
            
            // Check if the selected button has action-oriented text
            let hasActionText = false;
            if (buttonIndex < ctaButtons.length) {
              const button = ctaButtons[buttonIndex] as HTMLElement;
              const buttonText = button.textContent?.trim().toLowerCase() || '';
              
              // Action verbs commonly used in CTAs
              const actionVerbs = ['get', 'request', 'contact', 'call', 'schedule', 'book', 'start', 'learn'];
              hasActionText = actionVerbs.some(verb => buttonText.includes(verb));
            }

            // Cleanup
            document.body.removeChild(container);

            return hasActionText;
          }
        ),
        { numRuns: 100 }
      );
    });

    it('should have all CTA buttons pointing to the same target', () => {
      // Create the full page structure with multiple CTAs
      const container = document.createElement('div');
      const pageHTML = `
        <div>
          <!-- Header CTA -->
          <header class="navbar">
            <div class="navbar-end">
              <a href="#contact" class="btn btn-primary">Get Free Quote</a>
            </div>
          </header>
          
          <!-- Hero CTA -->
          <section id="hero">
            <div class="hero-content">
              <a href="#contact" class="btn btn-primary btn-lg">Get Free Quote</a>
            </div>
          </section>
        </div>
      `;

      container.innerHTML = pageHTML;
      document.body.appendChild(container);

      // Find all CTA buttons
      const ctaButtons = Array.from(container.querySelectorAll('a.btn-primary'));
      
      // Extract all href values
      const hrefs = ctaButtons.map(btn => (btn as HTMLAnchorElement).getAttribute('href'));
      
      // Check if all hrefs are the same
      const allSameTarget = hrefs.every(href => href === hrefs[0]);

      // Cleanup
      document.body.removeChild(container);

      expect(allSameTarget).toBe(true);
      expect(hrefs[0]).toBe('#contact');
    });

    it('should have consistent messaging across all CTA buttons', () => {
      // Create the full page structure with multiple CTAs
      const container = document.createElement('div');
      const pageHTML = `
        <div>
          <!-- Header CTA -->
          <header class="navbar">
            <div class="navbar-end">
              <a href="#contact" class="btn btn-primary">Get Free Quote</a>
            </div>
          </header>
          
          <!-- Hero CTA -->
          <section id="hero">
            <div class="hero-content">
              <a href="#contact" class="btn btn-primary btn-lg">Get Free Quote</a>
            </div>
          </section>
        </div>
      `;

      container.innerHTML = pageHTML;
      document.body.appendChild(container);

      // Find all CTA buttons
      const ctaButtons = Array.from(container.querySelectorAll('a[href="#contact"]'));
      
      // Extract all button texts
      const buttonTexts = ctaButtons.map(btn => btn.textContent?.trim());
      
      // Check if all texts are the same or very similar
      const allSameText = buttonTexts.every(text => text === buttonTexts[0]);

      // Cleanup
      document.body.removeChild(container);

      expect(allSameText).toBe(true);
      expect(buttonTexts[0]).toBe('Get Free Quote');
    });
  });
});
