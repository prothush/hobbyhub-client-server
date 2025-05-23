# HobbyHub  
A Local Hobby Group Organizer

## 🌐 Live Website
[Visit HobbyHub](https://hobbyhubs.netlify.app/)

## 🚀 About the Project
HobbyHub is a vibrant platform designed to help individuals discover, join, and create local hobby-based groups. Whether you're passionate about painting, hiking, cooking, or reading, HobbyHub brings people together through shared interests, fostering community connections and fun experiences.

## ✨ Features
- 🔐 **Authentication System**: Secure email/password login and registration with validation. Google or GitHub login is also implemented.
- 🏷️ **Create & Manage Hobby Groups**: Users can create, update, and delete their own groups.
- 🧑‍🤝‍🧑 **Join Groups**: Users can join active hobby groups and explore group details.
- 📱 **Responsive Design**: Seamlessly works on all devices—mobile, tablet, and desktop.
- 🎨 **Unique UI/UX**: Custom, modern interface not based on module templates or prior projects.
- 🔄 **Dark/Light Mode Toggle**: Switch between themes for a personalized experience. Homepage Only.
- 📦 **Tech & Tools Integration**:
  - Firebase Authentication
  - MongoDB (with environment variable protection)
  - React Simple Typewriter
  - React Tooltip

## 🧾 Pages & Routes
- `/` - Home page with banner, featured groups, and more
- `/login` - User login
- `/register` - User registration
- `/groups` - View all hobby groups
- `/group/:id` - Group details and join functionality
- `/createGroup` - Create a new hobby group (private)
- `/myGroups` - View, update, delete user's own groups (private)
- `/updateGroup/:id` - Update group details (private)
- `*` - 404 Not Found

## 🛠️ Development
- **Frontend**: React, TailwindCSS
- **Backend**: Node.js, Express, MongoDB
- **Client Hosting**: [Netlify]
- **Server Hosting**: Vercel
- **Environment Management**: Firebase keys & MongoDB URI stored in `.env`

## 📜 Additional Information
- Group creation and joining is protected by time constraints—past start dates will not allow new members.
- Custom Toast/SweetAlert notifications are used instead of browser alerts.
- All private routes persist login status on reload.

---

