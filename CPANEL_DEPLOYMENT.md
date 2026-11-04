# Deploying OmicsLab-bd to cPanel (Node.js App + MySQL Database)

This project is pre-configured with an Express + `mysql2` backend (`server.ts`) and automatic MySQL table creation & initial seeding (`src/server/db.ts` and `database/schema.sql`).

---

## Step 1: Create Your MySQL Database & User in cPanel

1. Log in to your **cPanel** dashboard.
2. Open **MySQL® Database Wizard** (under the *Databases* section).
3. **Create a Database**: e.g., `cpaneluser_omicsdb`
4. **Create a Database User**: e.g., `cpaneluser_omicsuser` and set a strong password.
5. **Add User to Database**: Check **ALL PRIVILEGES** and click **Make Changes**.
6. *(Optional)* Open **phpMyAdmin**, select your new database (`cpaneluser_omicsdb`), click the **Import** tab, and upload `database/schema.sql` (or click the **MySQL .sql** button in the Admin Panel navbar to download it).
   - *Note*: Even if you skip importing `schema.sql` in phpMyAdmin, the Node.js server (`src/server/db.ts`) will **automatically create all 4 tables** (`courses`, `students`, `publications`, `researchers`) and **seed the initial records** the first time it starts!

---

## Step 2: Build the Application

Before uploading to cPanel (or via SSH/Terminal on cPanel), run:

```bash
npm install
npm run build:cpanel
```

This generates:
- `dist/` — The compiled React frontend assets.
- `server.js` — The compiled Node.js Express + MySQL production server.

---

## Step 3: Configure "Setup Node.js App" in cPanel

1. In cPanel, open **Setup Node.js App** (under the *Software* section) and click **Create Application**.
2. Set the following fields:
   - **Node.js version**: `20.x` or `22.x` (recommended)
   - **Application mode**: `Production`
   - **Application root**: Path to the folder where you uploaded the project files (e.g., `omicslab-app`)
   - **Application URL**: Your domain (e.g., `omicslab-bd.org`)
   - **Application startup file**: `server.js` (if you ran `npm run build:cpanel`) or `server.ts`
3. Scroll down to **Environment variables** and add:
   - `NODE_ENV` = `production`
   - `DB_HOST` = `localhost`
   - `DB_PORT` = `3306`
   - `DB_NAME` = `cpaneluser_omicsdb` *(your cPanel database name)*
   - `DB_USER` = `cpaneluser_omicsuser` *(your cPanel MySQL username)*
   - `DB_PASSWORD` = `your_mysql_password` *(your cPanel MySQL password)*
4. Click **Create** / **Save**, then click **Run NPM Install** (if you didn't upload `node_modules`), and click **Restart**.

---

## Step 4: Verify Database Connection

Visit `https://your-domain.com/api/db-status` in your browser. You will see:

```json
{
  "engine": "mysql",
  "connected": true,
  "host": "localhost",
  "database": "cpaneluser_omicsdb",
  "error": null,
  "counts": {
    "courses": 6,
    "students": 6,
    "publications": 6,
    "researchers": 10
  }
}
```
