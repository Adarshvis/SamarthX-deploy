# 📦 Files Checklist - What to Include in Zip

## ✅ MUST INCLUDE (Critical Files)

### Configuration Files
- [ ] `package.json` - Dependencies list
- [ ] `package-lock.json` - Exact versions lock
- [ ] `next.config.mjs` - Next.js configuration
- [ ] `tsconfig.json` - TypeScript configuration
- [ ] `.env.example` - Environment template
- [ ] `.env.production.example` - Production env template
- [ ] `.gitignore` - Git ignore rules
- [ ] `.prettierrc.json` - Code formatting
- [ ] `.npmrc` - NPM configuration
- [ ] `.yarnrc` - Yarn configuration
- [ ] `eslint.config.mjs` - ESLint configuration

### Source Code
- [ ] `src/` folder (entire directory)
  - [ ] `src/app/` - Next.js app router
  - [ ] `src/blocks/` - Page builder blocks
  - [ ] `src/collections/` - Payload collections
  - [ ] `src/components/` - React components
  - [ ] `src/globals/` - Global configs
  - [ ] `src/types/` - TypeScript types
  - [ ] `src/utils/` - Utility functions
  - [ ] `src/payload.config.ts` - Payload configuration
  - [ ] `src/payload-types.ts` - Generated types

### Public Assets
- [ ] `public/media/` folder with ALL 37 image files:
  - [ ] Emblem_of_Goa 1 (1).png
  - [ ] Emblem_of_Goa 1 (2).png
  - [ ] Frame 4576.png
  - [ ] Frame 4599 (1).svg
  - [ ] Frame 4599-1.png
  - [ ] Frame 4599.png
  - [ ] Frame 4689 (1).png
  - [ ] Group 1 (1)-1.svg
  - [ ] Group 1 (1).svg
  - [ ] Group 1 (2).svg
  - [ ] Group 4 (1)-1.svg
  - [ ] Group 4 (1).svg
  - [ ] Group 45 (2)-1.png
  - [ ] Group 45 (2).png
  - [ ] Rectangle 72 (1)-1.png
  - [ ] Rectangle 72 (1).png
  - [ ] Vector 297 (1).png
  - [ ] calendar-star (1)-1.svg
  - [ ] calendar-star (1)-2.svg
  - [ ] calendar-star (1).svg
  - [ ] ce9a88f04d7433f8a57aae9e2a463c8ec13138a7 (3)-1.png
  - [ ] ce9a88f04d7433f8a57aae9e2a463c8ec13138a7 (3)-2.png
  - [ ] ce9a88f04d7433f8a57aae9e2a463c8ec13138a7 (3).png
  - [ ] g106194.png
  - [ ] goa-logo-1.png
  - [ ] goa-logo-2.png
  - [ ] goa-logo.png
  - [ ] graduation-cap-1.svg
  - [ ] graduation-cap-2.svg
  - [ ] graduation-cap.svg
  - [ ] image (2)-1.png
  - [ ] image (2)-2.png
  - [ ] image (2).png
  - [ ] image_12-removebg-preview 1.png
  - [ ] samarthx logo (2)-1.png
  - [ ] samarthx logo (2)-2.png
  - [ ] samarthx logo (2)-3.png
  - [ ] samarthx logo (2)-4.png
  - [ ] samarthx logo (2).png

### Deployment Scripts
- [ ] `create-admin.js` - Admin user creation
- [ ] `deploy.sh` - Linux deployment script
- [ ] `deploy.bat` - Windows deployment script
- [ ] `create-deployment-zip.bat` - Zip creation script

### Documentation
- [ ] `README.md` - Project readme
- [ ] `DEPLOYMENT_CHECKLIST.md` - Full deployment guide
- [ ] `QUICK_START.md` - Quick start guide
- [ ] `TODAY_DEPLOYMENT.md` - Today's deployment steps
- [ ] `FILES_CHECKLIST.md` - This file

### Docker (Optional)
- [ ] `Dockerfile` - Docker container config
- [ ] `docker-compose.yml` - Docker compose config

### Testing (Optional but recommended)
- [ ] `playwright.config.ts` - E2E test config
- [ ] `vitest.config.mts` - Unit test config
- [ ] `vitest.setup.ts` - Test setup
- [ ] `tests/` folder - Test files

### Database Utilities (Optional)
- [ ] `check-events.js`
- [ ] `check-payload-db.js`
- [ ] `export-db.js`
- [ ] `import-db.js`
- [ ] `fix-media-files.js`

---

## ❌ DO NOT INCLUDE (Will be generated/installed on server)

- [ ] ❌ `node_modules/` - Too large, install on server
- [ ] ❌ `.next/` - Build output, create on server
- [ ] ❌ `.env` - Contains secrets, create new on server
- [ ] ❌ `.git/` - Version control, not needed
- [ ] ❌ `mongodb-exports/` - Local database exports
- [ ] ❌ `*.zip` files - Previous zips
- [ ] ❌ `*.log` files - Log files
- [ ] ❌ `.vscode/` - Editor settings (optional)
- [ ] ❌ `temp_page_fix.txt` - Temporary files
- [ ] ❌ `test.env` - Test environment

---

## 📊 Expected Zip File Size

**Without node_modules & .next:** ~10-50 MB
**With all media files:** Should be around 10-15 MB

If your zip is much larger (>100 MB), you probably included node_modules.

---

## 🔍 Verification Commands

### Count files in public/media:
```powershell
# PowerShell
(Get-ChildItem -Path .\public\media\).Count
# Should show: 37
```

```bash
# Linux/Mac
ls -1 public/media/ | wc -l
# Should show: 37
```

### Check critical folders exist:
```powershell
# PowerShell
Test-Path src; Test-Path public/media; Test-Path package.json
# All should return: True
```

---

## ✅ Quick Verification

Before zipping, run these checks:

```powershell
# Check media files count
(Get-ChildItem -Path .\public\media\).Count

# Check src folder exists
Test-Path src

# Check package.json exists
Test-Path package.json

# Check key files
Test-Path next.config.mjs
Test-Path tsconfig.json
```

If all return correct values/True, you're ready to zip!

---

## 📦 Creating the Zip

### Method 1: Use the Script (Recommended)
```cmd
create-deployment-zip.bat
```

### Method 2: Manual PowerShell
```powershell
$exclude = @('node_modules', '.next', '.git', 'mongodb-exports', '*.zip')
Compress-Archive -Path * -DestinationPath samx-deploy.zip -CompressionLevel Optimal
```

### Method 3: Windows Explorer
1. Manually delete: `node_modules`, `.next`, `.git`, `mongodb-exports`
2. Right-click project folder → Send to → Compressed (zipped) folder
3. Name it: `samx-deploy.zip`

---

## 🚚 After Creating Zip

1. **Verify zip size:** Should be 10-50 MB
2. **Test extraction:** Extract to a test folder and verify files
3. **Check media folder:** Should have all 37 files
4. **Transfer to server:** Use SCP, SFTP, or file transfer tool

---

## 📋 Pre-Transfer Checklist

- [ ] Zip file created successfully
- [ ] Zip file size is reasonable (10-50 MB)
- [ ] Test extracted the zip to verify contents
- [ ] All 37 media files present in public/media/
- [ ] src/ folder complete
- [ ] package.json present
- [ ] Deployment scripts included
- [ ] Documentation files included

**If all checked: Ready to transfer to server!** 🚀
