# Decap CMS Quick Start

## TL;DR Setup (5 minutes)

### Step 1: Update Config
Edit `public/admin/config.yml`:
```yaml
backend:
  name: github
  repo: YOUR-USERNAME/YOUR-REPO-NAME  # ← Change this!
  branch: main
```

### Step 2: Create GitHub OAuth App
1. Go to: https://github.com/settings/developers
2. Click **OAuth Apps** → **New OAuth App**
3. Fill in:
   - Name: `Electro Electrician CMS`
   - Homepage: `https://your-site.netlify.app`
   - Callback: `https://api.netlify.com/auth/done`
4. Save **Client ID** and **Client Secret**

### Step 3: Configure Netlify
1. Netlify Dashboard → Site Settings → Access control → OAuth
2. Click **Install provider** → Select **GitHub**
3. Paste Client ID and Client Secret
4. Click **Install**

### Step 4: Deploy & Use
1. Push your code to GitHub
2. Deploy to Netlify
3. Visit `https://your-site.netlify.app/admin`
4. Click **Login with GitHub**
5. Start editing!

## What You Can Edit

- **Business Info**: Name, phone, email, license
- **Hero Section**: Headlines, CTA button text
- **Benefits**: Add/edit/remove value propositions
- **Credentials**: Update certifications
- **Guarantee**: Edit guarantee terms

## How It Works

1. You edit content in the CMS at `/admin`
2. Click **Save** (saves draft)
3. Click **Publish** (commits to GitHub)
4. Netlify automatically rebuilds your site (1-2 minutes)
5. Changes go live!

## Access Control

Only people with **write access** to your GitHub repo can use the CMS.

To add someone:
- GitHub repo → Settings → Collaborators → Add people

## Troubleshooting

**Can't log in?**
- Check OAuth app is created in GitHub
- Verify OAuth provider is configured in Netlify
- Make sure callback URL is exactly: `https://api.netlify.com/auth/done`

**Changes not showing?**
- Wait for Netlify build to complete (check Deploys tab)
- Clear browser cache
- Make sure you clicked "Publish" not just "Save"

**Need help?**
See full documentation in `CMS_SETUP.md`
