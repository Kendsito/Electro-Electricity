# Decap CMS Setup Guide

This site uses Decap CMS (formerly Netlify CMS) for content management.

## Accessing the CMS

Once deployed to Netlify, you can access the CMS at:
```
https://your-site.netlify.app/admin
```

## Setup Steps

### 1. Enable Netlify Identity

1. Go to your Netlify site dashboard
2. Navigate to **Settings** → **Identity**
3. Click **Enable Identity**

### 2. Enable Git Gateway

1. In the Identity settings, scroll to **Services**
2. Click **Enable Git Gateway**
3. This allows the CMS to commit changes to your Git repository

### 3. Invite Users

1. Go to **Identity** tab in your Netlify dashboard
2. Click **Invite users**
3. Enter email addresses for people who should have CMS access
4. They'll receive an invitation email to set up their account

### 4. Configure Registration (Optional)

By default, registration is closed. To allow open registration:
1. Go to **Settings** → **Identity**
2. Under **Registration preferences**, select **Open** or **Invite only**

**Recommended**: Keep it as "Invite only" for security

## Using the CMS

### Content Structure

The CMS manages the following content:

- **Site Settings**: Business name, contact info, license number
- **Hero Section**: Main headline, subheadline, CTA button text
- **Value Proposition**: List of benefits with icons
- **Credentials**: Certifications and licenses
- **Guarantee**: Guarantee terms and description

### Making Changes

1. Log in to `/admin`
2. Select the content section you want to edit
3. Make your changes
4. Click **Save**
5. Click **Publish** to commit changes to Git
6. Netlify will automatically rebuild your site with the new content

## Content Files

Content is stored as JSON files in:
```
src/content/
├── settings/
│   └── business.json
├── hero/
│   └── hero.json
├── benefits/
│   └── benefits.json
├── credentials/
│   └── credentials.json
└── guarantee/
    └── guarantee.json
```

## Updating Components to Use CMS Content

To use CMS content in your components, import from the content utility:

```astro
---
import { hero } from '../utils/content';
---

<h1>{hero.headline}</h1>
<p>{hero.subheadline}</p>
```

## Media Uploads

Images uploaded through the CMS are stored in:
```
public/images/uploads/
```

They're accessible at:
```
/images/uploads/filename.jpg
```

## Troubleshooting

### Can't log in to /admin
- Make sure Netlify Identity is enabled
- Check that Git Gateway is enabled
- Verify you've been invited as a user

### Changes not appearing
- Check that you clicked "Publish" not just "Save"
- Wait for Netlify to rebuild (usually 1-2 minutes)
- Clear your browser cache

### Need to add new content types
Edit `public/admin/config.yml` to add new collections or fields

## Security Notes

- The `/admin` route is protected by Netlify Identity
- Only invited users can access the CMS
- All changes are tracked in Git history
- You can revert changes through Git if needed

## Local Development

To test the CMS locally:
1. Run `npx decap-server` in a separate terminal
2. Update `backend` in `config.yml` to use `name: git-gateway` for local testing
3. Access at `http://localhost:4321/admin`

Note: You'll need to authenticate with Netlify Identity even in local development.
