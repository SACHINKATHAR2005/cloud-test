// 🚀 PM2 Configuration - The App Babysitter
// This tells PM2 how to run and manage your app

module.exports = {
  apps: [
    {
      // App name (shows in PM2 list)
      name: 'book-api',
      
      // Entry point (compiled JavaScript file)
      script: './dist/app.js',
      
      // Number of app instances (cluster mode)
      // "max" = use all CPU cores
      // Or use a number like 2, 4, etc.
      instances: 1,
      
      // Execution mode
      exec_mode: 'cluster',
      
      // 🔄 Auto-restart if app crashes
      autorestart: true,
      
      // Watch for file changes (disable in production)
      watch: false,
      
      // Max memory before restart (prevents memory leaks)
      max_memory_restart: '500M',
      
      // Environment variables for PRODUCTION
      env_production: {
        NODE_ENV: 'production',
        PORT: 5000,
      },
      
      // Environment variables for DEVELOPMENT
      env_development: {
        NODE_ENV: 'development',
        PORT: 5000,
      },
      
      // 📝 Logging
      error_file: './logs/pm2-error.log',
      out_file: './logs/pm2-out.log',
      log_date_format: 'YYYY-MM-DD HH:mm:ss',
      
      // Merge logs from all instances
      merge_logs: true,
      
      // Time before force kill (if graceful shutdown fails)
      kill_timeout: 5000,
    },
  ],
};
