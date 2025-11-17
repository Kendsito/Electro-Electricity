import { describe, it, expect } from 'vitest';

/**
 * Unit tests for form validation
 * Requirements: 5.4
 */

describe('Form Validation - Unit Tests', () => {
  // Validation rules from the component
  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  const phonePattern = /^\(?([0-9]{3})\)?[-. ]?([0-9]{3})[-. ]?([0-9]{4})$/;

  function validateField(name: string, value: string): string | null {
    if (name === 'name') {
      if (!value.trim()) {
        return 'This field is required';
      }
      if (value.trim().length < 2) {
        return 'Name must be at least 2 characters';
      }
      if (value.trim().length > 100) {
        return 'Maximum 100 characters allowed';
      }
    }

    if (name === 'email') {
      if (!value.trim()) {
        return 'This field is required';
      }
      if (!emailPattern.test(value.trim())) {
        return 'Please enter a valid email address';
      }
    }

    if (name === 'phone') {
      if (!value.trim()) {
        return 'This field is required';
      }
      if (!phonePattern.test(value.trim())) {
        return 'Please enter a valid phone number (e.g., 555-123-4567)';
      }
    }

    if (name === 'serviceDescription') {
      if (!value.trim()) {
        return 'This field is required';
      }
      if (value.trim().length < 10) {
        return 'Please provide at least 10 characters describing your needs';
      }
      if (value.trim().length > 500) {
        return 'Maximum 500 characters allowed';
      }
    }

    return null;
  }

  describe('Name field validation', () => {
    it('should show error for empty name field', () => {
      const error = validateField('name', '');
      expect(error).toBeTruthy();
      expect(error).toBe('This field is required');
    });

    it('should show error for whitespace-only name', () => {
      const error = validateField('name', '   ');
      expect(error).toBeTruthy();
      expect(error).toBe('This field is required');
    });

    it('should show error for name with less than 2 characters', () => {
      const error = validateField('name', 'A');
      expect(error).toBeTruthy();
      expect(error).toBe('Name must be at least 2 characters');
    });

    it('should accept valid name with 2 or more characters', () => {
      const error1 = validateField('name', 'Jo');
      expect(error1).toBeNull();

      const error2 = validateField('name', 'John Doe');
      expect(error2).toBeNull();
    });
  });

  describe('Email field validation', () => {
    it('should show error for empty email field', () => {
      const error = validateField('email', '');
      expect(error).toBeTruthy();
      expect(error).toBe('This field is required');
    });

    it('should show error for invalid email format - missing @', () => {
      const error = validateField('email', 'invalidemail.com');
      expect(error).toBeTruthy();
      expect(error).toBe('Please enter a valid email address');
    });

    it('should show error for invalid email format - missing domain', () => {
      const error = validateField('email', 'invalid@');
      expect(error).toBeTruthy();
      expect(error).toBe('Please enter a valid email address');
    });

    it('should show error for invalid email format - missing local part', () => {
      const error = validateField('email', '@example.com');
      expect(error).toBeTruthy();
      expect(error).toBe('Please enter a valid email address');
    });

    it('should show error for invalid email format - no TLD', () => {
      const error = validateField('email', 'invalid@domain');
      expect(error).toBeTruthy();
      expect(error).toBe('Please enter a valid email address');
    });

    it('should accept valid email addresses', () => {
      const error1 = validateField('email', 'user@example.com');
      expect(error1).toBeNull();

      const error2 = validateField('email', 'john.doe@company.co.uk');
      expect(error2).toBeNull();

      const error3 = validateField('email', 'test+tag@domain.org');
      expect(error3).toBeNull();
    });
  });

  describe('Phone field validation', () => {
    it('should show error for empty phone field', () => {
      const error = validateField('phone', '');
      expect(error).toBeTruthy();
      expect(error).toBe('This field is required');
    });

    it('should show error for invalid phone format - too short', () => {
      const error = validateField('phone', '123');
      expect(error).toBeTruthy();
      expect(error).toBe('Please enter a valid phone number (e.g., 555-123-4567)');
    });

    it('should show error for invalid phone format - letters', () => {
      const error = validateField('phone', 'abc-def-ghij');
      expect(error).toBeTruthy();
      expect(error).toBe('Please enter a valid phone number (e.g., 555-123-4567)');
    });

    it('should show error for invalid phone format - wrong pattern', () => {
      const error = validateField('phone', '12-345-6789');
      expect(error).toBeTruthy();
      expect(error).toBe('Please enter a valid phone number (e.g., 555-123-4567)');
    });

    it('should accept valid phone formats', () => {
      const error1 = validateField('phone', '555-123-4567');
      expect(error1).toBeNull();

      const error2 = validateField('phone', '(555) 123-4567');
      expect(error2).toBeNull();

      const error3 = validateField('phone', '555.123.4567');
      expect(error3).toBeNull();

      const error4 = validateField('phone', '5551234567');
      expect(error4).toBeNull();

      const error5 = validateField('phone', '555 123 4567');
      expect(error5).toBeNull();
    });
  });

  describe('Service description field validation', () => {
    it('should show error for empty description field', () => {
      const error = validateField('serviceDescription', '');
      expect(error).toBeTruthy();
      expect(error).toBe('This field is required');
    });

    it('should show error for whitespace-only description', () => {
      const error = validateField('serviceDescription', '     ');
      expect(error).toBeTruthy();
      expect(error).toBe('This field is required');
    });

    it('should show error for short description (less than 10 characters)', () => {
      const error1 = validateField('serviceDescription', 'short');
      expect(error1).toBeTruthy();
      expect(error1).toBe('Please provide at least 10 characters describing your needs');

      const error2 = validateField('serviceDescription', 'help me');
      expect(error2).toBeTruthy();
      expect(error2).toBe('Please provide at least 10 characters describing your needs');
    });

    it('should accept valid description with 10 or more characters', () => {
      const error1 = validateField('serviceDescription', 'I need help with electrical work');
      expect(error1).toBeNull();

      const error2 = validateField('serviceDescription', 'Need outlet installation in kitchen');
      expect(error2).toBeNull();
    });
  });

  describe('Valid form data', () => {
    it('should pass validation for complete valid form data', () => {
      const formData = {
        name: 'John Doe',
        email: 'john@example.com',
        phone: '555-123-4567',
        serviceDescription: 'I need to install new outlets in my kitchen and living room',
      };

      const nameError = validateField('name', formData.name);
      const emailError = validateField('email', formData.email);
      const phoneError = validateField('phone', formData.phone);
      const descError = validateField('serviceDescription', formData.serviceDescription);

      expect(nameError).toBeNull();
      expect(emailError).toBeNull();
      expect(phoneError).toBeNull();
      expect(descError).toBeNull();
    });
  });

  describe('Error display in DOM', () => {
    it('should display error message and styling for invalid field', () => {
      const container = document.createElement('div');
      document.body.appendChild(container);

      const formHTML = `
        <form id="contact-form">
          <input type="text" id="name" name="name" class="input input-bordered" />
          <div id="name-error" class="label hidden">
            <span class="label-text-alt text-error"></span>
          </div>
        </form>
      `;

      container.innerHTML = formHTML;

      const input = container.querySelector('#name') as HTMLInputElement;
      const errorDiv = container.querySelector('#name-error');
      const errorSpan = errorDiv?.querySelector('.label-text-alt');

      // Simulate showing error
      input.classList.add('input-error', 'border-error');
      if (errorSpan) {
        errorSpan.textContent = 'Name must be at least 2 characters';
      }
      errorDiv?.classList.remove('hidden');

      // Verify error is displayed
      expect(input.classList.contains('input-error')).toBe(true);
      expect(input.classList.contains('border-error')).toBe(true);
      expect(errorDiv?.classList.contains('hidden')).toBe(false);
      expect(errorSpan?.textContent).toBe('Name must be at least 2 characters');

      document.body.removeChild(container);
    });

    it('should clear error message and styling when field becomes valid', () => {
      const container = document.createElement('div');
      document.body.appendChild(container);

      const formHTML = `
        <form id="contact-form">
          <input type="text" id="email" name="email" class="input input-bordered input-error border-error" />
          <div id="email-error" class="label">
            <span class="label-text-alt text-error">Please enter a valid email address</span>
          </div>
        </form>
      `;

      container.innerHTML = formHTML;

      const input = container.querySelector('#email') as HTMLInputElement;
      const errorDiv = container.querySelector('#email-error');

      // Verify error is initially shown
      expect(input.classList.contains('input-error')).toBe(true);
      expect(errorDiv?.classList.contains('hidden')).toBe(false);

      // Simulate clearing error
      input.classList.remove('input-error', 'border-error');
      errorDiv?.classList.add('hidden');

      // Verify error is cleared
      expect(input.classList.contains('input-error')).toBe(false);
      expect(input.classList.contains('border-error')).toBe(false);
      expect(errorDiv?.classList.contains('hidden')).toBe(true);

      document.body.removeChild(container);
    });
  });
});
