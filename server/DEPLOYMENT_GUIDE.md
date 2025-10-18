# 🚀 Cloud Deployment Checklist for Your VM

## ✅ **Before Pushing to GitHub:**

1. [ ] Make sure `.env` is in `.gitignore` (✅ Done!)
2. [ ] Create `.env.example` with dummy values
3. [ ] Test locally: `npm run dev`
4. [ ] Build and test: `npm run build && npm start`

---

## 📦 **What You Need on Your VM:**

### 1. Install Node.js (v18+)
```bash
curl -fsSL https://deb.nodesource.com/setup_20.x | sudo -E bash -
sudo apt-get install -y nodejs
```

### 2. Install pnpm globally
```bash
npm install -g pnpm
```

### 3. Install PM2 globally
```bash
npm install -g pm2
```

### 4. Install MongoDB (if not using MongoDB Atlas)
```bash
# For Ubuntu/Debian
wget -qO - https://www.mongodb.org/static/pgp/server-7.0.asc | sudo apt-key add -
echo "deb [ arch=amd64,arm64 ] https://repo.mongodb.org/apt/ubuntu jammy/mongodb-org/7.0 multiverse" | sudo tee /etc/apt/sources.list.d/mongodb-org-7.0.list
sudo apt-get update
sudo apt-get install -y mongodb-org
sudo systemctl start mongod
sudo systemctl enable mongod
```

### 5. Install Nginx (Optional but recommended)
```bash
sudo apt-get install nginx
```

---

## 🔧 **On Your VM - Deployment Steps:**

### Step 1: Clone your repo
```bash
cd /home/ubuntu  # or your preferred directory
git clone https://github.com/YOUR_USERNAME/YOUR_REPO.git
cd YOUR_REPO/server
```

### Step 2: Install dependencies
```bash
pnpm install
```

### Step 3: Create `.env` file
```bash
nano .env
```

Paste your production environment variables:
```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/bookdb
JWT_SECRET=your-super-secret-key-change-this-in-production
NODE_ENV=production
```

Save and exit (Ctrl+X, then Y, then Enter)

### Step 4: Build the app
```bash
npm run build
```

### Step 5: Start with PM2
```bash
npm run pm2:start
```

### Step 6: Enable auto-start on reboot
```bash
pm2 startup
pm2 save
```

### Step 7: Check if running
```bash
pm2 list
pm2 logs
```

---

## 🔐 **Optional: Setup Nginx Reverse Proxy**

### Create Nginx config:
```bash
sudo nano /etc/nginx/sites-available/book-api
```

Paste this:
```nginx
server {
    listen 80;
    server_name your-domain.com;  # Replace with your domain or IP

    location / {
        proxy_pass http://localhost:5000;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_cache_bypass $http_upgrade;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
    }
}
```

Enable and restart Nginx:
```bash
sudo ln -s /etc/nginx/sites-available/book-api /etc/nginx/sites-enabled/
sudo nginx -t
sudo systemctl restart nginx
```

---

## 🎯 **Useful Commands After Deployment:**

| Task | Command |
|------|---------|
| View logs | `pm2 logs book-api` |
| Restart app | `pm2 restart book-api` |
| Stop app | `pm2 stop book-api` |
| Monitor resources | `pm2 monit` |
| View Winston logs | `cat logs/error.log` |
| Update code | `git pull && npm run build && pm2 restart book-api` |

---

## 🐛 **Troubleshooting:**

### App won't start?
```bash
pm2 logs book-api --err
cat logs/error.log
```

### Port already in use?
```bash
sudo lsof -i :5000
sudo kill -9 <PID>
```

### MongoDB connection issues?
```bash
sudo systemctl status mongod
sudo systemctl restart mongod
```

---

## ✅ **Final Checklist:**

- [ ] Node.js installed
- [ ] pnpm installed globally
- [ ] PM2 installed globally
- [ ] MongoDB running (or using Atlas)
- [ ] Code cloned from GitHub
- [ ] Dependencies installed (`pnpm install`)
- [ ] `.env` file created with production values
- [ ] App built (`npm run build`)
- [ ] App started with PM2 (`npm run pm2:start`)
- [ ] Auto-start enabled (`pm2 startup && pm2 save`)
- [ ] Firewall allows port 80/5000
- [ ] (Optional) Nginx configured

🎉 **Your app should now be running 24/7!**
