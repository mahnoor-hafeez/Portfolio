# 🚀 Quick Start Guide

## Prerequisites
- Node.js v16+ installed
- MongoDB installed locally OR MongoDB Atlas account

## Step-by-Step Setup

### 1. Clone/Download the Repository
```bash
cd Winter_Internship_Task1
```

### 2. Backend Setup

```bash
cd backend
npm install
```

Create a `.env` file in the `backend` folder:
```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/portfolio
FRONTEND_URL=http://localhost:3000
```

Start MongoDB (if using local MongoDB):
```bash
# On Windows
mongod

# On macOS/Linux
sudo systemctl start mongod
```

Start the backend server:
```bash
npm run dev
```

The backend should now be running on `http://localhost:5000`

### 3. Frontend Setup

Open a new terminal window:
```bash
cd frontend
npm install
```

Start the frontend development server:
```bash
npm run dev
```

The frontend should now be running on `http://localhost:3000`

### 4. View Your Portfolio

Open your browser and visit: `http://localhost:3000`

## Troubleshooting

### Backend Issues

**MongoDB Connection Error:**
- Make sure MongoDB is running locally, OR
- Update `MONGODB_URI` in `.env` with your MongoDB Atlas connection string

**Port Already in Use:**
- Change the `PORT` in `.env` to a different port (e.g., 5001)
- Update `FRONTEND_URL` accordingly

### Frontend Issues

**Port Already in Use:**
- Update `vite.config.js` to use a different port

**API Connection Issues:**
- Make sure the backend is running
- Check that `VITE_API_URL` in `.env` matches your backend URL

## Optional: Email Setup (Contact Form)

If you want to receive email notifications from the contact form:

1. Get a Gmail App Password:
   - Go to Google Account Settings
   - Enable 2-Factor Authentication
   - Generate an App Password

2. Update `backend/.env`:
```env
EMAIL_HOST=smtp.gmail.com
EMAIL_PORT=587
EMAIL_USER=your-email@gmail.com
EMAIL_PASS=your-app-password
```

The contact form will still save submissions to the database even without email setup.

## Production Build

### Build Frontend:
```bash
cd frontend
npm run build
```

The built files will be in the `frontend/dist` folder.

### Run Backend in Production:
```bash
cd backend
npm start
```

## Next Steps

1. Customize the content in the component files
2. Update your social media links
3. Add your projects and skills
4. Deploy to a hosting platform (Vercel/Netlify for frontend, Heroku/Railway/Render for backend)

Happy coding! 🎉

