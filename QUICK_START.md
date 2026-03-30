# 🚀 Quick Start Guide - Student Skill & Progress Tracker

## Prerequisites
- Java 17+
- Node.js 18+
- MySQL 8+
- Maven (included with backend)

---

## 1️⃣ Database Setup

### Create MySQL Database
```sql
CREATE DATABASE student_db;
USE student_db;
```

### Verify Connection in Backend
Edit: `backend/src/main/resources/application-dev.properties`

Check these settings:
```properties
spring.datasource.url=jdbc:mysql://localhost:3306/student_db
spring.datasource.username=root
spring.datasource.password=your_password
spring.jpa.hibernate.ddl-auto=update
```

---

## 2️⃣ Start Backend (Spring Boot)

```bash
cd backend

# Build
mvnw clean compile

# Run
mvnw spring-boot:run
```

**Expected Output:**
```
Started DemoApplication in X.XXX seconds
Server running on http://localhost:8080
```

**Backend is ready when you see:**
- ✅ "Tomcat initialized" 
- ✅ "Server started on port(s): 8080"

---

## 3️⃣ Start Frontend (React + Vite)

**In a NEW terminal:**

```bash
cd frontend

# Install dependencies (first time only)
npm install

# Start development server
npm run dev
```

**Expected Output:**
```
  ➜  Local:   http://localhost:5173/
```

---

## 4️⃣ Test Authentication Flow

### Step 1: Register
1. Open browser: http://localhost:5173/
2. Should redirect to `/login` (not logged in)
3. Click "Register here" link
4. Fill in:
   - Name: `John Doe`
   - Email: `john@example.com`
   - Password: `password123`
5. Click "Register"
6. Should show success message
7. Should auto-redirect to login after 1.5s

### Step 2: Login
1. Enter registered credentials:
   - Email: `john@example.com`
   - Password: `password123`
2. Click "Login"
3. Should redirect to `/dashboard`
4. Should show your name in header

### Step 3: Test Dashboard
1. You should see student data (if any exist)
2. Try creating a student
3. Try editing a student
4. Try deleting a student
5. Use search and filter features

### Step 4: Test Logout
1. Click "Logout" button in top right
2. Should redirect to `/login`
3. Try accessing `/dashboard` directly
4. Should redirect to login (route protected)

### Step 5: Test Session Persistence
1. Login with your credentials
2. Refresh page (F5)
3. Should stay logged in
4. Open new tab and go to same URL
5. Should still be logged in
6. Logout in one tab
7. Other tab should still work (session not shared across tabs in localStorage, but that's normal)

---

## 🔍 Debugging Tips

### Backend Logs
Look for these log messages to verify flow:

```
📧 Login attempt for email: john@example.com
✅ Login successful for: john@example.com
✅ Login endpoint returning user: john@example.com
```

### Frontend Console Logs
Open browser DevTools (F12) and check Console tab for:

```javascript
Login success: {id: 1, name: "John Doe", email: "john@example.com", ...}
```

### Backend Connection Issues
If you see error: "Cannot connect to backend..."

1. Check backend is running on port 8080
2. Check MySQL is running
3. Check CORS is enabled (it is by default)
4. Check firewall isn't blocking 8080

### LocalStorage Check
In browser DevTools (F12):
1. Go to Application tab
2. Go to Local Storage
3. Should see `user` key with JSON data when logged in
4. Should be empty/deleted after logout

---

## 📁 Project Structure Quick Reference

```
My_Abstract_Project/
├── backend/
│   └── src/main/java/com/example/demo/
│       ├── model/User.java ✅
│       ├── repository/UserRepository.java ✅
│       ├── service/AuthService.java ✅
│       ├── controller/AuthController.java ✅
│       └── config/CorsConfig.java (already exists)
│
├── frontend/
│   └── src/
│       ├── pages/
│       │   ├── Login.jsx ✅
│       │   ├── Register.jsx ✅
│       │   └── Dashboard.jsx ✅
│       ├── components/
│       │   ├── ProtectedRoute.jsx ✅
│       │   ├── StudentForm.jsx (unchanged)
│       │   └── StudentList.jsx (unchanged)
│       ├── services/
│       │   ├── authService.js ✅
│       │   └── api.js ✅
│       ├── styles/
│       │   └── AuthPages.css ✅
│       └── App.jsx ✅
```

---

## ✅ Success Indicators

When everything is working:

✅ Register page loads at `/register`
✅ Can create new user account
✅ Can login with credentials
✅ Dashboard loads student data
✅ Can CRUD students
✅ Logout button works
✅ Route protection works (can't access /dashboard unlogged)
✅ Session persists on refresh
✅ Both backend and frontend logs show activity

---

## 🆘 Common Issues & Solutions

### Issue: "Cannot connect to backend"
**Solution:**
```bash
# Check backend is running
# Terminal 1:
cd backend
mvnw spring-boot:run
```

### Issue: "Email already exists" even for new email
**Solution:**
- Check MySQL has correct schema
- Try restarting backend (recreates tables)

### Issue: Login redirects to login instead of dashboard
**Solution:**
- Check browser console for error messages
- Check backend logs for login failures
- Verify credentials are correct (with spaces trimmed)

### Issue: Logout doesn't work
**Solution:**
- Check browser console for errors
- Open DevTools and manually clear localStorage
- Refresh page and should redirect to login

### Issue: Port 8080 already in use
**Solution:**
```bash
# Find process using 8080
netstat -ano | findstr :8080

# Kill the process (Windows)
taskkill /PID <PID> /F

# Then restart backend
mvnw spring-boot:run
```

---

## 📚 File Checklist

Before running, verify these files exist:

**Backend:**
- [ ] `backend/src/main/java/com/example/demo/model/User.java`
- [ ] `backend/src/main/java/com/example/demo/repository/UserRepository.java`
- [ ] `backend/src/main/java/com/example/demo/service/AuthService.java`
- [ ] `backend/src/main/java/com/example/demo/controller/AuthController.java`

**Frontend:**
- [ ] `frontend/src/services/authService.js`
- [ ] `frontend/src/services/api.js`
- [ ] `frontend/src/pages/Login.jsx`
- [ ] `frontend/src/pages/Register.jsx`
- [ ] `frontend/src/pages/Dashboard.jsx`
- [ ] `frontend/src/components/ProtectedRoute.jsx`
- [ ] `frontend/src/styles/AuthPages.css`
- [ ] `frontend/src/App.jsx`

---

## 🎯 Next Steps

1. ✅ Verify all files exist (use checklist above)
2. ✅ Start MySQL
3. ✅ Start Backend (Terminal 1)
4. ✅ Start Frontend (Terminal 2)
5. ✅ Open http://localhost:5173
6. ✅ Register a user
7. ✅ Login
8. ✅ Test CRUD operations
9. ✅ Test logout

---

## 📞 Support

If you encounter issues:
1. Check the console logs (both browser and backend)
2. Verify database connection
3. Check all files are created
4. Review FIXES_APPLIED.md for what was changed
5. Check PROJECT_STATUS.md for complete architecture

---

**Status: Ready to Start! 🚀**
