# Stone India - Advanced EV Battery Systems

A premium, high-performance web application for **Stone India Pvt. Ltd.**'s EV Battery Manufacturing Division. This project features a modern "Dark Tech" aesthetic, interactive product displays, and a fully integrated contact system for technical inquiries.

## 🚀 Vision & Concept
Stone India is at the forefront of the clean energy transition. This website reflects that leadership through a cutting-edge design language:
- **Asymmetrical Bento Box Layout**: Showcasing advanced battery systems with a premium, magazine-style grid.
- **Dynamic Theming**: Seamless transitioning between high-contrast "Dark Mode" and professional "Light Mode".
- **Interaction Design**: Smooth, performant animations powered by `Framer Motion` and custom CSS transitions.
- **Unified Architecture**: A consolidated Node.js backend that serves the React frontend on a single unified port.

## 🛠️ Technology Stack
### Frontend
- **React.js**: Functional components with Hooks and Context API.
- **Framer Motion**: Advanced UI/UX animations.
- **Vanilla CSS**: Custom-crafted styling for maximum design control.
- **Lucide Icons & FontAwesome**: High-quality vector iconography.

### Backend
- **Node.js & Express**: Robust API handles and static file serving.
- **MongoDB & Mongoose**: Secure data persistence for contact inquiries.
- **Nodemailer**: Automated, professional email notifications for both owners and customers.

## 📁 Project Structure
```text
Stone India Website/
├── frontend/             # React (Vite) frontend
│   ├── src/
│   │   ├── components/   # Reusable UI elements
│   │   └── pages/        # Main route components (Landing, Products, etc.)
│   └── dist/             # Production build (served by backend)
├── backend/              # Node.js + Express server
│   ├── models/           # Mongoose schemas
│   └── server.js         # Core API and static server logic
├── README.md             # Project documentation
└── LICENSE               # MIT License
```

## ⚙️ Installation & Running

### 1. Prerequisites
- Node.js (v18+)
- MongoDB (Running locally or via Atlas)

### 2. Backend Setup
1. Navigate to the `backend` directory.
2. Initialize environment variables in a `.env` file:
   ```env
   PORT=5002
   MONGO_URI=mongodb://localhost:27017/stone_india
   SMTP_HOST=smtp.gmail.com
   SMTP_PORT=465
   SMTP_USER=your-email@gmail.com
   SMTP_PASS=your-app-password
   NOTIFICATION_EMAIL=target-receiver@stoneindia.com
   ```
3. Install dependencies: `npm install`
4. Start the server: `npm run dev` (backend will auto-build the frontend, so you only need ONE server running).

### 3. Frontend Development
If you wish to modify the UI (and see changes instantly while developing):
1. Navigate to the `frontend` directory.
2. Install dependencies: `npm install`
3. Run development server: `npm run dev`
4. Build for production: `npm run build` (Assets move to `/dist`).

## 📜 License
Directly licensed under the **MIT License**. See the [LICENSE](file:///f:/Stone%20India%20Website/LICENSE) file for details.

---
© 2026 Stone India Pvt. Ltd. | EV Battery Manufacturing Division
"# Stone-India" 
