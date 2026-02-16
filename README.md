# Amal clinic website

*Automatically synced with your [v0.dev](https://v0.dev) deployments*

[![Deployed on Vercel](https://img.shields.io/badge/Deployed%20on-Vercel-black?style=for-the-badge&logo=vercel)](https://vercel.com/nadims-projects-86829425/v0-amal-clinic-website)
[![Built with v0](https://img.shields.io/badge/Built%20with-v0.dev-black?style=for-the-badge)](https://v0.dev/chat/projects/niZT3rNGnUZ)

## Local setup (install dependencies)

You need **Node.js** to install dependencies and run the site. Node includes **npm**.

### Full reset (if install or dev is broken)

If `npm install` fails (e.g. ERESOLVE), or `npm run dev` fails (e.g. SWC/pnpm errors), or `next: command not found`, run this once from the project folder:

```bash
cd /Users/karimsorour/Downloads/amal_updated
rm -rf node_modules .next
rm -f pnpm-lock.yaml package-lock.json
npm install
npm run dev
```

Then open **http://localhost:3000**. The project is configured to avoid peer dependency and SWC issues.

### Install Node.js (macOS)

**Option A – Download (easiest)**  
1. Go to [https://nodejs.org](https://nodejs.org)  
2. Download the **LTS** version and run the installer  
3. Restart your terminal

**Option B – Homebrew**  
```bash
brew install node
```

**Option C – nvm (Node Version Manager)**  
```bash
curl -o- https://raw.githubusercontent.com/nvm-sh/nvm/v0.40.1/install.sh | bash
# Restart terminal, then:
nvm install --lts
nvm use --lts
```

### Install dependencies and run the site

**If you see SWC or "pnpm: command not found" errors**, do a clean install with npm only (the repo may have been installed with pnpm before). In the project folder, run:

```bash
rm -rf node_modules
rm -f pnpm-lock.yaml
npm install
npm run dev
```

Otherwise, just run:

```bash
npm install
npm run dev
```

Then open **http://localhost:3000** in your browser.

### Deploy for free on Vercel (shareable link)

You can host this site for free on Vercel and get a link like `https://amal-clinic.vercel.app` to share.

1. **Push your code to GitHub** (if it’s not there already)
   - Create a new repo at [github.com/new](https://github.com/new), then in your project folder:
   ```bash
   git remote add origin https://github.com/YOUR_USERNAME/YOUR_REPO_NAME.git
   git add .
   git commit -m "Amal Clinic site"
   git push -u origin main
   ```

2. **Sign in to Vercel**
   - Go to [vercel.com](https://vercel.com) and sign up or log in (e.g. with GitHub).

3. **Import and deploy**
   - Click **Add New…** → **Project**.
   - Import your GitHub repo (select the one you pushed).
   - Leave the defaults (Framework: Next.js, Build Command: `next build`, etc.) and click **Deploy**.

4. **Get your link**
   - When the build finishes, Vercel gives you a URL like `https://your-project.vercel.app`. You can share that link; it’s free and stays up as long as the repo is connected.

**Optional:** In the Vercel project settings you can add a custom domain (e.g. `amalclinic.org`) later if you have one.

---

## Overview

This repository will stay in sync with your deployed chats on [v0.dev](https://v0.dev).
Any changes you make to your deployed app will be automatically pushed to this repository from [v0.dev](https://v0.dev).

## Deployment

Your project is live at:

**[https://vercel.com/nadims-projects-86829425/v0-amal-clinic-website](https://vercel.com/nadims-projects-86829425/v0-amal-clinic-website)**

## Build your app

Continue building your app on:

**[https://v0.dev/chat/projects/niZT3rNGnUZ](https://v0.dev/chat/projects/niZT3rNGnUZ)**

## How It Works

1. Create and modify your project using [v0.dev](https://v0.dev)
2. Deploy your chats from the v0 interface
3. Changes are automatically pushed to this repository
4. Vercel deploys the latest version from this repository