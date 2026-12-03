# MeetSphere – Real-Time Video Conferencing Platform

<p align="center">
  <b>Connect. Communicate. Collaborate.</b>
</p>

MeetSphere is a full-stack video conferencing web application designed to make online communication simple and accessible. It allows users to create and join meeting rooms, communicate through real-time audio and video, share their screens, and exchange messages during meetings.

Built using React.js, Node.js, Express.js, MongoDB and Socket.IO, MeetSphere provides an interactive platform for seamless online communication.

## ✨ Features

- **User Authentication:** Register and log in securely using username and password.
- **Video Conferencing:** Connect with other participants through real-time video communication.
- **Audio Communication:** Communicate with participants using microphone access.
- **Meeting Rooms:** Join meetings using a unique meeting code.
- **Screen Sharing:** Share your screen with other participants during a meeting.
- **Real-Time Chat:** Exchange messages instantly within an active meeting.
- **Meeting History:** View previously joined meetings.
- **Camera and Microphone Controls:** Manage audio and video during calls.
- **Guest Access:** Join meeting rooms without a registered account.

## 🛠️ Tech Stack

| Technology | Purpose |
|---|---|
| React.js | Frontend development |
| Material UI | User interface components |
| React Router | Client-side navigation |
| Axios | API requests |
| Node.js | Backend runtime |
| Express.js | Backend framework |
| Socket.IO | Real-time communication |
| MongoDB | Database |
| Mongoose | MongoDB object modeling |
| bcrypt | Password hashing |

## 📁 Project Structure

```text
MeetSphere/
│
├── backend/
│   ├── src/
│   │   ├── controllers/
│   │   │   ├── socketManager.js
│   │   │   └── user.controller.js
│   │   │
│   │   ├── models/
│   │   │   ├── meeting.model.js
│   │   │   └── user.model.js
│   │   │
│   │   ├── routes/
│   │   │   └── users.routes.js
│   │   │
│   │   └── app.js
│   │
│   └── package.json
│
├── frontend/
│   ├── public/
│   ├── src/
│   │   ├── contexts/
│   │   ├── pages/
│   │   ├── styles/
│   │   ├── utils/
│   │   ├── App.js
│   │   └── environment.js
│   │
│   └── package.json
│
└── README.md
```

## 🚀 Getting Started

Follow these instructions to run MeetSphere locally.

### Prerequisites

Make sure you have installed:

- Node.js
- npm
- MongoDB Atlas account or a MongoDB instance
- Git

### 1. Clone the Repository

```bash
git clone https://github.com/ShouryaJain28/MeetSphere.git
cd MeetSphere
```

### 2. Backend Setup

Navigate to the backend directory:

```bash
cd backend
npm install
```

Configure your MongoDB connection string using an environment variable named `MONGO_URI`. Keep database credentials outside your source code.

Start the backend:

```bash
npm run dev
```

The backend runs on port `8000` by default.

### 3. Frontend Setup

Open a new terminal and navigate to the frontend directory:

```bash
cd frontend
npm install
npm start
```

The frontend will be available at:

```text
http://localhost:3000
```

Make sure the frontend is configured to connect to your running backend.

## 🔗 API Endpoints

Base route: `/api/v1/users`

| Method | Endpoint | Description |
|---|---|---|
| POST | `/register` | Register a new user |
| POST | `/login` | Authenticate an existing user |
| POST | `/add_to_activity` | Save meeting activity |
| GET | `/get_all_activity` | Retrieve meeting history |

## 🔐 Security

- User passwords are hashed using bcrypt.
- Authentication tokens are used for protected routes.
- Database credentials should be stored in environment variables.
- Never commit `.env` files or sensitive credentials to GitHub.

## 🌐 Deployment

MeetSphere can be deployed using:

- **Frontend:** Vercel
- **Backend:** Render
- **Database:** MongoDB Atlas

Configure the production backend URL in the frontend and set the required environment variables on the hosting platform.

For camera, microphone and screen-sharing functionality, deploy the application over HTTPS.

## 🎯 Project Objective

The goal of MeetSphere is to provide a simple and interactive video conferencing experience with essential communication features such as live video, audio, screen sharing and real-time messaging.

## 👩‍💻 Author

**Shourya Jain**

GitHub: [@ShouryaJain28](https://github.com/ShouryaJain28)

---

<p align="center">
  <b>MeetSphere – Bringing People Together, One Meeting at a Time.</b>
</p>
