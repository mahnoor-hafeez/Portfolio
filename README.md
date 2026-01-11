# 🚀 Mahnoor Hafeez - Portfolio Website

A modern, fully responsive portfolio website built with the MERN stack, featuring dark theme with blue + violet neon accents, glassmorphism effects, smooth animations, and interactive UI elements.

## ✨ Features

- **Modern UI/UX**: Dark theme with glassmorphism effects and neon accents
- **Fully Responsive**: Mobile-first design that works on all devices
- **Smooth Animations**: Framer Motion for engaging transitions and reveals
- **Interactive Elements**: Hover effects, project cards, skill grid, and more
- **Contact Form API**: Express.js backend with MongoDB for form submissions
- **Professional Sections**: Hero, About, Skills, Projects, and Contact
- **SEO Optimized**: Meta tags and semantic HTML

## 🛠️ Tech Stack

### Frontend
- **React 18** - UI library
- **Vite** - Build tool
- **Tailwind CSS** - Styling
- **Framer Motion** - Animations
- **React Icons** - Icon library
- **Axios** - HTTP client

### Backend
- **Node.js** - Runtime
- **Express.js** - Web framework
- **MongoDB** - Database
- **Mongoose** - ODM
- **Nodemailer** - Email service (optional)
- **CORS** - Cross-origin resource sharing

## 📦 Installation

### Prerequisites
- Node.js (v16 or higher)
- MongoDB (local or MongoDB Atlas)
- npm or yarn

### Backend Setup

1. Navigate to the backend directory:
```bash
cd backend
```

2. Install dependencies:
```bash
npm install
```

3. Create a `.env` file in the backend directory:
```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/portfolio
FRONTEND_URL=http://localhost:3000
EMAIL_HOST=smtp.gmail.com
EMAIL_PORT=587
EMAIL_USER=your-email@gmail.com
EMAIL_PASS=your-app-password
```

4. Start the backend server:
```bash
npm run dev
```

The backend will run on `http://localhost:5000`

### Frontend Setup

1. Navigate to the frontend directory:
```bash
cd frontend
```

2. Install dependencies:
```bash
npm install
```

3. Create a `.env` file in the frontend directory (optional for local development):
```env
VITE_API_URL=http://localhost:5000/api
```

4. Start the development server:
```bash
npm run dev
```

The frontend will run on `http://localhost:3000`

## 🚀 Development

### Running Both Servers

Open two terminal windows:

**Terminal 1 (Backend):**
```bash
cd backend
npm run dev
```

**Terminal 2 (Frontend):**
```bash
cd frontend
npm run dev
```

Visit `http://localhost:3000` to see your portfolio!

## 📁 Project Structure

```
portfolio-website/
├── backend/
│   ├── models/
│   │   └── Contact.js
│   ├── routes/
│   │   └── contactRoutes.js
│   ├── server.js
│   ├── package.json
│   └── .env.example
├── frontend/
│   ├── public/
│   ├── src/
│   │   ├── components/
│   │   │   ├── Layout.jsx
│   │   │   ├── Header.jsx
│   │   │   ├── Footer.jsx
│   │   │   └── MobileMenu.jsx
│   │   ├── pages/
│   │   │   ├── Hero.jsx
│   │   │   ├── About.jsx
│   │   │   ├── Skills.jsx
│   │   │   ├── Projects.jsx
│   │   │   └── Contact.jsx
│   │   ├── App.jsx
│   │   ├── main.jsx
│   │   └── index.css
│   ├── index.html
│   ├── package.json
│   ├── vite.config.js
│   └── tailwind.config.js
├── .gitignore
└── README.md
```

## 🎨 Customization

### Changing Colors

Edit `frontend/tailwind.config.js` to customize the color scheme:

```js
colors: {
  neon: {
    blue: '#00d4ff',
    violet: '#a855f7',
    purple: '#9333ea',
  },
}
```

### Updating Content

- **Hero Section**: Edit `frontend/src/pages/Hero.jsx`
- **About Section**: Edit `frontend/src/pages/About.jsx`
- **Skills**: Edit `frontend/src/pages/Skills.jsx`
- **Projects**: Edit `frontend/src/pages/Projects.jsx`
- **Contact Info**: Edit `frontend/src/pages/Contact.jsx` and `frontend/src/components/Footer.jsx`

## 🌐 Deployment

### Backend Deployment (Heroku/ Railway/ Render)

1. Set environment variables in your hosting platform:
   - `PORT` (usually auto-set)
   - `MONGODB_URI` (MongoDB Atlas connection string)
   - `FRONTEND_URL` (your deployed frontend URL)
   - `EMAIL_HOST`, `EMAIL_PORT`, `EMAIL_USER`, `EMAIL_PASS` (optional)

2. Deploy to your chosen platform:
   - **Heroku**: Connect your GitHub repo and deploy
   - **Railway**: Import your repo and set environment variables
   - **Render**: Create a new web service and connect your repo

### Frontend Deployment (Vercel/ Netlify)

1. Build the production version:
```bash
cd frontend
npm run build
```

2. Update `.env` for production:
```env
VITE_API_URL=https://your-backend-url.com/api
```

3. Deploy to your chosen platform:
   - **Vercel**: Connect your GitHub repo and deploy
   - **Netlify**: Drag and drop the `dist` folder or connect your repo

### MongoDB Atlas Setup

1. Create a free account at [MongoDB Atlas](https://www.mongodb.com/cloud/atlas)
2. Create a new cluster
3. Get your connection string
4. Replace `<password>` with your database password
5. Add your IP address to the whitelist
6. Use the connection string in your `.env` file

## 📝 Git Commit Guidelines

Follow these commit message formats:

```
feat: Add new feature
fix: Fix bug
style: Update styling
refactor: Refactor code
docs: Update documentation
chore: Update dependencies or configuration
```

Examples:
- `feat: Add contact form API endpoint`
- `fix: Fix mobile menu animation`
- `style: Update hero section gradient`
- `docs: Add deployment instructions`

## 🤝 Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'feat: Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 👤 Author

**Mahnoor Hafeez**
- Email: hafezzmahnoor@gmail.com
- GitHub: [@mahnoor-hafeez](https://github.com/mahnoor-hafeez)
- LinkedIn: [Mahnoor Hafeez](https://www.linkedin.com/in/mahnoor-hafeezz-738972250)

## 🙏 Acknowledgments

- [React](https://reactjs.org/)
- [Tailwind CSS](https://tailwindcss.com/)
- [Framer Motion](https://www.framer.com/motion/)
- [React Icons](https://react-icons.github.io/react-icons/)

---

Made with ❤️ by Mahnoor Hafeez

