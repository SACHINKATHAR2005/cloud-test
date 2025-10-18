# 🚀 PM2 & Winston Guide - Super Simple!

## 📚 **WINSTON - What it does?**
Winston saves logs to files (like a diary). You can check errors later!

### Files created:
- `logs/error.log` - Only errors
- `logs/combined.log` - Everything
- `logs/pm2-error.log` - PM2 errors
- `logs/pm2-out.log` - PM2 console output

---

## 🚀 **PM2 - How to Use?**

### **Step 1: Build your app first**
```bash
npm run build
```

### **Step 2: Start with PM2 (Production)**
```bash
npm run pm2:start
```

### **Step 3: Check if it's running**
```bash
pm2 list
```

### **Other useful commands:**

#### 📊 **View logs (real-time)**
```bash
npm run pm2:logs
```

#### 🔄 **Restart app**
```bash
npm run pm2:restart
```

#### ⏹️ **Stop app**
```bash
npm run pm2:stop
```

#### 🗑️ **Delete app from PM2**
```bash
npm run pm2:delete
```

#### 📈 **Monitor CPU, Memory, etc.**
```bash
npm run pm2:monitor
```

---

## 🎯 **When to use what?**

| Situation | Command |
|-----------|---------|
| 👨‍💻 Developing locally | `npm run dev` (nodemon) |
| 🧪 Testing production build | `npm run build` then `npm start` |
| 🚀 Running on VM/Server | `npm run build` then `npm run pm2:start` |

---

## 🔧 **On Your VM (Cloud Setup)**

### Install PM2 globally:
```bash
npm install -g pm2
```

### Start your app:
```bash
cd /path/to/your/app
npm run build
npm run pm2:start
```

### Auto-start on server reboot:
```bash
pm2 startup
pm2 save
```

Now even if your VM restarts, PM2 will automatically start your app! 🎉

---

## 🐛 **Debugging**

### View error logs:
```bash
cat logs/error.log
```

### View all logs:
```bash
cat logs/combined.log
```

### View PM2 logs:
```bash
npm run pm2:logs
```

---

## ✅ **Summary:**
- **Winston** = Saves logs to files (errors, info, everything)
- **PM2** = Keeps your app running 24/7, auto-restarts if it crashes
- Use `npm run dev` for development
- Use `npm run pm2:start` for production (VM)
