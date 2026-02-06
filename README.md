# 🎵 Music Player

##  Project Overview  

This project is a **Web-Based Music Player Application** built using **React with Vite**. The application provides an interactive and visually appealing interface that allows users to browse and interact with a list of songs and playlists in a structured manner.

The system is designed to mimic a real-world music player interface with clearly separated sections such as a main display area, playlist panel, and song list, all styled using modular CSS.

---

##  Objective  

The main objective of this project is to design and implement a functional and responsive music player UI using React components, where users can visually interact with playlists and songs in a structured layout.

---

## ✨ Functionalities  

###  1. Playlist Management  
- Displays a list of available playlists  
- Allows users to visually browse through different playlists  
- Styled playlist panel for better user experience  

###  2. Song List Display  
- Shows a list of songs associated with selected playlists  
- Clean and organized presentation of song titles  
- Scrollable list for easy navigation  

###  3. Main Player Area  
- Dedicated main display section  
- Designed to act as the primary interaction area for music playback  
- Structured layout separating content from navigation  

###  4. Responsive & User-Friendly UI  
- Fully responsive design that adapts to different screen sizes  
- Modern and clean interface using CSS styling  
- Smooth layout with clear separation of components  

###  5. Component-Based Architecture  
- Built using React components for better modularity  
- Separation of concerns between UI sections  
- Easier to maintain and extend in future  

---

## ⚙️ Backend Environment Configuration (`.env` file)

The following variables **must be added to the backend `.env` file** for the project to function correctly:

```env
PORT=5000
MONGODBURI=

IMAGEKIT_PUBLIC_KEY=
IMAGEKIT_PRIVATE_KEY=
IMAGEKIT_URL_ENDPOINT=

JWT_SECRET=
JWT_EXPIRES=1d

MAILTRAP_HOST=sandbox.smtp.mailtrap.io
MAILTRAP_PORT=2525
MAILTRAP_USER=
MAILTRAP_PASS=

FRONTEND_URL=http://localhost:5173

```
##  Run Guide

```
1. Install dependencies:
   npm install

2. Create backend .env file and add variables.

3. Run backend:
   npm run dev

4. Run frontend:
   npm run dev
