# OmicsLab-bd — Firebase Cloud + Custom Domain & Hosting Migration Guide

Your application is now wired directly to **Firebase Authentication** and **Cloud Firestore**:
- **Firebase Project ID**: `burnished-buckeye-bln7n`
- **Firestore Database ID**: `ai-studio-omicslabbdonline-4104e7d0-e3d9-4223-bcbf-d5d6a649e950`
- **Authorized Admin Google Accounts**: `azizulsheikh2003@gmail.com`, `omicslabbd@gmail.com`, `admin@omicslab-bd.org`

Because your database and authentication live in Google Firebase Cloud, migrating this project to your own hosting provider (cPanel, VPS, Vercel, Netlify, or Cloudflare Pages) and custom domain is much simpler—you **do not** need to set up or maintain a MySQL server if you use Firebase!

---

## Step 1: Authorize Your Custom Domain in Firebase Console (CRITICAL)

When you move the website to your own domain (for example, `omicslab-bd.org` or `www.omicslab-bd.org`), Firebase Google Sign-In needs to know that your domain is trusted:

1. Open the [Google Firebase Console](https://console.firebase.google.com/project/burnished-buckeye-bln7n/authentication/settings).
2. Select your project: **`burnished-buckeye-bln7n`**.
3. In the left sidebar, click **Build → Authentication → Settings → Authorized domains**.
4. Click **Add domain** and enter your custom domain (e.g., `omicslab-bd.org` and `www.omicslab-bd.org`).
5. *(Optional)* If you also want Email/Password sign-in in addition to Google Sign-In, go to **Authentication → Sign-in method**, click **Add new provider**, and enable **Email/Password**.

---

## Step 2: Keep `firebase-applet-config.json` in Your Project

Your Firebase connection settings (`apiKey`, `projectId`, `firestoreDatabaseId`, `authDomain`) are stored in `/firebase-applet-config.json` and automatically bundled into the frontend build (`dist/`) when you run `npm run build` or `npm run build:cpanel`.

You do **not** need to change anything in `firebase-applet-config.json` when moving to your own hosting—your website will automatically connect to the exact same Firebase Firestore database and Authentication service from anywhere in the world.

---

## Step 3: Deploying to Your Hosting Provider & Domain

Because Firebase handles your database and authentication directly from the client SDK, you have **two ways** to host the website on your cPanel or web hosting:

### Option A: Pure Static Hosting on cPanel (`public_html`) — Easiest & Fastest
You don't even need a Node.js server running if you use Firebase!
1. On your computer (or here before downloading), run:
   ```bash
   npm run build
   ```
2. Open your **`dist/`** folder.
3. Upload the contents of the **`dist/`** folder directly into your cPanel **`public_html/`** directory.
4. Create a `.htaccess` file inside `public_html/` so direct links like `/admin`, `/courses`, and `/publications` route to `index.html`:
   ```apache
   <IfModule mod_rewrite.c>
     RewriteEngine On
     RewriteBase /
     RewriteRule ^index\.html$ - [L]
     RewriteCond %{REQUEST_FILENAME} !-f
     RewriteCond %{REQUEST_FILENAME} !-d
     RewriteRule . /index.html [L]
   </IfModule>
   ```

### Option B: Node.js App Hosting on cPanel (`Setup Node.js App`)
If you prefer to run the included Express server (`server.js`):
1. Upload the project folder (including `dist/`, `server.js`, `package.json`, `firebase-applet-config.json`, and `data/`) to `/home/YOUR_CPANEL_USER/omicslab-app`.
2. In **cPanel → Setup Node.js App**:
   - **Application root**: `omicslab-app`
   - **Application startup file**: `server.js`
3. Click **Run NPM Install** and **Start App**.

---

## Step 4: Managing Your Data in Firebase & Admin Panel

1. Visit `https://yourdomain.com/admin`.
2. Click **"Sign In with Google (Firebase Admin)"** and sign in with **`azizulsheikh2003@gmail.com`** or **`omicslabbd@gmail.com`**.
3. On your first sign-in, the app automatically seeds your initial Courses, Publications, Researchers, and Student records into your live Firestore database if the collections are empty.
4. Any Course, Student status (`Enroll` → `Current` → `Alumni`), Publication, or Researcher you add/edit/delete in `/admin` is immediately saved to Firebase Cloud Firestore (`burnished-buckeye-bln7n`).
