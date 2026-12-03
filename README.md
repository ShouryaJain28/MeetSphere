# MeetSphere – Real-Time Video Conferencing Platform

MeetSphere is a full-stack real-time video conferencing application that allows users to connect with others through video calls, audio communication, and screen sharing. Users can create or join meeting rooms using a meeting code, communicate through in-call chat, and access their previous meeting history.

🌐 **Live Demo:** https://meetsphere.pages.dev/

🚀 **Backend API:** https://meetsphere-16sw.onrender.com

---

## ✨ Features

- **User Authentication:** Register and log in securely using username and password.
- **Real-Time Video Conferencing:** Connect with multiple participants through live video calls.
- **Audio Communication:** Communicate with participants using real-time audio.
- **Meeting Rooms:** Join meetings using a unique meeting code.
- **Screen Sharing:** Share your screen with other participants.
- **In-Call Chat:** Exchange messages with participants during meetings.
- **Meeting History:** View previously joined meetings with their dates.
- **Responsive Interface:** User-friendly interface for a smooth meeting experience.

---

## 🛠️ Tech Stack

**Frontend**
- React.js
- JavaScript
- Material UI
- React Router DOM
- Axios
- Socket.IO Client

**Backend**
- Node.js
- Express.js
- MongoDB
- Mongoose
- Socket.IO
- bcrypt

**Real-Time Communication**
- WebRTC
- Socket.IO

**Deployment**
- Frontend: Cloudflare Pages
- Backend: Render
- Version Control: Git & GitHub

---

## 🏗️ Project Architecture

MeetSphere uses a client-server architecture.

1. The React frontend provides the user interface.
2. The Express backend handles authentication and meeting history APIs.
3. MongoDB stores user information and meeting records.
4. Socket.IO manages real-time communication and WebRTC signaling between participants.
5. WebRTC enables peer-to-peer audio and video communication.

---

## 📂 Project Structure

```text
MeetSphere/
│
├── backend/
│   ├── src/
│   │   ├── controllers/
│   │   │   ├── socketManager.js
│   │   │   └── user.controller.js
│   │   ├── models/
│   │   │   ├── meeting.model.js
│   │   │   └── user.model.js
│   │   ├── routes/
│   │   │   └── users.routes.js
│   │   └── app.js
│   ├── package.json
│   └── package-lock.json
│
├── frontend/
│   ├── public/
│   ├── src/
│   │   ├── contexts/
│   │   │   └── AuthContext.jsx
│   │   ├── pages/
│   │   │   ├── VideoMeet.jsx
│   │   │   ├── authentication.jsx
│   │   │   ├── history.jsx
│   │   │   ├── home.jsx
│   │   │   └── landing.jsx
│   │   ├── styles/
│   │   ├── utils/
│   │   ├── App.js
│   │   └── environment.js
│   ├── package.json
│   └── package-lock.json
│
└── README.md
```

---

## ⚙️ Installation & Setup

Follow these steps to run MeetSphere locally.

### 1. Clone the Repository

```bash
git clone https://github.com/ShouryaJain28/MeetSphere.git
```

```bash
cd MeetSphere
```

### 2. Backend Setup

Navigate to the backend directory:

```bash
cd backend
```

Install dependencies:

```bash
npm install
```

Create a `.env` file inside the backend directory:

```env
PORT=8000
MONGO_URL=your_mongodb_connection_string
```

Start the backend server:

```bash
npm run dev
```

The backend server will run at:

`http://localhost:8000`

### 3. Frontend Setup

Open another terminal and navigate to the frontend directory:

```bash
cd frontend
```

Install dependencies:

```bash
npm install
```

For local development, update `frontend/src/environment.js`:

```javascript
let IS_PROD = false;

const server = IS_PROD
    ? "https://meetsphere-16sw.onrender.com"
    : "http://localhost:8000";

export default server;
```

Start the React development server:

```bash
npm start
```

The frontend will run at:

`http://localhost:3000`

---

## 🌍 Deployment

MeetSphere is deployed using the following services:

| Component | Platform |
|---|---|
| Frontend | Cloudflare Pages |
| Backend | Render |
| Database | MongoDB |

**Live Application:** https://meetsphere.pages.dev/

**Backend:** https://meetsphere-16sw.onrender.com

---

## 🔐 Environment Variables

The backend requires the following environment variables:

| Variable | Description |
|---|---|
| `PORT` | Backend server port (optional; defaults to 8000) |
| `MONGO_URL` | MongoDB connection string |

Never commit your `.env` file or expose database credentials in a public repository.

---

## 🚀 Future Improvements

- Meeting scheduling and calendar integration.
- Meeting passwords and access controls.
- Improved mobile experience.
- Recording and playback of meetings.
- Enhanced meeting security and privacy.
- Better participant management.

---

## 👨‍💻 Author

**Shourya Jain**

- GitHub: [@ShouryaJain28](https://github.com/ShouryaJain28)
- Project: [MeetSphere](https://github.com/ShouryaJain28/MeetSphere)

---

⭐ If you like this project, consider giving it a star!

**MeetSphere – Connect. Communicate. Collaborate.**
