# Next Steps - After Installing GitHub Desktop

## ✅ YOU'VE INSTALLED GITHUB DESKTOP!

Now follow these steps to push your code to GitHub:

---

## Step 1: Open GitHub Desktop

1. Open the GitHub Desktop application
2. Sign in with your GitHub account
   - Username: `ankitkr104`
   - Password: Your GitHub password

---

## Step 2: Add Your Project

1. Click **"File"** menu (top left)
2. Click **"Add local repository"**
3. Click **"Choose..."** button
4. Navigate to: `C:\Users\ANKIT\OneDrive\Desktop\nextute`
5. Click **"Select Folder"**

**If you see:** "This directory does not appear to be a Git repository"
- Click **"create a repository"** link
- Click **"Create Repository"** button

---

## Step 3: Review Your Files

You should see all your files listed (about 150+ files):
- ✓ pages/
- ✓ components/
- ✓ lib/
- ✓ styles/
- ✓ package.json
- ✓ etc.

---

## Step 4: Make Your First Commit

In the bottom left corner:

1. **Summary field:** Type `Initial commit`
2. **Description field:** Type `Nextute Mentorship System - Complete application`
3. Click the blue **"Commit to main"** button

---

## Step 5: Publish to GitHub

1. Click **"Publish repository"** button (top right)
2. In the dialog:
   - **Name:** `Nextute-Mentorship` (should be pre-filled)
   - **Description:** `Mentor Assignment System with Next.js and Neon PostgreSQL`
   - **Keep this code private:** Uncheck this (or keep checked if you want it private)
3. Click **"Publish repository"** button

---

## ✅ SUCCESS!

Your code is now on GitHub!

**View it at:** https://github.com/ankitkr104/Nextute-Mentorship

---

## 🚀 NEXT: Deploy to Vercel

### Step 1: Go to Vercel

Open your browser and go to: **https://vercel.com**

### Step 2: Sign In

Click **"Sign Up"** or **"Login"**

Choose **"Continue with GitHub"**

### Step 3: Import Your Project

1. Click **"Add New"** button (top right)
2. Click **"Project"**
3. Find **"Nextute-Mentorship"** in the list
4. Click **"Import"**

### Step 4: Deploy

1. Keep all default settings
2. Click **"Deploy"** button
3. Wait 2-3 minutes for deployment

### Step 5: Add Environment Variables

After deployment completes:

1. Click **"Continue to Dashboard"**
2. Click **"Settings"** tab
3. Click **"Environment Variables"** in left sidebar
4. Add these 4 variables (click "Add" for each):

**Variable 1:**
```
Name: DATABASE_URL
Value: postgresql://neondb_owner:npg_H8eWYFyQLuf5@ep-long-moon-a1ii1ize-pooler.ap-southeast-1.aws.neon.tech/neondb?sslmode=require
```

**Variable 2:**
```
Name: EMAIL_USER
Value: nextuteedtech@gmail.com
```

**Variable 3:**
```
Name: EMAIL_PASSWORD
Value: ctpp fqcd wmen enbs
```

**Variable 4:**
```
Name: NEXT_PUBLIC_BASE_URL
Value: https://nextute-mentorship.vercel.app
```

### Step 6: Redeploy

1. Click **"Deployments"** tab
2. Click the **"..."** menu on the latest deployment
3. Click **"Redeploy"**
4. Click **"Redeploy"** to confirm

---

## 🎉 YOUR WEBSITE IS LIVE!

**Visit:** https://nextute-mentorship.vercel.app

**Admin Panel:** https://nextute-mentorship.vercel.app/admin

---

## 📝 Initialize Your Database

1. Go to: **https://nextute-mentorship.vercel.app/admin**
2. Click: **"0. Reset Database (Clean Start)"**
3. Wait for success message
4. Click: **"2. Seed Database with Chapters"**
5. Wait for "155 chapters seeded"

---

## ✅ DONE!

Your website is now:
- ✅ Live on the internet
- ✅ Accessible worldwide
- ✅ Has HTTPS (secure)
- ✅ Auto-deploys on updates

---

## 🔄 TO UPDATE YOUR WEBSITE LATER

When you make changes to your code:

1. Open **GitHub Desktop**
2. You'll see your changed files
3. Write a commit message
4. Click **"Commit to main"**
5. Click **"Push origin"** (top right)

Vercel will automatically redeploy your website! 🚀

---

## 📱 SHARE YOUR WEBSITE

Share this link:
**https://nextute-mentorship.vercel.app**

---

## 🎯 SUMMARY

1. ✅ GitHub Desktop installed
2. ✅ Project added to GitHub Desktop
3. ✅ Committed changes
4. ✅ Published to GitHub
5. ⏳ Deploy to Vercel (follow steps above)
6. ⏳ Add environment variables
7. ⏳ Initialize database

---

**Follow the Vercel steps above and you'll be live in 10 minutes!** 🚀

