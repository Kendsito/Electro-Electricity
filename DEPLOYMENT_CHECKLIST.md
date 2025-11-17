# Deployment Checklist

## Before Deploying

- [ ] Update `public/admin/config.yml` with your GitHub repo name
- [ ] Replace placeholder contact info in legal pages:
  - [ ] `src/pages/privacy.astro` - Update email and phone
  - [ ] `src/pages/terms.astro` - Update email, phone, state/county
- [ ] Update business information in `src/content/settings/business.json`
- [ ] Verify all content in JSON files is accurate
- [ ] Test build locally: `npm run build`
- [ ] Run tests: `npm test`

## GitHub Setup

- [ ] Create GitHub repository
- [ ] Push code to GitHub
- [ ] Note your repo name (username/repo-name)

## Netlify Deployment

- [ ] Connect GitHub repo to Netlify
- [ ] Set build command: `npm run build`
- [ ] Set publish directory: `dist`
- [ ] Deploy site

## CMS Setup (After First Deploy)

### 1. Create GitHub OAuth App
- [ ] Go to https://github.com/settings/developers
- [ ] Click **OAuth Apps** → **New OAuth App**
- [ ] Application name: `Electro Electrician CMS`
- [ ] Homepage URL: `https://your-actual-site.netlify.app`
- [ ] Callback URL: `https://api.netlify.com/auth/done`
- [ ] Save Client ID and Client Secret

### 2. Configure Netlify OAuth
- [ ] Netlify Dashboard → Site Settings → Access control → OAuth
- [ ] Click **Install provider** → Select **GitHub**
- [ ] Enter Client ID and Client Secret
- [ ] Click **Install**

### 3. Test CMS Access
- [ ] Visit `https://your-site.netlify.app/admin`
- [ ] Click **Login with GitHub**
- [ ] Verify you can see the CMS interface
- [ ] Make a test edit and publish
- [ ] Verify the change appears on the live site

## Post-Deployment

- [ ] Test contact form submission (if using Netlify Forms)
- [ ] Verify all pages load correctly:
  - [ ] Home page
  - [ ] Privacy Policy
  - [ ] Terms of Service
  - [ ] Admin CMS
- [ ] Test responsive design on mobile
- [ ] Check Lighthouse scores
- [ ] Set up custom domain (optional)
- [ ] Configure SSL certificate (automatic with Netlify)

## Optional Enhancements

- [ ] Set up Netlify Forms for contact form
- [ ] Add Google Analytics or analytics tool
- [ ] Set up form notifications (email/Slack)
- [ ] Add more content through CMS
- [ ] Create additional pages as needed

## Maintenance

- [ ] Regularly update dependencies: `npm update`
- [ ] Monitor Netlify build logs
- [ ] Review form submissions
- [ ] Update content through CMS as needed
- [ ] Keep legal pages current

## Troubleshooting

If CMS login fails:
1. Verify OAuth app callback URL is exactly: `https://api.netlify.com/auth/done`
2. Check that OAuth provider is installed in Netlify
3. Ensure your GitHub account has write access to the repo
4. Try logging out of GitHub and back in

If builds fail:
1. Check Netlify build logs
2. Verify all dependencies are in package.json
3. Test build locally first
4. Check for TypeScript errors

## Support Resources

- Netlify Docs: https://docs.netlify.com
- Decap CMS Docs: https://decapcms.org/docs
- Astro Docs: https://docs.astro.build
- Project Documentation:
  - `CMS_QUICK_START.md` - Quick CMS setup
  - `CMS_SETUP.md` - Detailed CMS guide
  - `EXAMPLE_CMS_USAGE.md` - Code examples
