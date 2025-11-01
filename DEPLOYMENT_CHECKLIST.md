# Production Deployment Checklist for SamX

## 🚀 Pre-Deployment Checklist

### 1. Environment Variables (.env file on server)
Create a `.env` file on your production server with these variables:

```env
# MongoDB Atlas Connection (REQUIRED)
DATABASE_URI=mongodb+srv://adarshsharma1552004_db_user:Adarsh%402004@cluster0.9cnlbsq.mongodb.net/samx?retryWrites=true&w=majority&appName=Cluster0

# Payload Secret (REQUIRED - Generate a strong random string)
PAYLOAD_SECRET=your-super-secure-random-secret-min-32-chars

# Node Environment
NODE_ENV=production

# Server URL (Replace with your actual domain)
PAYLOAD_PUBLIC_SERVER_URL=https://yourdomain.com
NEXT_PUBLIC_SERVER_URL=https://yourdomain.com
```

**⚠️ IMPORTANT: Change PAYLOAD_SECRET to a unique random string for production!**
Generate one using: `openssl rand -base64 32` or any random string generator

---

### 2. MongoDB Atlas Configuration

#### A. Network Access (IP Whitelist)
- **Option 1 (Recommended)**: Add your production server's IP address
  - Go to MongoDB Atlas → Network Access
  - Click "Add IP Address"
  - Enter your server's public IP address
  
- **Option 2 (Development Only)**: Keep 0.0.0.0/0 temporarily
  - ⚠️ Remove this before going fully live

#### B. Database User Permissions
- Verify user `adarshsharma1552004_db_user` has:
  - ✅ Read and Write access to database
  - ✅ Password is correctly URL-encoded in connection string

---

### 3. Build the Application

Run these commands on your local machine OR production server:

```bash
# Install dependencies
npm install
# OR if using pnpm
pnpm install

# Build the application
npm run build

# This creates optimized production files in .next folder
```

**Expected Output:**
- ✅ Build should complete without errors
- ✅ `.next` folder should be created
- ✅ All pages should compile successfully

---

### 4. File Checklist - Ensure These Exist on Server

#### Essential Files:
```
✅ package.json
✅ package-lock.json (or pnpm-lock.yaml)
✅ next.config.mjs
✅ .env (with production values)
✅ .next/ (after build)
✅ public/media/ (ALL image files)
✅ src/ (entire folder)
✅ node_modules/ (installed on server)
```

#### Critical: Media Files
Your `public/media/` folder must contain ALL these files:
- Emblem_of_Goa images
- Frame images (4599.png, etc.)
- Logo files (goa-logo.png, samarthx logo files)
- SVG icons (graduation-cap.svg, calendar-star, etc.)
- Background images (ce9a88f04d7433f8a57aae9e2a463c8ec13138a7)

**Transfer Method:**
```bash
# Copy entire public/media folder to server
scp -r public/media/ user@server:/path/to/deployment/public/
```

---

### 5. Server Requirements

#### Node.js Version
```bash
node --version
# Must be: v18.20.2+ or v20.9.0+
```

#### Package Manager
```bash
npm --version
# OR
pnpm --version
```

---

### 6. Deployment Steps (On Production Server)

```bash
# 1. Navigate to project directory
cd /path/to/samx-deploy

# 2. Install dependencies
npm install --production

# 3. Build application (if not built locally)
npm run build

# 4. Start production server
npm start

# Application will run on http://localhost:3000
```

---

### 7. Process Manager (Recommended - Keep App Running)

Use PM2 to keep your application running:

```bash
# Install PM2 globally
npm install -g pm2

# Start application with PM2
pm2 start npm --name "samx" -- start

# Save PM2 configuration
pm2 save

# Enable auto-restart on server reboot
pm2 startup
```

**PM2 Useful Commands:**
```bash
pm2 status          # Check app status
pm2 logs samx       # View logs
pm2 restart samx    # Restart app
pm2 stop samx       # Stop app
pm2 delete samx     # Remove from PM2
```

---

### 8. Reverse Proxy Setup (Nginx)

If using Nginx, create this configuration:

```nginx
server {
    listen 80;
    server_name yourdomain.com;

    location / {
        proxy_pass http://localhost:3000;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_cache_bypass $http_upgrade;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;
    }

    # Serve static files directly
    location /media/ {
        alias /path/to/samx-deploy/public/media/;
        expires 30d;
        add_header Cache-Control "public, immutable";
    }
}
```

---

### 9. First-Time Setup After Deployment

#### A. Access Admin Dashboard
1. Visit: `https://yourdomain.com/admin`
2. Create first admin user:
   - Email: your-email@example.com
   - Password: Strong password

#### B. Verify Database Connection
- Check that you can log in to admin panel
- Check that collections (Pages, Events, Blog, Media) are accessible

#### C. Upload Media (If Missing)
If images are missing:
1. Go to Admin → Media
2. Upload all images from `public/media/` folder
3. Update media references in Pages/Events/Blog

---

### 10. Testing Checklist After Deployment

#### Frontend Tests:
- ✅ Homepage loads at `https://yourdomain.com/`
- ✅ All images are visible
- ✅ Navigation menu works
- ✅ Hero section displays correctly
- ✅ Events section shows events
- ✅ Contact form displays
- ✅ Footer displays with logos and links

#### Admin Dashboard Tests:
- ✅ Can access `/admin`
- ✅ Can login successfully
- ✅ Can view all collections (Pages, Blog, Events, Media, Users)
- ✅ Can create/edit pages
- ✅ Can upload media files
- ✅ Site Settings are editable

#### Database Tests:
- ✅ Data persists after server restart
- ✅ Media uploads save correctly
- ✅ Page changes reflect on frontend

---

### 11. Common Issues & Solutions

#### Issue: "Cannot connect to MongoDB"
**Solution:**
- Verify DATABASE_URI is correct in `.env`
- Check MongoDB Atlas IP whitelist includes server IP
- Test connection: `mongosh "your-connection-string"`

#### Issue: "Images not showing on frontend"
**Solution:**
- Ensure `public/media/` folder exists on server
- Check file permissions: `chmod -R 755 public/media/`
- Verify image paths in `src/utils/mediaUtils.ts`
- Clear Next.js cache: `rm -rf .next` and rebuild

#### Issue: "Cannot login to admin dashboard"
**Solution:**
- Verify PAYLOAD_SECRET is set in `.env`
- Check MongoDB connection is working
- Create admin user via command line:
  ```bash
  node create-admin.js
  ```

#### Issue: "404 on dynamic pages"
**Solution:**
- Ensure pages are published (status = 'published')
- Check page slugs in database
- Restart the server

#### Issue: "Build fails"
**Solution:**
- Check Node.js version: `node --version`
- Clear cache: `rm -rf .next node_modules`
- Reinstall: `npm install`
- Build again: `npm run build`

---

### 12. Security Hardening (Before Going Live)

- ✅ Change PAYLOAD_SECRET to a strong random value
- ✅ Restrict MongoDB Atlas IP whitelist (remove 0.0.0.0/0)
- ✅ Enable HTTPS/SSL certificate
- ✅ Set strong password for admin users
- ✅ Enable firewall on server
- ✅ Regular backups of MongoDB database

---

### 13. Backup Strategy

#### Database Backup (MongoDB Atlas):
```bash
# Manual backup using mongodump
mongodump --uri="your-connection-string" --out=./backup-$(date +%Y%m%d)
```

#### Files Backup:
```bash
# Backup media files
tar -czf media-backup-$(date +%Y%m%d).tar.gz public/media/
```

---

### 14. Quick Deployment Command Summary

```bash
# Full deployment flow
cd /path/to/samx-deploy
git pull origin main  # If using git
npm install
npm run build
pm2 restart samx  # Or: npm start
```

---

## ✅ Final Verification

Before considering deployment complete:

1. ✅ Frontend accessible at your domain
2. ✅ All images and sections visible
3. ✅ Admin dashboard accessible at /admin
4. ✅ Can login and manage content
5. ✅ Database connection stable
6. ✅ Application runs continuously (PM2 or similar)
7. ✅ Logs show no errors
8. ✅ Mobile responsive works
9. ✅ Forms submit successfully
10. ✅ Navigation menu works on all pages

---

## 📞 Emergency Troubleshooting

If something goes wrong:

1. **Check logs:**
   ```bash
   pm2 logs samx
   # OR if running directly:
   npm start 2>&1 | tee app.log
   ```

2. **Restart application:**
   ```bash
   pm2 restart samx
   ```

3. **Check MongoDB connection:**
   ```bash
   mongosh "your-connection-string"
   ```

4. **Rebuild from scratch:**
   ```bash
   rm -rf .next node_modules
   npm install
   npm run build
   npm start
   ```

---

## 📋 Deployment Day Checklist

Print this and check off:

- [ ] `.env` file created with production values
- [ ] MongoDB Atlas IP whitelist configured
- [ ] Dependencies installed (`npm install`)
- [ ] Application built successfully (`npm run build`)
- [ ] Media files copied to server
- [ ] PM2 configured for auto-restart
- [ ] Nginx configured (if using)
- [ ] Admin user created
- [ ] All frontend pages tested
- [ ] All admin dashboard features tested
- [ ] Backups configured
- [ ] Security hardening complete

---

Good luck with your deployment! 🚀
