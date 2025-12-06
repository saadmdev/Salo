# GitHub Deployment Guide for SALO

Follow these steps to upload your SALO project to GitHub and make it live.

## Step 1: Install Git

If Git is not installed on your system:

1. **Download Git**: Go to https://git-scm.com/download/win
2. **Install Git**: Run the installer and follow the instructions
3. **Verify Installation**: Open a new terminal and run:
   ```bash
   git --version
   ```

## Step 2: Configure Git (First Time Only)

Set your name and email:
```bash
git config --global user.name "Your Name"
git config --global user.email "your.email@example.com"
```

## Step 3: Initialize Git Repository

1. Open terminal in your project directory (`D:\Coding\Projects\SALO\salo`)
2. Run these commands:

```bash
# Initialize git repository
git init

# Add all files
git add .

# Create initial commit
git commit -m "Initial commit: SALO project"
```

## Step 4: Create GitHub Repository

1. Go to [GitHub.com](https://github.com) and sign in
2. Click the **+** icon in the top right → **New repository**
3. Repository name: `salo` (or any name you prefer)
4. Description: "Never miss a discount again - SALO savings platform"
5. Choose **Public** or **Private**
6. **DO NOT** initialize with README, .gitignore, or license (we already have these)
7. Click **Create repository**

## Step 5: Connect and Push to GitHub

After creating the repository, GitHub will show you commands. Use these:

```bash
# Add remote repository (replace YOUR_USERNAME with your GitHub username)
git remote add origin https://github.com/YOUR_USERNAME/salo.git

# Rename branch to main (if needed)
git branch -M main

# Push to GitHub
git push -u origin main
```

You'll be prompted for your GitHub username and password (use a Personal Access Token if 2FA is enabled).

## Step 6: Make It Live (Deploy)

### Option A: Deploy to Vercel (Easiest & Recommended)

1. Go to [vercel.com](https://vercel.com)
2. Sign up/Login with your GitHub account
3. Click **Add New Project**
4. Import your `salo` repository
5. Vercel will auto-detect Vite settings
6. Click **Deploy**
7. Your site will be live in minutes at `https://salo.vercel.app`

### Option B: Deploy to Netlify

1. Go to [netlify.com](https://netlify.com)
2. Sign up/Login with your GitHub account
3. Click **Add new site** → **Import an existing project**
4. Select your `salo` repository
5. Build settings:
   - Build command: `npm run build`
   - Publish directory: `dist`
6. Click **Deploy site**
7. Your site will be live at `https://salo.netlify.app`

### Option C: Deploy to GitHub Pages

1. Install gh-pages:
   ```bash
   npm install --save-dev gh-pages
   ```

2. Update `package.json` scripts:
   ```json
   "scripts": {
     "deploy": "npm run build && gh-pages -d dist"
   }
   ```

3. Update `vite.config.js` to add base path:
   ```js
   export default defineConfig({
     plugins: [react()],
     base: '/salo/' // Replace 'salo' with your repository name
   })
   ```

4. Deploy:
   ```bash
   npm run deploy
   ```

5. Enable GitHub Pages:
   - Go to your repository on GitHub
   - Settings → Pages
   - Source: `gh-pages` branch
   - Your site will be at `https://YOUR_USERNAME.github.io/salo/`

## Troubleshooting

### If you get authentication errors:
- Use a Personal Access Token instead of password
- Generate one at: GitHub → Settings → Developer settings → Personal access tokens

### If build fails:
- Make sure all dependencies are installed: `npm install`
- Check for any errors in the terminal

### If pages don't load correctly:
- Make sure React Router is configured for the deployment platform
- Check the base path in `vite.config.js`

## Next Steps

- Customize your README.md
- Add more features
- Set up CI/CD for automatic deployments
- Add custom domain (optional)

---

Need help? Check the documentation or open an issue on GitHub!

