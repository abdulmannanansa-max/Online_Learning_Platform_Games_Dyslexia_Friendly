# EduQuest Deployment Guide

This guide covers deploying the EduQuest Rural Learning Platform to production.

## 🚀 Quick Deployment

### Prerequisites
- Node.js (v16 or higher)
- npm or yarn
- A hosting service (Vercel, Netlify, Heroku, etc.)

### Frontend Deployment

#### Option 1: Vercel (Recommended)
1. **Connect to Vercel**
   ```bash
   npm install -g vercel
   vercel login
   vercel
   ```

2. **Configure Environment Variables**
   - `REACT_APP_API_URL`: Your backend API URL
   - `REACT_APP_ENVIRONMENT`: production

#### Option 2: Netlify
1. **Build the project**
   ```bash
   npm run build
   ```

2. **Deploy to Netlify**
   - Drag and drop the `build` folder to Netlify
   - Or connect your GitHub repository

#### Option 3: GitHub Pages
1. **Install gh-pages**
   ```bash
   npm install --save-dev gh-pages
   ```

2. **Add deploy script to package.json**
   ```json
   "scripts": {
     "deploy": "gh-pages -d build"
   }
   ```

3. **Deploy**
   ```bash
   npm run build
   npm run deploy
   ```

### Backend Deployment

#### Option 1: Heroku
1. **Install Heroku CLI**
   ```bash
   npm install -g heroku
   heroku login
   ```

2. **Create Heroku app**
   ```bash
   cd backend
   heroku create eduquest-backend
   ```

3. **Deploy**
   ```bash
   git add .
   git commit -m "Deploy backend"
   git push heroku main
   ```

#### Option 2: Railway
1. **Connect to Railway**
   ```bash
   npm install -g @railway/cli
   railway login
   railway init
   ```

2. **Deploy**
   ```bash
   railway up
   ```

#### Option 3: DigitalOcean App Platform
1. **Create app.yaml**
   ```yaml
   name: eduquest-backend
   services:
   - name: api
     source_dir: backend
     github:
       repo: your-username/eduquest
       branch: main
     run_command: npm start
     environment_slug: node-js
     instance_count: 1
     instance_size_slug: basic-xxs
     envs:
     - key: NODE_ENV
       value: production
   ```

## 🔧 Environment Configuration

### Frontend Environment Variables
Create `.env.production` file:
```
REACT_APP_API_URL=https://your-backend-url.com
REACT_APP_ENVIRONMENT=production
```

### Backend Environment Variables
Create `.env` file in backend directory:
```
PORT=3001
NODE_ENV=production
FRONTEND_URL=https://your-frontend-url.com
JWT_SECRET=your-production-secret-key
```

## 📊 Production Optimizations

### Frontend Optimizations
1. **Enable Gzip compression**
2. **Optimize images** (WebP format)
3. **Enable caching** for static assets
4. **Use CDN** for faster loading

### Backend Optimizations
1. **Enable compression** (gzip)
2. **Set up rate limiting**
3. **Configure CORS** properly
4. **Use HTTPS** in production
5. **Set up monitoring**

## 🗄️ Database Setup (Future)

### MongoDB Atlas
1. Create MongoDB Atlas account
2. Create cluster
3. Get connection string
4. Update backend configuration

### PostgreSQL
1. Set up PostgreSQL database
2. Run migrations
3. Update connection string

## 🔒 Security Considerations

### Frontend Security
- Use HTTPS in production
- Implement Content Security Policy (CSP)
- Sanitize user inputs
- Use environment variables for sensitive data

### Backend Security
- Use Helmet.js for security headers
- Implement rate limiting
- Validate all inputs
- Use JWT for authentication
- Hash passwords with bcrypt
- Use HTTPS only

## 📈 Monitoring and Analytics

### Application Monitoring
- Set up error tracking (Sentry)
- Monitor performance (New Relic)
- Set up uptime monitoring

### Analytics
- Google Analytics for user behavior
- Custom analytics for learning progress
- Performance metrics

## 🚀 CI/CD Pipeline

### GitHub Actions Example
```yaml
name: Deploy to Production

on:
  push:
    branches: [main]

jobs:
  deploy-frontend:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v2
      - name: Setup Node.js
        uses: actions/setup-node@v2
        with:
          node-version: '16'
      - name: Install dependencies
        run: npm install
      - name: Build
        run: npm run build
      - name: Deploy to Vercel
        uses: amondnet/vercel-action@v20
        with:
          vercel-token: ${{ secrets.VERCEL_TOKEN }}
          vercel-org-id: ${{ secrets.ORG_ID }}
          vercel-project-id: ${{ secrets.PROJECT_ID }}

  deploy-backend:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v2
      - name: Deploy to Heroku
        uses: akhileshns/heroku-deploy@v3.12.12
        with:
          heroku_api_key: ${{ secrets.HEROKU_API_KEY }}
          heroku_app_name: "eduquest-backend"
          heroku_email: "your-email@example.com"
```

## 🌐 Domain and DNS

### Custom Domain Setup
1. **Purchase domain** from registrar
2. **Configure DNS** records
3. **Set up SSL certificate** (Let's Encrypt)
4. **Update CORS** settings

### Subdomain Configuration
- `app.eduquest.com` - Frontend
- `api.eduquest.com` - Backend
- `admin.eduquest.com` - Teacher portal

## 📱 Mobile App Deployment (Future)

### React Native
1. Set up React Native project
2. Configure for iOS/Android
3. Deploy to app stores

### PWA Deployment
1. Add service worker
2. Configure manifest.json
3. Enable offline functionality

## 🔄 Backup and Recovery

### Database Backups
- Automated daily backups
- Point-in-time recovery
- Cross-region replication

### File Storage
- Cloud storage (AWS S3, Google Cloud)
- CDN for content delivery
- Backup strategies

## 📊 Performance Optimization

### Frontend Performance
- Code splitting
- Lazy loading
- Image optimization
- Bundle analysis

### Backend Performance
- Database indexing
- Query optimization
- Caching strategies
- Load balancing

## 🚨 Troubleshooting

### Common Issues
1. **CORS errors** - Check backend CORS configuration
2. **Build failures** - Check Node.js version
3. **Environment variables** - Verify all required variables are set
4. **Database connections** - Check connection strings

### Debug Mode
```bash
# Frontend debug
REACT_APP_DEBUG=true npm start

# Backend debug
DEBUG=* npm start
```

## 📞 Support

For deployment issues:
1. Check logs in hosting platform
2. Verify environment variables
3. Test locally first
4. Contact support team

---

**Happy Deploying! 🚀**
