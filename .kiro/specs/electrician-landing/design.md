# Design Document

## Overview

The Electro Electrician landing page is a single-page application built with Astro, Tailwind CSS, and DaisyUI. The page follows a vertical scroll narrative that guides visitors from awareness (hero) through trust-building (credentials, value, guarantee) to conversion (lead form). The design emphasizes modern aesthetics, fast performance, and mobile-first responsiveness.

The architecture leverages Astro's static site generation for optimal performance, Tailwind's utility classes for rapid styling, and DaisyUI's pre-built components for consistent UI patterns. The page will be fully static with minimal JavaScript, using progressive enhancement for form validation and interactions.

## Architecture

### Technology Stack

- **Astro 4.x**: Static site generator providing zero-JS by default, component islands architecture, and excellent performance
- **Tailwind CSS 3.x**: Utility-first CSS framework for rapid, consistent styling
- **DaisyUI 4.x**: Component library providing pre-styled Tailwind components (buttons, forms, cards, etc.)
- **TypeScript**: Type-safe development for form handling and any interactive logic

### Page Structure

The landing page follows a single-page layout with the following sections in order:

1. **Header/Navigation** - Sticky header with logo and CTA button
2. **Hero Section** - Full-viewport introduction with headline, subheadline, and primary CTA
3. **Value Proposition Section** - Three-column grid showcasing key benefits
4. **Credentials Section** - Badges and text highlighting certifications and licenses
5. **Guarantee Section** - Prominent display of work guarantee with trust signals
6. **Contact Form Section** - Lead generation form with validation
7. **Footer** - Business information and secondary links

### Component Architecture

```
src/
├── layouts/
│   └── BaseLayout.astro          # Main layout wrapper
├── components/
│   ├── Header.astro              # Sticky navigation
│   ├── Hero.astro                # Hero section
│   ├── ValueProposition.astro    # Benefits grid
│   ├── Credentials.astro         # Certifications display
│   ├── Guarantee.astro           # Work guarantee section
│   ├── ContactForm.astro         # Lead generation form
│   └── Footer.astro              # Footer section
├── pages/
│   └── index.astro               # Main landing page
└── styles/
    └── global.css                # Global styles and Tailwind imports
```

## Components and Interfaces

### Header Component

**Purpose**: Provides persistent navigation and quick access to CTA

**Props**: None (static content)

**Features**:
- Sticky positioning on scroll
- Logo/business name on left
- Primary CTA button on right
- Mobile-responsive hamburger menu (if needed)

### Hero Component

**Purpose**: Captures attention and communicates core value immediately

**Props**: None (static content)

**Features**:
- Full-width background with electrical-themed imagery
- Large headline: "Professional Residential Electrical Services"
- Subheadline emphasizing licensed, certified, guaranteed
- Primary CTA button: "Get Free Quote"
- Responsive typography scaling

### ValueProposition Component

**Purpose**: Communicates three key benefits to visitors

**Props**: None (static content)

**Features**:
- Three-column grid (stacks on mobile)
- Icon for each benefit
- Benefit titles and descriptions
- Benefits focus on: residential specialization, fast response, quality workmanship

### Credentials Component

**Purpose**: Builds trust through certifications and licenses

**Props**: None (static content)

**Features**:
- Badge-style visual elements
- Text describing state and local licensing
- Emphasis on residential-only expertise
- Professional color scheme (blues, golds for trust)

### Guarantee Component

**Purpose**: Reduces risk perception and builds confidence

**Props**: None (static content)

**Features**:
- Prominent heading: "100% Satisfaction Guaranteed"
- Detailed guarantee terms
- Visual emphasis (border, background color, or card styling)
- Trust-building language

### ContactForm Component

**Purpose**: Captures lead information for follow-up

**Props**: None

**State**:
```typescript
interface FormData {
  name: string;
  email: string;
  phone: string;
  serviceDescription: string;
}

interface FormErrors {
  name?: string;
  email?: string;
  phone?: string;
  serviceDescription?: string;
}
```

**Features**:
- Form fields: name, email, phone, service description (textarea)
- Client-side validation
- Success message display
- Error message display
- Form reset after successful submission
- DaisyUI form components for consistent styling

### Footer Component

**Purpose**: Provides secondary information and legal details

**Props**: None (static content)

**Features**:
- Business name and tagline
- Contact information
- Copyright notice
- License numbers (if applicable)

## Data Models

### Lead Submission

```typescript
interface LeadSubmission {
  name: string;          // Required, min 2 characters
  email: string;         // Required, valid email format
  phone: string;         // Required, valid phone format
  serviceDescription: string;  // Required, min 10 characters
  submittedAt: Date;     // Timestamp of submission
}
```

### Validation Rules

```typescript
interface ValidationRules {
  name: {
    required: true;
    minLength: 2;
    maxLength: 100;
  };
  email: {
    required: true;
    pattern: /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  };
  phone: {
    required: true;
    pattern: /^\(?([0-9]{3})\)?[-. ]?([0-9]{3})[-. ]?([0-9]{4})$/;
  };
  serviceDescription: {
    required: true;
    minLength: 10;
    maxLength: 500;
  };
}
```


## Correctness Properties

*A property is a characteristic or behavior that should hold true across all valid executions of a system—essentially, a formal statement about what the system should do. Properties serve as the bridge between human-readable specifications and machine-verifiable correctness guarantees.*

**Property 1: Responsive layout adaptation**
*For any* viewport width, the landing page should render without horizontal overflow and all interactive elements should remain accessible and properly sized for the device type (mobile touch targets ≥44px, readable text ≥16px on mobile).
**Validates: Requirements 1.3, 1.5**

**Property 2: Benefit icons presence**
*For any* benefit item displayed in the value proposition section, that benefit should have an associated icon or visual element.
**Validates: Requirements 3.2**

**Property 3: CTA button functionality**
*For any* Call-to-Action button on the page, clicking it should either display the lead generation form or scroll to the form section.
**Validates: Requirements 5.1**

**Property 4: Valid form submission acceptance**
*For any* form submission with valid data (name ≥2 chars, valid email format, valid phone format, description ≥10 chars), the form should accept the submission and display a confirmation message.
**Validates: Requirements 5.3**

**Property 5: Invalid form submission rejection**
*For any* form submission with invalid or missing required data, the form should reject the submission and display appropriate validation error messages for each invalid field.
**Validates: Requirements 5.4**

**Property 6: Form reset after submission**
*For any* successful form submission, the form fields should be cleared and next steps or expected response time should be displayed.
**Validates: Requirements 5.5**

**Property 7: Image optimization**
*For any* image element on the page, the image should use an optimized format (webp, avif, or appropriately compressed jpg/png) and have explicit width and height attributes.
**Validates: Requirements 6.4**

**Property 8: Section heading presence**
*For any* major content section (hero, value proposition, credentials, guarantee, contact), that section should contain a heading element (h1, h2, or h3).
**Validates: Requirements 7.3**

**Property 9: CTA consistency**
*For any* two Call-to-Action buttons on the page, they should share consistent styling classes and similar action-oriented messaging.
**Validates: Requirements 7.4**

## Error Handling

### Form Validation Errors

The contact form implements comprehensive client-side validation with clear error messaging:

**Validation Error Types**:
- **Empty Field Error**: "This field is required"
- **Name Validation**: "Name must be at least 2 characters"
- **Email Validation**: "Please enter a valid email address"
- **Phone Validation**: "Please enter a valid phone number (e.g., 555-123-4567)"
- **Description Validation**: "Please provide at least 10 characters describing your needs"

**Error Display Strategy**:
- Errors appear below the relevant input field in red text
- Invalid fields receive a red border
- Errors clear when the user corrects the input
- All errors are displayed simultaneously (not one at a time)

### Form Submission Errors

If form submission fails (network error, server error):
- Display a user-friendly error message: "We're having trouble submitting your request. Please try again or call us directly at [phone number]"
- Preserve the user's form data so they don't have to re-enter it
- Provide alternative contact methods (phone number, email)

### Missing Content Errors

During development and build:
- Astro will fail the build if required components are missing
- TypeScript will catch type errors in component props
- Missing images will be caught during build and should fail the build

### Responsive Layout Errors

- Use CSS container queries and Tailwind's responsive utilities to prevent layout breaks
- Test at common breakpoints: 320px (mobile), 768px (tablet), 1024px (desktop)
- Ensure no horizontal scroll at any viewport width

## Testing Strategy

### Unit Testing

Unit tests will verify specific examples and edge cases:

**Component Rendering Tests**:
- Hero section renders with business name "Electro Electrician"
- Hero section contains a CTA button
- Value proposition section displays exactly 3 benefits
- Credentials section contains certification information
- Guarantee section displays guarantee details
- Contact form contains all required fields (name, email, phone, description)
- Footer contains business information
- Sections appear in correct order: hero → value → credentials → guarantee → contact

**Form Validation Tests**:
- Empty name field shows validation error
- Invalid email format shows validation error
- Invalid phone format shows validation error
- Short description (< 10 chars) shows validation error
- Valid form data passes validation

**Build Output Tests**:
- Build generates static HTML files
- Package.json includes Astro, Tailwind, and DaisyUI dependencies
- Tailwind config file exists
- Component files exist in expected directory structure

### Property-Based Testing

Property-based tests will verify universal properties across many inputs using a JavaScript PBT library such as **fast-check**. Each test will run a minimum of 100 iterations.

**Property Test 1: Responsive Layout (Property 1)**
- Generate random viewport widths (320px - 2560px)
- Render page at each width
- Verify no horizontal overflow (scrollWidth === clientWidth)
- Verify mobile touch targets ≥44px when width < 768px
- Verify text size ≥16px on mobile

**Property Test 2: Benefit Icons (Property 2)**
- Generate random number of benefits (3-6)
- Render value proposition section
- Verify each benefit element contains an icon/image element

**Property Test 3: CTA Functionality (Property 3)**
- Identify all CTA buttons on page
- For each button, simulate click
- Verify form becomes visible or is scrolled into view

**Property Test 4: Valid Form Submission (Property 4)**
- Generate random valid form data (valid names, emails, phones, descriptions)
- Submit form with generated data
- Verify confirmation message appears
- Run 100+ iterations with different valid inputs

**Property Test 5: Invalid Form Submission (Property 5)**
- Generate random invalid form data (empty fields, invalid emails, invalid phones, short descriptions)
- Submit form with generated data
- Verify appropriate error messages appear for invalid fields
- Run 100+ iterations with different invalid inputs

**Property Test 6: Form Reset (Property 6)**
- Generate random valid form data
- Submit form
- Verify all form fields are empty
- Verify next steps message is displayed

**Property Test 7: Image Optimization (Property 7)**
- Identify all image elements on page
- For each image, verify format is webp, avif, or compressed jpg/png
- Verify each image has width and height attributes

**Property Test 8: Section Headings (Property 8)**
- Identify all major sections (hero, value, credentials, guarantee, contact)
- For each section, verify it contains an h1, h2, or h3 element

**Property Test 9: CTA Consistency (Property 9)**
- Identify all CTA buttons on page
- Extract styling classes from each button
- Verify all buttons share a common set of styling classes
- Verify all button text contains action verbs (Get, Request, Contact, etc.)

### Testing Tools

- **Vitest**: Unit test runner for component and validation tests
- **fast-check**: Property-based testing library for JavaScript/TypeScript
- **@testing-library/dom**: DOM testing utilities for component rendering
- **Playwright** (optional): End-to-end testing for full page interactions

### Testing Approach

1. **Implementation-first development**: Implement features before writing tests
2. **Unit tests for examples**: Write unit tests for specific scenarios and edge cases
3. **Property tests for universals**: Write property-based tests for behaviors that should hold across all inputs
4. **Continuous validation**: Run tests during development to catch regressions early
5. **Build-time validation**: Ensure tests pass before deployment

## Deployment Considerations

### Build Process

1. Run `npm run build` to generate static files
2. Astro outputs to `dist/` directory
3. All assets are optimized and fingerprinted
4. HTML, CSS, and minimal JS are generated

### Hosting Options

The static output can be hosted on:
- Netlify (recommended for forms integration)
- Vercel
- GitHub Pages
- Any static file hosting service
- Traditional web servers (Apache, Nginx)

### Form Submission Handling

For production, the form will need a backend endpoint or service:
- **Option 1**: Netlify Forms (zero-config form handling)
- **Option 2**: Formspree or similar form service
- **Option 3**: Custom API endpoint for lead capture
- **Option 4**: Email service integration (SendGrid, Mailgun)

The design assumes a POST endpoint at `/api/submit-lead` or integration with a form service provider.

### Performance Targets

- **First Contentful Paint**: < 1.5s
- **Largest Contentful Paint**: < 2.5s
- **Time to Interactive**: < 3.5s
- **Cumulative Layout Shift**: < 0.1
- **Lighthouse Score**: > 90 (Performance, Accessibility, Best Practices, SEO)

### SEO Considerations

- Semantic HTML with proper heading hierarchy
- Meta tags for title, description, Open Graph
- Structured data for LocalBusiness schema
- Alt text for all images
- Fast load times and mobile optimization
- Clean URLs and proper canonical tags
