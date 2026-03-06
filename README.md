# 🚀 React Experiment 5 – Advanced State Management Dashboard

## 👨‍💻 Student Details

**Name:** Dhairya Sharma
**UID:** 23BAI70388
**Experiment:** 5
**Subject:** React.js

---

# 📌 Project Overview

This project is an extension of **Experiment 4** and demonstrates advanced React concepts including:

* Redux Toolkit (State Management)
* Context API (Global Theme Management)
* useMemo (Performance Optimization)
* React Router (Multi-page Navigation)

The application is a **Task Analytics & Reports Dashboard** with modern UI and responsive design.

---

# 🎯 Objectives Achieved

✔ Implement structured state management using **Redux Toolkit**
✔ Use **Context API** for global application state (theme toggle)
✔ Optimize derived calculations using **useMemo**
✔ Extend a multi-page React application with **React Router**
✔ Maintain consistent UI/UX across all pages

---

# 🧠 Features Implemented

## 🌍 1. Global State using Context API

Implemented **AppContext** to manage global theme state.

Features:

* Light Theme
* Dark Theme
* Theme toggle button in Navbar
* Theme applied across entire application

---

# ⚙ 2. Redux Toolkit (State Management)

Redux Toolkit is used to manage **task state globally**.

### Redux Store

Configured using:

```
configureStore()
```

### Slice Created

```
taskSlice.js
```

### Redux Actions Implemented

* `addTask`
* `toggleTask`
* `deleteTask`

Redux is used in **multiple components** using:

```
useDispatch()
useSelector()
```

---

# 🚀 3. useMemo (Performance Optimization)

Used to optimize derived calculations from Redux state.

Optimized computations include:

* Completed Tasks Count
* Pending Tasks Count
* Task Completion Percentage

This prevents unnecessary recalculation during re-renders.

---

# 🧭 4. React Router (Multi-page Application)

Implemented navigation using **React Router**.

### Pages Included

| Page      | Description                     |
| --------- | ------------------------------- |
| Home      | Landing page                    |
| Projects  | Project information             |
| Analytics | Task analytics dashboard        |
| Reports   | New page added for Experiment 5 |

---

# 📊 Reports Dashboard (Experiment 5 Page)

The **Reports page** demonstrates integration of:

* Redux Toolkit
* useMemo
* React UI components

Features:

* Add new tasks
* Toggle task completion
* Delete tasks
* Display total tasks
* Display completed tasks
* Display pending tasks
* Task completion percentage
* Animated progress bar

---

# 🎨 UI & Design

The application includes a modern responsive design:

* Gradient backgrounds
* Glassmorphism cards
* Smooth hover animations
* Clean spacing and typography
* Responsive layout for mobile & desktop
* Light/Dark theme support

---

# 📁 Folder Structure

```
src/
│
├── components/
│   ├── Navbar.jsx
│   ├── Footer.jsx
│
├── context/
│   └── AppContext.jsx
│
├── redux/
│   ├── store.js
│   └── slices/
│       └── taskSlice.js
│
├── pages/
│   ├── Home.jsx
│   ├── Projects.jsx
│   ├── Analytics.jsx
│   └── Reports.jsx
│
├── App.jsx
├── main.jsx
└── index.css
```

---

# 📷 Screenshots

Screenshots of the application are included inside the **/screenshots folder**.

Example:

```
screenshots/
├── home.png
├── analytics.png
└── reports.png
```

---

# 🌐 Deployment

The application is deployed on **Vercel**.

Deployment format:

```
23bai70388-5-dhairya-sharma.vercel.app
```

---

# 🛠 Technologies Used

* React.js
* Redux Toolkit
* React Router
* Context API
* JavaScript (ES6)
* CSS3

---

# 📦 Installation

To run the project locally:

```
npm install
npm run dev
```

---

# ✅ Experiment 5 Updates

* Implemented **Redux Toolkit (store, slice, actions)**
* Replaced `useReducer` with **Redux state management**
* Added **Reports page**
* Used **useMemo** for optimized task analytics
* Implemented **Context API** for theme management
* Added **screenshots folder**

---

# 📚 Conclusion

This experiment demonstrates how **Redux Toolkit, Context API, and React Hooks** can be combined to build scalable and maintainable React applications with efficient state management and optimized rendering.
