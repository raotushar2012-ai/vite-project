# Auth System

A modern, production-ready authentication system built with React, Tailwind CSS, Firebase, and Framer Motion.

## Features

- Login & Signup pages with premium dark glassmorphism design
- Forgot Password flow with email reset
- Google & GitHub social login
- Form validation (email, password strength, username, confirm password)
- Password show/hide toggle & strength indicator
- Loading states, disabled states, and smooth animations
- Remember me checkbox
- Protected routes with auth guards
- Fully responsive (mobile, tablet, desktop)
- Accessible & keyboard-friendly
- Page transition animations
- Toast notifications for success/error feedback

## Tech Stack

- **React 19** + **Vite**
- **Tailwind CSS v4**
- **Firebase Auth**
- **Framer Motion**
- **React Router v7**
- **React Icons**

## Getting Started

1. Clone the repository
2. Install dependencies:
   ```bash
   npm install
   ```
3. Copy `.env.example` to `.env` and fill in your Firebase config:
   ```bash
   cp .env.example .env
   ```
4. Start the dev server:
   ```bash
   npm run dev
   ```

## Project Structure

```
src/
  components/    # Reusable UI components
    AuthLayout.jsx
    FormInput.jsx
    LoadingButton.jsx
    PasswordStrength.jsx
    ProtectedRoute.jsx
    SocialButton.jsx
    Toast.jsx
  config/        # Firebase configuration
    firebase.js
  contexts/      # React context providers
    AuthContext.jsx
  hooks/         # Custom React hooks
  pages/         # Page components
    Login.jsx
    Signup.jsx
    ForgotPassword.jsx
    Dashboard.jsx
  utils/         # Utility functions
    validators.js
```

## Environment Variables

| Variable | Description |
|----------|-------------|
| `VITE_FIREBASE_API_KEY` | Firebase API key |
| `VITE_FIREBASE_AUTH_DOMAIN` | Firebase Auth domain |
| `VITE_FIREBASE_PROJECT_ID` | Firebase project ID |
| `VITE_FIREBASE_STORAGE_BUCKET` | Firebase storage bucket |
| `VITE_FIREBASE_MESSAGING_SENDER_ID` | Firebase messaging sender ID |
| `VITE_FIREBASE_APP_ID` | Firebase app ID |
