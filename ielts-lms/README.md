# BandEdge Academy LMS - Learning Management System

A comprehensive Learning Management System (LMS) for IELTS coaching built with Node.js, Express.js, MySQL, HTML, CSS, and Vanilla JavaScript.

## Features

### Public Pages
- **Home Page**: Hero section, IELTS modules overview, pricing, testimonials
- **Courses Page**: Browse all available courses with filtering by module
- **About Page**: Team information and company details
- **Contact Page**: Contact form and business information
- **Login Page**: Role-based login (Student/Admin) with demo credentials
- **Signup Page**: Student registration

### Authentication
- Email-based registration
- Bcrypt password hashing
- Session-based authentication
- Role-based access control (Student/Admin)
- Default admin account included

### Student Dashboard
- View enrolled courses
- Access study materials
- Submit assignments
- Track progress
- Attempt mock tests
- View feedback on submissions

### Admin Dashboard
- Create/Edit/Delete courses
- Upload study materials
- Create assignments and mock tests
- Review student submissions
- View all students and enrollments
- Track course analytics

### Modern UI Features
- Glassmorphism card design
- Gradient backgrounds
- Responsive layout
- Smooth animations
- Dark theme with gold accents
- Sidebar navigation

## Tech Stack

**Frontend:**
- HTML5
- CSS3 (with Glassmorphism effects)
- Vanilla JavaScript
- Responsive Design

**Backend:**
- Node.js
- Express.js
- MySQL (MySQL2/Promise)
- Bcrypt (password hashing)
- Express Session (authentication)
- Multer (file uploads)

**Database:**
- MySQL (8.0+)
- 10 main tables with foreign key relationships

## Project Structure

```
ielts-lms/
├── public/
│   ├── css/
│   │   └── styles.css
│   ├── js/
│   │   └── api.js
│   ├── uploads/
│   ├── index.html
│   ├── login.html
│   ├── signup.html
│   ├── courses.html
│   ├── about.html
│   ├── contact.html
│   ├── student-dashboard.html
│   └── admin-dashboard.html
├── config/
│   ├── database.js
│   └── schema.sql
├── middleware/
│   ├── auth.js
│   ├── admin.js
│   └── upload.js
├── models/
│   ├── User.js
│   ├── Course.js
│   ├── Enrollment.js
│   ├── Material.js
│   ├── Assignment.js
│   └── MockTest.js
├── controllers/
│   ├── authController.js
│   ├── studentController.js
│   ├── adminController.js
│   └── courseController.js
├── routes/
│   ├── authRoutes.js
│   ├── courseRoutes.js
│   ├── studentRoutes.js
│   └── adminRoutes.js
├── server.js
├── package.json
├── .env
└── .gitignore
```

## Installation & Setup

### Prerequisites
- Node.js (v14 or higher)
- MySQL Server (v8.0 or higher)
- npm or yarn

### Step 1: Clone and Navigate
```bash
cd ielts-lms
```

### Step 2: Install Dependencies
```bash
npm install
```

### Step 3: Setup MySQL Database
1. Open MySQL and create the database:
```sql
mysql -u root -p
```

2. Copy all SQL from `config/schema.sql` and run it:
```sql
-- Copy entire content from config/schema.sql and paste here
```

Or use command line:
```bash
mysql -u root -p < config/schema.sql
```

### Step 4: Configure Environment
The `.env` file is already configured. Update if needed:
```
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=your_mysql_password
DB_NAME=ielts_lms
```

### Step 5: Start the Server
```bash
npm start
```

Or for development with auto-reload:
```bash
npm install -g nodemon
npm run dev
```

The server will run on: `http://localhost:3000`

## Database Schema

### Users
- id, name, email, password, role, profile_picture, bio, created_at

### Courses
- id, title, description, module, instructor_id, price, duration_weeks, level, thumbnail, created_at

### Enrollments
- id, student_id, course_id, enrollment_date, progress, status

### Materials
- id, course_id, title, description, file_path, file_type, uploaded_by, created_at

### Assignments
- id, course_id, title, description, due_date, created_by, created_at

### Assignment_Submissions
- id, assignment_id, student_id, submission_file, submission_text, submitted_at, status, feedback, score, graded_by

### Mock_Tests
- id, course_id, title, description, duration_minutes, total_marks, created_by, created_at

### Mock_Test_Attempts
- id, mock_test_id, student_id, score, attempt_date, status

### Announcements
- id, title, content, created_by, created_at

## Default Admin Login

**Email:** mezabur284352@gmail.com  
**Password:** Rasel123

## API Endpoints

### Authentication
- `POST /api/auth/signup` - Register new student
- `POST /api/auth/login` - Login with email and role
- `GET /api/auth/logout` - Logout user
- `GET /api/auth/profile` - Get current user profile

### Courses
- `GET /api/courses/all` - Get all courses
- `GET /api/courses/:courseId` - Get course details
- `GET /api/courses/module/:module` - Get courses by module
- `GET /api/courses/:courseId/materials` - Get course materials
- `GET /api/courses/:courseId/assignments` - Get course assignments
- `GET /api/courses/:courseId/mock-tests` - Get course mock tests

### Student
- `GET /api/student/dashboard` - Get student dashboard
- `GET /api/student/courses` - Get enrolled courses
- `POST /api/student/enroll` - Enroll in course

### Admin
- `GET /api/admin/students` - Get all students
- `GET /api/admin/courses` - Get all courses
- `GET /api/admin/enrollments` - Get all enrollments
- `POST /api/admin/course/create` - Create course
- `PUT /api/admin/course/:courseId` - Update course
- `DELETE /api/admin/course/:courseId` - Delete course
- `POST /api/admin/material/upload` - Upload material
- `POST /api/admin/assignment/create` - Create assignment
- `POST /api/admin/mock-test/create` - Create mock test
- `PUT /api/admin/submission/:submissionId/feedback` - Grade assignment

## Features Implemented

✅ User Authentication (Login/Signup)
✅ Role-Based Access Control
✅ Student Dashboard with course tracking
✅ Admin Dashboard with full management
✅ Course Management (CRUD)
✅ Material Upload
✅ Assignment System
✅ Mock Test Creation
✅ Progress Tracking
✅ Responsive Design
✅ Modern UI with Glassmorphism
✅ File Upload with Multer
✅ Password Hashing with Bcrypt
✅ Session Management

## Styling & Design

- **Primary Color:** Deep Blue (#1e3a8a)
- **Secondary Color:** White (#f8fafc)
- **Accent Color:** Light Gold (#fbbf24)
- **Effects:** Glassmorphism with blur backdrop filters
- **Responsive:** Mobile-first approach with media queries

## Security Considerations

- Passwords are hashed using bcrypt (salt rounds: 10)
- SQL injection prevention via prepared statements
- Session-based authentication with httpOnly cookies
- Admin middleware for protected routes
- File upload validation

## Future Enhancements

- Payment integration (Stripe/PayPal)
- Video streaming for lessons
- Real-time messaging/chat
- Email notifications
- Mobile app
- Advanced analytics
- Certificate generation
- Discussion forums

## Troubleshooting

### MySQL Connection Error
- Ensure MySQL is running
- Check DB credentials in config/database.js
- Verify database was created from schema.sql

### Port Already in Use
- Change PORT in server.js or .env
- Or kill process: `lsof -i :3000` then `kill -9 <PID>`

### File Upload Issues
- Ensure `public/uploads` directory exists and is writable
- Check file size limits in middleware/upload.js

## Support

For issues or questions, please contact: info@ieltmaster.com

## License

This project is proprietary and for educational use only.

---

Built with ❤️ for IELTS learners worldwide
