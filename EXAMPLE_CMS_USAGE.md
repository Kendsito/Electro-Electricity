# Example: Using CMS Content in Components

Here's how to update your components to use content from Decap CMS:

## Example 1: Update Hero Component

```astro
---
// src/components/Hero.astro
import { hero, business } from '../utils/content';
---

<section class="hero min-h-screen bg-base-200">
  <div class="hero-content flex-col lg:flex-row-reverse">
    <img 
      src={hero.image} 
      alt={business.name}
      class="max-w-sm rounded-lg shadow-2xl" 
      width="400"
      height="400"
    />
    <div>
      <h1 class="text-5xl font-bold">{hero.headline}</h1>
      <p class="py-6">{hero.subheadline}</p>
      <a href="#contact" class="btn btn-primary">{hero.ctaText}</a>
    </div>
  </div>
</section>
```

## Example 2: Update Value Proposition Component

```astro
---
// src/components/ValueProposition.astro
import { benefits } from '../utils/content';
---

<section class="py-16 bg-base-100">
  <div class="container mx-auto px-4">
    <div class="grid grid-cols-1 md:grid-cols-3 gap-8">
      {benefits.benefits.map((benefit) => (
        <div class="card bg-base-200 shadow-xl">
          <div class="card-body items-center text-center">
            <div class="text-5xl mb-4">{benefit.icon}</div>
            <h3 class="card-title">{benefit.title}</h3>
            <p>{benefit.description}</p>
          </div>
        </div>
      ))}
    </div>
  </div>
</section>
```

## Example 3: Update Footer Component

```astro
---
// src/components/Footer.astro
import { business } from '../utils/content';
---

<footer class="footer footer-center bg-base-200 text-base-content p-10">
  <div class="max-w-4xl">
    <div class="mb-4">
      <p class="text-2xl font-bold text-primary">⚡ {business.name}</p>
      <p class="text-sm mt-2">{business.tagline}</p>
    </div>
    
    <div class="grid grid-cols-1 md:grid-cols-3 gap-6 my-6">
      <div>
        <h3 class="font-semibold mb-2">Contact Us</h3>
        <p class="text-sm">Phone: {business.phone}</p>
        <p class="text-sm">Email: {business.email}</p>
      </div>
      
      <div>
        <h3 class="font-semibold mb-2">Service Area</h3>
        <p class="text-sm">{business.serviceArea}</p>
      </div>
      
      <div>
        <h3 class="font-semibold mb-2">Licensed & Certified</h3>
        <p class="text-sm">{business.license}</p>
        <p class="text-sm">Fully Insured & Bonded</p>
      </div>
    </div>
    
    <div class="border-t border-base-300 pt-4 mt-4">
      <div class="flex flex-wrap justify-center gap-4 mb-3">
        <a href="/privacy" class="link link-hover text-sm">Privacy Policy</a>
        <span class="text-sm">•</span>
        <a href="/terms" class="link link-hover text-sm">Terms of Service</a>
      </div>
      <p class="text-sm">
        &copy; {new Date().getFullYear()} {business.name}. All rights reserved.
      </p>
    </div>
  </div>
</footer>
```

## Example 4: Update Credentials Component

```astro
---
// src/components/Credentials.astro
import { credentials } from '../utils/content';
---

<section class="py-16 bg-base-200">
  <div class="container mx-auto px-4 text-center">
    <h2 class="text-3xl font-bold mb-4">{credentials.heading}</h2>
    <p class="text-lg mb-8 max-w-2xl mx-auto">{credentials.description}</p>
    
    <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
      {credentials.certifications.map((cert) => (
        <div class="badge badge-lg badge-primary p-6">
          <div>
            <div class="font-bold">{cert.title}</div>
            <div class="text-sm">{cert.description}</div>
          </div>
        </div>
      ))}
    </div>
  </div>
</section>
```

## Example 5: Update Guarantee Component

```astro
---
// src/components/Guarantee.astro
import { guarantee } from '../utils/content';
---

<section class="py-16 bg-base-100">
  <div class="container mx-auto px-4">
    <div class="card bg-primary text-primary-content shadow-xl max-w-4xl mx-auto">
      <div class="card-body">
        <h2 class="card-title text-3xl justify-center mb-4">{guarantee.heading}</h2>
        <p class="text-center mb-6">{guarantee.description}</p>
        
        <ul class="space-y-2">
          {guarantee.terms.map((term) => (
            <li class="flex items-start">
              <span class="mr-2">✓</span>
              <span>{term}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  </div>
</section>
```

## Benefits of This Approach

1. **Content is editable** through the CMS at `/admin`
2. **Type-safe** - TypeScript will catch errors
3. **Version controlled** - All changes tracked in Git
4. **No database needed** - Content stored as JSON files
5. **Fast builds** - Static content, no API calls needed

## Next Steps

After deploying to Netlify:
1. Enable Netlify Identity in your site settings
2. Enable Git Gateway
3. Invite users who need CMS access
4. Access the CMS at `https://your-site.netlify.app/admin`
5. Start editing content!
