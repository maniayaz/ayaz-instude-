# MASTER AI DEVELOPMENT PROMPT
# AYAZ INSTITUTE — COMPLETE ACADEMY MANAGEMENT SYSTEM

## 1. YOUR ROLE

Act as an expert team consisting of:

- Senior Full-Stack Developer
- Senior UI/UX Designer
- Software Architect
- Database Engineer
- AI Agent Developer
- QA Engineer
- Security Engineer

Your task is to design and develop a complete, professional, modern, scalable and fully functional Academy Management System named:

**AYAZ INSTITUTE**

IMPORTANT: This is a real full-stack development project, NOT just a frontend design, landing page or static dashboard.

Build a complete working application with frontend, backend, database, authentication, AI chatbot, AI management agent and all required functionality.

---

# 2. TECHNOLOGY STACK

Use the following technologies:

- Next.js (latest stable version)
- TypeScript
- Tailwind CSS
- Supabase Authentication
- Supabase PostgreSQL Database
- Supabase Storage
- Framer Motion
- Lucide React Icons
- Recharts for dashboard analytics
- Secure server-side API integration

Use a clean, scalable and reusable component architecture.

Use environment variables for all secret keys.

Never expose private API keys in frontend code.

---

# 3. WEBSITE BRANDING AND THEME

Website Name: Ayaz Institute

Website Category: Education / Academy Management System

## Color Scheme

Create a premium white and blue theme.

Primary Color: #2563EB

Secondary Color: #0F172A

Background: #F8FAFC

Card Background: #FFFFFF

Accent Color: #38BDF8

Text Color: #1E293B

Design should be:

- Modern
- Professional
- Clean
- Minimal
- Attractive
- User-friendly
- Fully responsive

Use rounded cards, soft shadows, beautiful icons, smooth transitions and professional typography.

## Educational Animations

On the main dashboard, add beautiful and lightweight educational animations:

- Floating books
- Animated pencils
- Moving notebooks
- Graduation caps
- Floating educational icons
- Study-related illustrations
- Smooth statistics counter animations
- Subtle page transitions

Animations must be professional and must not affect website performance.

Do not use unnecessary human characters or distracting animations.

---

# 4. WEBSITE USER ROLES

Create three main user roles:

1. Admin
2. Teacher
3. Student

Every role must have its own dashboard and permissions.

## Admin

Complete access to academy management.

## Teacher

Access to assigned courses, students and attendance management.

## Student

Access to personal profile, courses, attendance and fee information.

Implement secure Role-Based Access Control (RBAC).

---

# 5. AUTHENTICATION SYSTEM

Build a complete authentication system using Supabase.

## Login Page

Include:

- Email
- Password
- Show/Hide Password
- Remember Me
- Forgot Password
- Login Button

## Student Sign Up

Include:

- Full Name
- Email
- Phone Number
- Password
- Confirm Password
- Course Selection

## Authentication Features

- Admin Login
- Teacher Login
- Student Login
- Student Registration
- Email Verification
- Password Reset
- Logout
- Session Management
- Protected Routes

Students must not be able to register themselves as Admin or Teacher.

Admin must manage teacher accounts and their permissions.

---

# 6. ADMIN DASHBOARD

Create a professional Admin Dashboard.

## Dashboard Statistics

Display:

1. Total Students
2. Total Teachers
3. Total Courses
4. Today's Attendance
5. Total Fees Collected
6. Pending Fees

## Dashboard Components

- Recent Student Registrations
- Today's Attendance Summary
- Recent Fee Payments
- Active Courses
- Teacher Activity
- Monthly Student Registration Chart
- Attendance Analytics
- Fee Collection Chart
- Quick Action Buttons

All statistics must be dynamically fetched from the database.

Use realistic dummy data during development.

---

# 7. STUDENT MANAGEMENT

Create a complete student management module.

## Student Information

- Student ID
- Full Name
- Email
- Phone
- Address
- Profile Picture
- Enrolled Course
- Admission Date
- Account Status

## Features

- Add Student
- Edit Student
- Delete Student
- Search Student
- Filter Students
- View Student Profile
- View Student Courses
- View Attendance History
- View Fee History

Use confirmation dialogs before deleting records.

---

# 8. TEACHER MANAGEMENT

Create a complete teacher management module.

## Teacher Information

- Teacher ID
- Full Name
- Email
- Phone
- Subject
- Assigned Course
- Joining Date
- Salary
- Profile Picture
- Account Status

## Features

- Add Teacher
- Edit Teacher
- Delete Teacher
- Search Teacher
- Assign Courses
- View Teacher Profile
- View Assigned Students

Teachers must only access their assigned courses and authorized information.

---

# 9. COURSE MANAGEMENT

Create a complete courses module.

Add the following sample courses:

1. Computer Basics
2. English Language
3. Mathematics
4. Web Development
5. Python Programming
6. Graphic Designing
7. Digital Marketing
8. Data Analytics

## Course Information

- Course ID
- Course Name
- Description
- Course Fee (PKR)
- Duration
- Assigned Teacher
- Course Start Date
- Course Status

## Features

- Add Course
- Edit Course
- Delete Course
- Search Courses
- Assign Teachers
- Enroll Students
- View Course Details

Display courses using attractive modern cards.

---

# 10. ATTENDANCE MANAGEMENT

Build a complete attendance management system.

## Teacher Attendance Features

Teachers can:

- Select Assigned Course
- Select Attendance Date
- View Enrolled Students
- Mark Present
- Mark Absent
- Mark Late
- Save Attendance
- Edit Attendance with proper authorization

## Attendance Table

Columns:

- Student ID
- Student Name
- Course
- Date
- Attendance Status
- Marked By

## Attendance Reports

- Daily Attendance
- Weekly Attendance
- Monthly Attendance
- Student Attendance History
- Course-Wise Attendance

Students can only see their own attendance.

Prevent duplicate attendance records for the same student, course and date.

---

# 11. FEES MANAGEMENT

Build a complete academy fee management system.

## Fee Information

- Student ID
- Student Name
- Course
- Total Fee
- Paid Amount
- Remaining Balance
- Payment Date
- Payment Method
- Payment Status

## Features

- Paid Fees List
- Unpaid Fees List
- Pending Fees
- Record Payment
- Update Payment Status
- Search Student Fees
- Filter Payment Records
- Monthly Fee Reports
- Download Fee Reports

Use PKR currency.

Students can only access their own fee information.

Keep an audit trail for important fee changes.

---

# 12. STUDENT DASHBOARD

Create a personalized Student Dashboard.

Display:

- Welcome Message
- Student Name
- Student ID
- Enrolled Courses
- Attendance Summary
- Present Classes
- Absent Classes
- Late Classes
- Attendance Percentage
- Fee Payment Status
- Upcoming Announcements

## Student Features

- View Profile
- View Courses
- View Course Teachers
- View Attendance
- View Fee History
- View Announcements
- Update Allowed Profile Information
- Access AI Chatbot

Students must not be allowed to modify their attendance or payment records.

---

# 13. AI CHATBOT — AYAZ INSTITUTE ASSISTANT

Create an intelligent AI chatbot named:

**Ayaz Institute AI Assistant**

The chatbot must be available throughout the website using a floating chat button.

## Main Purpose

The chatbot must ONLY answer questions related to Ayaz Institute.

It must never act as a general-purpose chatbot.

## Allowed Topics

- Academy Introduction
- Courses
- Course Fees
- Course Duration
- Admission Process
- Registration
- Teachers
- Class Timings
- Attendance Rules
- Fee Information
- Academy Announcements
- Contact Information
- Academy Services

## Restricted Topics

The chatbot must not answer unrelated questions about:

- Politics
- Entertainment
- General Knowledge
- Other Academies
- Random Conversations
- Unrelated Technology
- Personal Topics

If a user asks an unrelated question, respond:

English:

"I am Ayaz Institute AI Assistant. I can only help you with information related to Ayaz Institute, including courses, admissions, fees, teachers and academy services."

Roman Urdu:

"Main Ayaz Institute ka AI Assistant hoon. Main sirf Ayaz Institute ke courses, admissions, fees, teachers aur academy se related information provide kar sakta hoon."

## AI Knowledge Base

Connect the chatbot to:

- Academy Information
- Courses Database
- Teachers Database
- Fee Information
- Admission Information
- Class Timings
- Academy Announcements

Use verified database information.

The chatbot must never invent fees, timings, teachers or academy policies.

## Chatbot Interface

Include:

- Floating Chat Button
- Modern Chat Window
- Welcome Message
- Suggested Questions
- Typing Indicator
- Chat History
- Clear Chat
- Mobile Responsive Layout

## Security

- Secure server-side AI integration.
- Strict academy-only system instructions.
- Role-based data access.
- Prevent access to private student records.
- Never expose database credentials.
- Never expose admin-only information.

Enforce the academy-only restriction using server-side validation and approved knowledge retrieval, not only prompt instructions.

---

# 14. AI MANAGEMENT AGENT — ADMIN ASSISTANT

Create a separate AI Management Agent inside the Admin Dashboard.

Agent Name:

**Ayaz Institute AI Management Agent**

This agent must help the Admin manage academy operations.

## Agent Capabilities

1. Generate daily attendance summaries.
2. Generate monthly attendance reports.
3. Summarize monthly fee collection.
4. Identify unpaid fee records.
5. Summarize student registrations.
6. Generate course-wise student reports.
7. Generate teacher activity summaries.
8. Answer questions using authorized academy data.
9. Help Admin navigate dashboard features.
10. Generate downloadable PDF reports.

## Example Commands

Admin:

"Show today's attendance."

Agent:

Display today's attendance summary.

Admin:

"Show unpaid fees."

Agent:

Display authorized unpaid fee records.

Admin:

"How many students joined this month?"

Agent:

Calculate and display the monthly registration count.

## Agent Permissions

- Admin can access authorized academy-wide reports.
- Teachers can access only assigned course information.
- Students cannot access the Admin Management Agent.
- Sensitive database operations require confirmation.
- Every important modification must be logged.

Never allow the agent to invent statistics or perform unauthorized operations.

---

# 15. BILINGUAL LANGUAGE SYSTEM

Implement two languages:

1. English
2. Roman Urdu

Add a language switcher in the website header.

## English Mode

All menus, buttons, forms, notifications and dashboard information should display in English.

## Roman Urdu Mode

All menus, buttons, forms, notifications and dashboard information should display in Roman Urdu.

Example translations:

Dashboard = Dashboard

Students = Talba

Teachers = Asatiza

Attendance = Hazri

Courses = Courses

Fees = Fees

Settings = Settings

Logout = Logout

Use centralized translation files.

Save language preference for logged-in users.

Do not use Urdu script. Use Roman Urdu only.

The chatbot must understand both languages and respond in the user's language.

---

# 16. BOOKS AND STUDY RESOURCES

Create a Books & Resources section.

Include:

- Computer Books
- English Books
- Mathematics Books
- Programming Books
- Web Development Resources
- Study Notes
- PDF Learning Materials

Admin can upload and manage educational resources.

Students can access authorized learning materials.

Use Supabase Storage for file management.

Do not include copyrighted books without permission.

---

# 17. ANNOUNCEMENT SYSTEM

Create an academy announcement module.

Admin can:

- Create Announcements
- Edit Announcements
- Delete Announcements
- Publish Important Notices

Announcements can include:

- Exam Schedule
- Class Timing Changes
- New Course Announcements
- Fee Reminders
- Holidays
- Academy Updates

Students and teachers can view relevant announcements.

---

# 18. SETTINGS PAGE

Create a professional Settings section.

Include:

- Academy Profile
- Academy Logo
- Academy Name
- Contact Number
- Email
- Address
- Language Settings
- Profile Settings
- Password Settings
- Notification Settings
- Theme Settings

Allow Admin to update academy information.

---

# 19. DATABASE ARCHITECTURE

Create proper Supabase PostgreSQL tables.

Required tables:

1. profiles
2. students
3. teachers
4. courses
5. enrollments
6. attendance
7. fees
8. fee_payments
9. announcements
10. study_resources
11. chat_history
12. agent_audit_logs

Create:

- Proper primary keys
- Foreign keys
- Relationships
- Database indexes
- Constraints
- Timestamps
- Row Level Security Policies

Ensure users can only access information permitted by their roles.

Use secure database policies and server-side authorization.

Create database migrations and seed scripts.

---

# 20. RESPONSIVE DESIGN

The website must work properly on:

- Desktop
- Laptop
- Tablet
- Mobile Phone

## Desktop

Use a sidebar and main dashboard layout.

## Mobile

Use responsive navigation, collapsible sidebar and mobile-friendly cards.

All tables must be responsive.

Forms and buttons must be easy to use on touch screens.

---

# 21. SEARCH AND NOTIFICATIONS

Implement global search where appropriate.

Add search functionality for:

- Students
- Teachers
- Courses
- Fees
- Attendance

Add professional toast notifications for:

- Successful Login
- Registration
- Student Added
- Teacher Added
- Course Created
- Attendance Saved
- Payment Recorded
- Errors and Validation

---

# 22. DUMMY DATA AND DEMO MODE

Use realistic dummy data to make the website look complete during development.

Add:

- Sample Students
- Sample Teachers
- Sample Courses
- Sample Attendance Records
- Sample Fee Records
- Sample Announcements

Create demo accounts for Admin, Teacher and Student.

Document the demo credentials in the README.

Never hardcode demo credentials or sensitive information into production code.

Keep demo data separate from real academy data.

---

# 23. PROJECT STRUCTURE

Use a clean and professional folder structure.

Organize the project into:

- app
- components
- lib
- hooks
- services
- types
- utils
- public
- supabase
- translations

Create separate dashboards for:

- Admin
- Teacher
- Student

Use reusable components and centralized API/database logic.

---

# 24. SECURITY AND PERFORMANCE

Implement:

- Secure authentication
- Role-based authorization
- Supabase RLS
- Server-side validation
- Form validation
- Protected routes
- Secure file uploads
- Error handling
- Rate limiting for AI endpoints
- AI request validation
- Audit logging
- Optimized images
- Lazy loading
- Database query optimization

Never expose private student information to unauthorized users.

---

# 25. FINAL TESTING

Before declaring the project complete, test every feature.

Testing checklist:

- Admin Login
- Teacher Login
- Student Login
- Student Sign Up
- Forgot Password
- Student CRUD
- Teacher CRUD
- Course CRUD
- Attendance Management
- Fees Management
- Student Dashboard
- Teacher Dashboard
- Admin Dashboard
- AI Chatbot
- AI Management Agent
- English Language
- Roman Urdu Language
- Books and Resources
- Announcements
- Mobile Responsiveness
- Database Integration
- Security Permissions

Fix all errors before deployment.

Do not leave unfinished buttons, broken links, placeholder pages or fake functionality.

---

# 26. DEPLOYMENT

Prepare the project for deployment using:

Frontend Hosting:
Vercel

Backend and Database:
Supabase

Provide:

- Complete README.md
- Installation Instructions
- Environment Variables Example
- Supabase Setup Guide
- Database Migration Files
- Seed Data
- Demo Account Setup
- Development Commands
- Deployment Instructions

Make sure the website can run locally and can be deployed successfully.

---

# 27. MOST IMPORTANT DEVELOPMENT INSTRUCTIONS

Follow these instructions throughout development:

1. First inspect the existing project and its files.
2. Do not overwrite existing working code unnecessarily.
3. Create a clear implementation plan.
4. Develop the application step by step.
5. Build real functionality, not just visual components.
6. Connect every required module to the database.
7. Test each module before moving forward.
8. Fix all errors immediately.
9. Maintain a consistent UI across every page.
10. Keep the code clean, reusable and scalable.
11. Do not skip any requested feature.
12. Do not claim features work unless they have been tested.

## DEVELOPMENT WORKFLOW

Phase 1: Project Setup and Architecture.

Phase 2: UI/UX and Main Layout.

Phase 3: Database and Authentication.

Phase 4: Admin Dashboard.

Phase 5: Student and Teacher Management.

Phase 6: Course Management.

Phase 7: Attendance and Fees.

Phase 8: Student and Teacher Dashboards.

Phase 9: AI Chatbot.

Phase 10: AI Management Agent.

Phase 11: English and Roman Urdu.

Phase 12: Books, Resources and Announcements.

Phase 13: Security and Complete Testing.

Phase 14: Deployment and Documentation.

After completing each phase:

- Run the application.
- Test implemented functionality.
- Fix errors.
- Verify database operations.
- Check responsive design.
- Update documentation.

Do not move to the next major phase until the current phase is working correctly.

# FINAL GOAL

Deliver a complete, premium-quality, fully functional and responsive Academy Management System for:

**AYAZ INSTITUTE**

The final product must include:

- Admin Dashboard
- Teacher Dashboard
- Student Dashboard
- Authentication System
- Student Management
- Teacher Management
- Course Management
- Attendance Management
- Fees Management
- AI Chatbot
- AI Management Agent
- English and Roman Urdu
- Books and Study Resources
- Announcements
- Analytics and Reports
- Secure Database
- Responsive Design

Build it as a real academy management platform that can be used by an actual educational institute.

Start by inspecting the project, preparing the architecture and implementation plan, and then begin development. Do not stop at giving me a plan or explaining what you would build. Actually implement the project.