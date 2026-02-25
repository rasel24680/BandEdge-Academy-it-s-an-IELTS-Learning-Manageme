# IELTS LMS - Quick Start Guide

## Complete Setup Instructions

### 1. Prerequisites Check
Before starting, make sure you have:
- [ ] Node.js installed (check with: `node --version` - should be v14+)
- [ ] npm installed (check with: `npm --version` - should be v6+)
- [ ] MySQL installed (check with: `mysql --version` - should be v8.0+)
- [ ] MySQL running as a service

### 2. Database Setup (IMPORTANT FIRST!)

#### Option A: Using MySQL Command Line
```bash
# Start MySQL
mysql -u root -p

# Paste entire contents of config/schema.sql
```

#### Option B: Using MySQL Workbench
1. Open MySQL Workbench
2. Connect to your MySQL instance
3. File → Open SQL Script → Select `config/schema.sql`
4. Execute the script

#### Option C: Command Line Import
```bash
mysql -u root -p ielts_lms < config/schema.sql
```

**Verify database creation:**
```sql
mysql -u root -p
mysql> SHOW DATABASES;
mysql> USE ielts_lms;
mysql> SHOW TABLES;
```

### 3. Node.js Setup

```bash
# Navigate to project directory
cd e:\prac\ielts-lms

# Install dependencies
npm install

# This will install:
# - express: Web framework
# - mysql2: Database driver
# - bcrypt: Password hashing
# - express-session: Session management
# - multer: File uploads
# - body-parser: Request parsing
# - cors: Cross-origin requests
```

### 4. Update Configuration (if needed)

Edit `config/database.js` if your MySQL credentials are different:
```javascript
const pool = mysql.createPool({
  host: 'localhost',      // or your MySQL host
  user: 'root',           // or your MySQL username
  password: '',           // your MySQL password
  database: 'ielts_lms',  // or custom database name
  // ... rest stays same
});
```

### 5. Start the Server

```bash
# Production mode
npm start

# Development mode (with auto-reload)
npm run dev
```

You should see:
```
Server running on http://localhost:3000
Make sure MySQL database is running and schema.sql is imported
```

### 6. Access the Application

Open in browser: `http://localhost:3000`

## Testing the Application

### Student Signup & Login
1. Click "Sign Up" → Create new account
2. Login with created account
3. Explore student dashboard

### Admin Login
1. Click login → Select "Admin" role
2. **Email:** mezabur284352@gmail.com
3. **Password:** Rasel123
4. Explore admin dashboard

## Typical Workflow

### For Admin:
1. Login as admin
2. Create courses (Courses section)
3. Upload materials (Materials section)
4. Create assignments and mock tests
5. View student enrollments and submissions

### For Student:
1. Signup and create account
2. Browse courses (Courses page)
3. Enroll in courses
4. Access materials and assignments
5. Submit assignments
6. Attempt mock tests
7. Track progress on dashboard

## File Structure Quick Reference

```
ielts-lms/
├── server.js              ← Main entry point
├── package.json           ← Dependencies
├── .env                   ← Configuration
├── config/
│   ├── database.js        ← DB connection
│   └── schema.sql         ← Database structure
├── middleware/
│   ├── auth.js            ← Authentication middleware
│   ├── admin.js           ← Admin check middleware
│   └── upload.js          ← File upload handler
├── models/                ← Database operations
├── controllers/           ← Business logic
├── routes/                ← API endpoints
└── public/
    ├── css/styles.css     ← Global styling
    ├── js/api.js          ← JavaScript utilities
    └── *.html             ← HTML pages
```

## API Testing

### Using Browser Console or Postman

#### Signup
```
POST http://localhost:3000/api/auth/signup
Body: {
  "name": "John Doe",
  "email": "john@example.com",
  "password": "password123",
  "confirmPassword": "password123"
}
```

#### Login
```
POST http://localhost:3000/api/auth/login
Body: {
  "email": "john@example.com",
  "password": "password123",
  "role": "student"
}
```

#### Get Courses
```
GET http://localhost:3000/api/courses/all
```

## Common Issues & Solutions

### Issue: "Cannot find module 'express'"
**Solution:** Run `npm install` to install dependencies

### Issue: "Database connection failed"
**Solution:**
1. Verify MySQL is running
2. Check database credentials in database.js
3. Ensure ielts_lms database exists: `SHOW DATABASES;`

### Issue: "Port 3000 already in use"
**Solution:**
- Change PORT in server.js to 3001 (or another port)
- Or kill process: `lsof -i :3000` then `kill -9 <PID>`

### Issue: "Cannot POST /api/auth/signup"
**Solution:** Make sure server is running and MySQL is connected

### Issue: "File upload not working"
**Solution:**
1. Verify `public/uploads` directory exists
2. Check permissions on uploads folder
3. Ensure file size is under 50MB

## Environment Variables

The `.env` file is pre-configured. Key variables:

```
NODE_ENV=development       # or 'production'
PORT=3000                  # Server port
DB_HOST=localhost          # MySQL host
DB_USER=root               # MySQL username
DB_PASSWORD=               # MySQL password
DB_NAME=ielts_lms          # Database name
SESSION_SECRET=...         # Session encryption key
```

## Performance Tips

1. **Database Indexing:** Already optimized in schema.sql
2. **File Upload Limit:** Set to 50MB in middleware/upload.js
3. **Session Timeout:** Set to 24 hours (can modify in server.js)
4. **Database Connections:** Pool of 10 connections (in database.js)

## Security Notes

✅ Passwords hashed with bcrypt (10 salt rounds)
✅ SQL injection prevention with prepared statements  
✅ Session authentication for protected routes
✅ Admin middleware for sensitive operations
✅ File upload validation and size limits

⚠️ For production, update:
- SESSION_SECRET in .env
- CORS settings in server.js
- Database credentials
- Enable HTTPS
- Add rate limiting

## Deployment Preparation

To deploy to production:

1. Update .env to production settings
2. Set `NODE_ENV=production`
3. Update database to production server
4. Enable HTTPS
5. Add environment variables to hosting platform
6. Use process manager like PM2: `npm install -g pm2`

## Getting Help

- Check console for error messages: `F12` → Console tab
- Check server logs in terminal
- Review database queries: Check MySQL logs
- Common error codes in API responses

## Next Steps

1. ✅ Database setup complete
2. ✅ Server running
3. → Create test admin account
4. → Test all features
5. → Customize styling/branding
6. → Deploy to production

---

**Good luck with your IELTS LMS! 🚀**
