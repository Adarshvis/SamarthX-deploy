# 🚨 TODAY'S DEPLOYMENT - Critical Steps

## ⏰ Estimated Time: 30-40 minutes

---

## 📋 MUST DO Before Deployment

### 1. MongoDB Atlas - IP Whitelist ✅ DONE
- [x] IP Address 103.91.162.148/32 added
- [x] OR 0.0.0.0/0 for development (temporary)
- ⚠️ Before production: Restrict to production server IP only

### 2. Files to Transfer to Server
```
✅ MUST COPY TO SERVER:
├── package.json
├── package-lock.json
├── next.config.mjs
├── tsconfig.json
├── .env (create new on server)
├── src/ (entire folder)
├── public/media/ (ALL 37 image files) ⚠️ CRITICAL
├── create-admin.js
├── deploy.sh or deploy.bat
└── node_modules/ (install on server)
```

### 3. Create .env on Production Server

**Copy this EXACTLY (update values):**

```env
DATABASE_URI=mongodb+srv://adarshsharma1552004_db_user:Adarsh%402004@cluster0.9cnlbsq.mongodb.net/samx?retryWrites=true&w=majority&appName=Cluster0
PAYLOAD_SECRET=GENERATE-NEW-SECRET-HERE-32-CHARS
NODE_ENV=production
PAYLOAD_PUBLIC_SERVER_URL=http://YOUR-SERVER-IP:3000
NEXT_PUBLIC_SERVER_URL=http://YOUR-SERVER-IP:3000
```

**⚠️ GENERATE NEW PAYLOAD_SECRET:**
```bash
# Run this command on server:
openssl rand -base64 32

# Copy output and replace GENERATE-NEW-SECRET-HERE-32-CHARS
```

---

## 🚀 Deployment Commands (Copy-Paste)

### On Production Server:

```bash
# 1. Go to deployment directory
cd /path/to/samx-deploy

# 2. Install dependencies
npm install

# 3. Build application
npm run build

# 4. Install PM2 (if not installed)
npm install -g pm2

# 5. Start application
pm2 start npm --name "samx" -- start

# 6. Save PM2 config
pm2 save

# 7. Enable auto-restart on reboot
pm2 startup

# 8. Check status
pm2 status
```

---

## ✅ Verification Steps (DO NOT SKIP)

### Step 1: Check Application Running
```bash
pm2 status
# Should show: samx | online
```

### Step 2: Test Frontend
Open browser: `http://YOUR-SERVER-IP:3000`

**Must See:**
- ✅ Homepage loads
- ✅ Header with logos
- ✅ Hero section with image
- ✅ Key stats with icons
- ✅ Events section
- ✅ Contact form
- ✅ Footer with social links

**If images missing:**
```bash
# Check media folder
ls -la public/media/
# Should show 37 files

# If empty, copy from local machine:
scp -r public/media/* user@server:/path/to/samx-deploy/public/media/
```

### Step 3: Test Admin Dashboard
Open browser: `http://YOUR-SERVER-IP:3000/admin`

**First Time - Create Admin:**
1. Fill registration form
2. Email: your-email@example.com
3. Password: Strong password
4. Click "Create First User"

**Or use command line:**
```bash
cd /path/to/samx-deploy
node create-admin.js
# Default credentials: admin@samx.com / admin123
# ⚠️ Change password immediately after login!
```

### Step 4: Verify Admin Functions
After login, check:
- ✅ Can see Collections: Pages, Events, Blog, Media, Users
- ✅ Can click on Pages collection
- ✅ Can edit existing pages
- ✅ Can upload to Media collection
- ✅ Site Settings loads

---

## 🔥 Troubleshooting - Quick Fixes

### Problem: "Cannot connect to MongoDB"

**Solution:**
```bash
# 1. Check .env file
cat .env | grep DATABASE_URI

# 2. Verify it matches your Atlas connection string
# 3. Check MongoDB Atlas → Network Access
#    - Add your server's IP address
# 4. Restart application
pm2 restart samx
```

### Problem: "Images not loading on frontend"

**Solution:**
```bash
# 1. Check if media folder exists
ls -la public/media/

# 2. If files missing, copy from local:
# On your local machine:
scp -r public/media user@server-ip:/path/to/samx-deploy/public/

# 3. Check permissions
chmod -R 755 public/media/

# 4. Restart
pm2 restart samx
```

### Problem: "Cannot login to admin dashboard"

**Solution:**
```bash
# 1. Check logs
pm2 logs samx --lines 50

# 2. Verify PAYLOAD_SECRET exists
cat .env | grep PAYLOAD_SECRET

# 3. If blank, add a secret:
echo "PAYLOAD_SECRET=$(openssl rand -base64 32)" >> .env

# 4. Rebuild and restart
npm run build
pm2 restart samx

# 5. Try creating admin user again
node create-admin.js
```

### Problem: "Build fails"

**Solution:**
```bash
# 1. Clear cache
rm -rf .next node_modules

# 2. Reinstall
npm install

# 3. Check Node version
node --version
# Must be 18+ or 20+

# 4. Build again
npm run build
```

### Problem: "Pages show 404"

**Solution:**
```bash
# 1. Check if pages exist in database
# Login to admin → Pages → Verify pages are Published

# 2. Check page slug (not 'home' for homepage, use '/')

# 3. Restart application
pm2 restart samx
```

---

## 📊 Monitoring (Keep These Running)

### Watch Logs in Real-Time:
```bash
pm2 logs samx
# Press Ctrl+C to exit
```

### Check Application Status:
```bash
pm2 status
pm2 monit  # Interactive monitoring
```

---

## 🎯 Critical Files Checklist

Before you say "deployment done", verify these exist on server:

```bash
# Check all critical files exist:
ls -la .env                    # ✅ Must exist
ls -la package.json            # ✅ Must exist
ls -la next.config.mjs         # ✅ Must exist
ls -la .next/                  # ✅ Must exist (after build)
ls -la public/media/           # ✅ Must have 37 files
ls -la src/                    # ✅ Must exist
ls -la node_modules/           # ✅ Must exist
```

---

## 🔐 Security Before Going Live

```bash
# 1. Change default admin password
# Login to /admin → Users → Edit admin user → Change password

# 2. Generate strong PAYLOAD_SECRET
# Update .env with: openssl rand -base64 32

# 3. Restrict MongoDB IP whitelist
# MongoDB Atlas → Network Access → Remove 0.0.0.0/0
# Add only your production server IP

# 4. Restart application
pm2 restart samx
```

---

## 📞 Emergency Contact List

### If Website Down:
```bash
pm2 restart samx
pm2 logs samx
```

### If Database Issue:
- Check MongoDB Atlas dashboard
- Verify Network Access IP whitelist
- Test connection: `mongosh "your-connection-string"`

### If Images Missing:
```bash
scp -r public/media/* user@server:/path/to/samx/public/media/
pm2 restart samx
```

---

## ✅ Final Checklist (Print This)

**Before Leaving Today:**

- [ ] Application running (`pm2 status` shows online)
- [ ] Frontend accessible at http://SERVER-IP:3000
- [ ] All images loading
- [ ] Navigation menu works
- [ ] Admin dashboard accessible at /admin
- [ ] Can login to admin
- [ ] Can view all collections
- [ ] Can edit pages
- [ ] Can upload media
- [ ] Site Settings accessible
- [ ] PM2 configured for auto-restart (`pm2 startup`)
- [ ] Logs show no errors (`pm2 logs samx`)
- [ ] Admin password changed from default
- [ ] PAYLOAD_SECRET is strong and unique

**If ALL boxes checked: ✅ DEPLOYMENT SUCCESSFUL!**

---

## 📱 Quick Reference Commands

```bash
# Start application
pm2 start npm --name "samx" -- start

# Restart application
pm2 restart samx

# Stop application
pm2 stop samx

# View logs
pm2 logs samx

# View status
pm2 status

# Monitor resources
pm2 monit

# Rebuild application
npm run build

# Create admin user
node create-admin.js
```

---

## 🆘 If Everything Fails

**Nuclear Option - Start Fresh:**

```bash
# 1. Stop everything
pm2 stop samx
pm2 delete samx

# 2. Clean everything
rm -rf .next node_modules

# 3. Reinstall
npm install

# 4. Rebuild
npm run build

# 5. Start fresh
pm2 start npm --name "samx" -- start
pm2 save

# 6. Check logs
pm2 logs samx
```

---

## 🎉 Success Criteria

Your deployment is successful when:

1. ✅ Frontend shows complete homepage with all sections
2. ✅ All 37 images display correctly
3. ✅ Navigation menu functional
4. ✅ Admin dashboard login works
5. ✅ Can manage all content (Pages, Events, Blog, Media)
6. ✅ Application runs continuously (PM2 shows online)
7. ✅ No errors in logs
8. ✅ Database connection stable

**If all 8 criteria met: YOU'RE DONE! 🚀**

---

**Time to Deploy:** NOW
**Estimated Duration:** 30-40 minutes
**Success Rate:** 95% if you follow this guide

Good luck! 💪
