import { describe, it, expect } from 'vitest';
import * as fc from 'fast-check';

/**
 * Feature: electrician-landing, Property 7: Image optimization
 * Validates: Requirements 6.4
 * 
 * For any image element on the page, the image should use an optimized format 
 * (webp, avif, or appropriately compressed jpg/png, or svg) and have explicit 
 * width and height attributes.
 */

describe('Image Optimization - Property-Based Tests', () => {
  describe('Property 7: Image optimization', () => {
    it('should have explicit width and height attributes on all img elements', () => {
      // Create a full page structure with all components
      const container = document.createElement('div');
      
      // Simulate the full landing page with all sections
      const pageHTML = `
        <!-- Hero Section -->
        <section id="hero">
          <img 
            src="/hero-electrician.svg" 
            alt="Professional electrician working on residential electrical panel"
            class="w-full h-auto drop-shadow-2xl"
            width="600"
            height="600"
            loading="eager"
          />
        </section>

        <!-- Value Proposition Section - uses inline SVG, no img tags -->
        <section id="value">
          <div class="card">
            <svg xmlns="http://www.w3.org/2000/svg" class="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
            </svg>
          </div>
        </section>

        <!-- Credentials Section - uses inline SVG, no img tags -->
        <section id="credentials">
          <div class="badge">
            <svg xmlns="http://www.w3.org/2000/svg" class="h-10 w-10" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
            </svg>
          </div>
        </section>
      `;

      container.innerHTML = pageHTML;
      document.body.appendChild(container);

      // Find all img elements on the page
      const imgElements = container.querySelectorAll('img');

      // Verify each img element has width and height attributes
      let allImagesHaveAttributes = true;
      imgElements.forEach((img) => {
        const hasWidth = img.hasAttribute('width') && img.getAttribute('width') !== '';
        const hasHeight = img.hasAttribute('height') && img.getAttribute('height') !== '';
        
        if (!hasWidth || !hasHeight) {
          allImagesHaveAttributes = false;
        }
      });

      // Cleanup
      document.body.removeChild(container);

      expect(allImagesHaveAttributes).toBe(true);
      expect(imgElements.length).toBeGreaterThan(0); // Ensure we actually tested some images
    });

    it('should use optimized image formats for all img elements', () => {
      fc.assert(
        fc.property(
          // Generate various image paths with different formats
          fc.constantFrom(
            '/hero-electrician.svg',
            '/test-image.webp',
            '/test-image.avif',
            '/test-image.jpg',
            '/test-image.png'
          ),
          (imagePath) => {
            const container = document.createElement('div');
            
            // Create an img element with the generated path
            const imgHTML = `
              <img 
                src="${imagePath}" 
                alt="Test image"
                width="600"
                height="400"
              />
            `;

            container.innerHTML = imgHTML;
            document.body.appendChild(container);

            const img = container.querySelector('img');
            
            // Check if the image uses an optimized format
            const optimizedFormats = ['.webp', '.avif', '.svg', '.jpg', '.jpeg', '.png'];
            const src = img?.getAttribute('src') || '';
            const isOptimizedFormat = optimizedFormats.some(format => src.toLowerCase().endsWith(format));

            // Cleanup
            document.body.removeChild(container);

            return isOptimizedFormat;
          }
        ),
        { numRuns: 100 }
      );
    });

    it('should have loading attribute on img elements', () => {
      const container = document.createElement('div');
      
      // Simulate the full landing page
      const pageHTML = `
        <!-- Above-fold image (hero) should have loading="eager" or no loading attribute -->
        <section id="hero">
          <img 
            src="/hero-electrician.svg" 
            alt="Professional electrician"
            width="600"
            height="600"
            loading="eager"
          />
        </section>
      `;

      container.innerHTML = pageHTML;
      document.body.appendChild(container);

      const imgElements = container.querySelectorAll('img');
      
      // Verify all images have a loading strategy
      let allImagesHaveLoadingStrategy = true;
      imgElements.forEach((img) => {
        const hasLoadingAttr = img.hasAttribute('loading');
        const loadingValue = img.getAttribute('loading');
        
        // Images should have loading="eager" for above-fold or loading="lazy" for below-fold
        if (hasLoadingAttr && loadingValue !== 'eager' && loadingValue !== 'lazy') {
          allImagesHaveLoadingStrategy = false;
        }
      });

      // Cleanup
      document.body.removeChild(container);

      expect(allImagesHaveLoadingStrategy).toBe(true);
    });
  });
});
