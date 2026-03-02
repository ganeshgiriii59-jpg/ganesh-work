# SocialCommand — Netlify Deployment Guide

## 🚀 Deploy in 5 Minutes

### Step 1: Create a GitHub Repository
1. Go to https://github.com/new
2. Name it `socialcommand`
3. Click **Create repository**

### Step 2: Upload this project
```bash
# In terminal, inside the unzipped folder:
git init
git add .
git commit -m "Initial commit"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/socialcommand.git
git push -u origin main
```

### Step 3: Deploy on Netlify
1. Go to https://netlify.com → **Sign up free**
2. Click **Add new site** → **Import an existing project**
3. Connect to **GitHub** → select `socialcommand`
4. Build settings auto-detected from netlify.toml:
   - Build command: `npm run build`
   - Publish directory: `dist`
5. Click **Deploy site** → wait ~2 mins → get your live URL! 🎉

---

## 👥 Set Up Team Login (Netlify Identity)

### Enable Identity:
1. In Netlify dashboard → go to your site → **Site configuration**
2. Click **Identity** in the left menu
3. Click **Enable Identity**
4. Under **Registration** → set to **Invite only** ✅ (so only your team can join)

### Invite Team Members:
1. Go to **Identity** tab → **Invite users**
2. Enter team member emails → they get a signup link
3. They set their own password — done!

### Custom Domain (optional):
1. Netlify dashboard → **Domain management** → **Add custom domain**
2. e.g. `app.youragency.com`

---

## 🔑 Add Your Claude API Key

The app calls Claude AI for content generation. To enable this:

1. Get your API key from https://console.anthropic.com
2. In Netlify dashboard → **Site configuration** → **Environment variables**
3. Add: `VITE_ANTHROPIC_API_KEY` = `your-key-here`

> **Note:** For production, move API calls to a Netlify Function (serverless) to keep the key secure. Contact your developer for this step.

---

## 📱 Your Team's Access

Once deployed, share the Netlify URL (e.g. `https://socialcommand-abc123.netlify.app`) with your team.
They click the link, sign in with their invited account, and they're in!

---

## 🛠 Local Development

```bash
npm install
npm run dev
# Opens at http://localhost:5173
```

---

## Features
- ✏️ AI Bulk Post Generator (powered by Claude)
- 🎯 Ad Campaign Copy Creator
- 📄 70 Pages Manager with filtering
- 🤖 AI Marketing Agent Chat
- 📅 Bulk Post Scheduler
- 🔐 Team login via Netlify Identity
