# Decap CMS Setup Guide

This site uses Decap CMS (formerly Netlify CMS) for content management with GitHub authentication.

## Accessing the CMS

Once deployed to Netlify, you can access the CMS at:
```
https://your-site.netlify.app/admin
```

## Setup Steps

### 1. Update the Config File

Edit `public/admin/config.yml` and update the backend section:

```yaml
backend:
  name: github
  repo: your-username/your-repo-name  # e.g., "johndoe/electrician-site"
  branch: main  # or master, depending on your default branch
```

### 2. Create a GitHub OAuth App

1. Go to GitHub Settings → Developer settings → OAuth Apps
2. Click **New OAuth App**
3. Fill in the details:
   - **Application name**: Electro Electrician CMS
   - **Homepage URL**: `https://your-site.netlify.app`
   - **Authorization callback URL**: `https://api.netlify.com/auth/done`
4. Click **Register application**
5. Copy the **Client ID**
6. Click **Generate a new client secret** and copy it

### 3. Configure Netlify

1. Go to your Netlify site dashboard
2. Navigate to **Site settings** → **Access control** → **OAuth**
3. Under **Authentication providers**, click **Install provider**
4. Select **GitHub**
5. Paste your **Client ID** and **Client Secret**
6. Click **Install**

### 4. Grant Repository Access

Make sure the GitHub account you'll use to log in has:
- Write access to the repository
- Or is the repository owner

## Who Can Access the CMS?

With GitHub backend, anyone with **write access** to your GitHub repository can log in to the CMS:
- Repository owner (you)
- Collaborators you've added to the repo
- Organization members with write permissions

To add someone:
1. Go to your GitHub repo → Settings → Collaborators
2. Click **Add people**
3. Enter their GitHub username
4. They can now log in to `/admin` with their GitHub account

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
- Make sure you've set up the GitHub OAuth app
- Check that the OAuth provider is configured in Netlify
- Verify your GitHub account has write access to the repo
- Make sure the repo name in config.yml is correct

### Changes not appearing
- Check that you clicked "Publish" not just "Save"
- Wait for Netlify to rebuild (usually 1-2 minutes)
- Clear your browser cache

### Need to add new content types
Edit `public/admin/config.yml` to add new collections or fields

## Security Notes

- The `/admin` route is protected by GitHub OAuth
- Only users with write access to the GitHub repo can access the CMS
- All changes are tracked in Git history with proper commit attribution
- You can revert changes through Git if needed
- No need to manage separate user accounts - uses existing GitHub permissions

## Local Development

To test the CMS locally, you have two options:

### Option 1: Use GitHub Backend (Recommended)
Just authenticate with GitHub when accessing `/admin` locally. Changes will be committed to your repo.

### Option 2: Use Local Backend
1. Install the proxy server: `npm install -g decap-server`
2. Run `npx decap-server` in a separate terminal
3. Temporarily update `config.yml`:
   ```yaml
   backend:
     name: git-gateway
   local_backend: true
   ```
4. Access at `http://localhost:4321/admin`
5. Remember to revert the config changes before committing!
