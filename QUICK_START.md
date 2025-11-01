# 🚀 Quick Deployment Guide for Today

## Step 1: Prepare Your Server (5 minutes)

### On Your Organization Server:

```bash
# 1. Check Node.js version (must be 18+ or 20+)
node --version

# 2. Install PM2 (process manager)
npm install -g pm2

# 3. Create deployment directory
mkdir -p /var/www/samx
cd /var/www/samx
```

---

## Step 2: Transfer Files to Server (10 minutes)

### Option A: Using Git (Recommended)
```bash
# On server
git clone <your-repo-url> /var/www/samx
cd /var/www/samx
```

### Option B: Using SCP/SFTP
```bash
# On your local machine
# Replace with your server details
scp -r samx-deploy/* user@server-ip:/var/www/samx/

# Make sure to include:
# - All source files (src/)
# - package.json and package-lock.json
# - next.config.mjs
# - public/media/ folder (IMPORTANT!)
```

---

## Step 3: Configure Environment (5 minutes)

### On Server:

```bash
cd /var/www/samx

# Create .env file
nano .env

# Paste this content (replace with your values):
```

```env
DATABASE_URI=mongodb+srv://adarshsharma1552004_db_user:Adarsh%402004@cluster0.9cnlbsq.mongodb.net/samx?retryWrites=true&w=majority&appName=Cluster0
PAYLOAD_SECRET=CHANGE-THIS-TO-RANDOM-32-CHAR-STRING
NODE_ENV=production
PAYLOAD_PUBLIC_SERVER_URL=http://your-server-ip:3000
NEXT_PUBLIC_SERVER_URL=http://your-server-ip:3000
```

**⚠️ Generate a strong PAYLOAD_SECRET:**
```bash
# Run this command to generate a secure secret:
openssl rand -base64 32

# Copy the output and use it as PAYLOAD_SECRET
```

---

## Step 4: Deploy (10 minutes)

### Automated Deployment:

```bash
# Linux/Mac
chmod +x deploy.sh
./deploy.sh

# Windows
deploy.bat
```

### Manual Deployment:

```bash
# 1. Install dependencies
npm install

# 2. Build application
npm run build

# 3. Start with PM2
pm2 start npm --name "samx" -- start
pm2 save
pm2 startup  # Enable auto-restart on server reboot
```

---

## Step 5: Verify Deployment (5 minutes)

### Check Application Status:
```bash
pm2 status
pm2 logs samx
```

### Test Endpoints:

1. **Frontend:** http://your-server-ip:3000/
   - ✅ Should show homepage with all sections
   - ✅ Images should load
   - ✅ Navigation menu should work

2. **Admin Dashboard:** http://your-server-ip:3000/admin
   - ✅ Should show login page
   - ✅ Create first admin user

---

## Step 6: Create Admin User (2 minutes)

### Method 1: Via Web Interface
1. Visit `http://your-server-ip:3000/admin`
2. Fill in the registration form:
   - Email: your-email@example.com
   - Password: Strong password
   - Confirm password

### Method 2: Via Command Line (if web doesn't work)
```bash
cd /var/www/samx
node create-admin.js
```

---

## Step 7: Final Verification (3 minutes)

### Frontend Checklist:
- [ ] Homepage loads completely
- [ ] All images are visible
- [ ] Hero section displays
- [ ] Key stats section shows
- [ ] Events section works
- [ ] Contact form displays
- [ ] Footer shows correctly

### Admin Dashboard Checklist:
- [ ] Can login at /admin
- [ ] Can see all collections (Pages, Events, Blog, Media, Users)
- [ ] Can edit existing pages
- [ ] Can upload new media
- [ ] Site Settings are accessible

---

## Common Issues & Quick Fixes

### Issue: "Cannot connect to MongoDB"
```bash
# Check your .env file
cat .env | grep DATABASE_URI

# Verify MongoDB Atlas allows server IP
# Go to: MongoDB Atlas → Network Access → Add IP Address
```

### Issue: "Images not showing"
```bash
# Check media folder exists
ls -la public/media/

# If missing, copy from your local machine:
scp -r public/media/* user@server:/var/www/samx/public/media/
```

### Issue: "Cannot login to admin"
```bash
# Check logs
pm2 logs samx

# Verify PAYLOAD_SECRET is set
cat .env | grep PAYLOAD_SECRET

# Restart application
pm2 restart samx
```

### Issue: "Page not found (404)"
```bash
# Check if build completed successfully
ls -la .next/

# If missing, rebuild:
npm run build

# Restart
pm2 restart samx
```

---

## Setup Nginx (Optional - For Domain/HTTPS)

If you want to use a domain name instead of IP:

```bash
# Install Nginx
sudo apt install nginx  # Ubuntu/Debian
sudo yum install nginx  # CentOS/RHEL

# Create Nginx config
sudo nano /etc/nginx/sites-available/samx
```

Paste this configuration:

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
    }
}
```

```bash
# Enable site
sudo ln -s /etc/nginx/sites-available/samx /etc/nginx/sites-enabled/

# Test config
sudo nginx -t

# Restart Nginx
sudo systemctl restart nginx
```

---

## PM2 Essential Commands

```bash
pm2 status          # Check status
pm2 logs samx       # View logs (live)
pm2 logs samx --lines 100  # View last 100 lines
pm2 restart samx    # Restart application
pm2 stop samx       # Stop application
pm2 delete samx     # Remove from PM2
pm2 monit           # Monitor resources
```

---

## Backup Before Going Live

```bash
# Database backup
mongodump --uri="your-connection-string" --out=./backup-$(date +%Y%m%d)

# Files backup
tar -czf samx-backup-$(date +%Y%m%d).tar.gz /var/www/samx
```

---

## Emergency Rollback

If something goes wrong:

```bash
# 1. Stop application
pm2 stop samx

# 2. Clear build
rm -rf .next

# 3. Rebuild
npm run build

# 4. Restart
pm2 restart samx

# 5. Check logs
pm2 logs samx
```

---

## Support Checklist

Before asking for help, have this information ready:

1. **Server Details:**
   - Node version: `node --version`
   - npm version: `npm --version`
   - OS: `uname -a` or `cat /etc/os-release`

2. **Application Status:**
   - PM2 status: `pm2 status`
   - Build output: `npm run build`
   - Logs: `pm2 logs samx --lines 50`

3. **Environment:**
   - .env file (remove sensitive data)
   - MongoDB connection test results

---

## Success! Your Site is Live 🎉

Your website should now be accessible at:
- Frontend: `http://your-server-ip:3000`
- Admin: `http://your-server-ip:3000/admin`

**Next Steps:**
1. Configure site settings in admin panel
2. Create/edit pages
3. Upload media files
4. Add events and blog posts
5. Test all functionality
6. Set up SSL/HTTPS (if using domain)
7. Configure regular backups

---

**Deployment Time Estimate: 30-40 minutes total**

Good luck! 🚀
