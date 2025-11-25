# Authentication System

## Overview
Simple email-based authentication system without passwords. Users login using only their registered email address.

## Features
- **Email-only login** - No password required
- **JWT tokens** - 7-day expiration
- **Protected routes** - Dashboard requires authentication
- **Auth middleware** - Reusable authentication helper

## How It Works

### Registration Flow
1. User fills mentor form (name, college, email, contact)
2. Selects exam type and subject
3. Chooses up to 4 chapters
4. System creates account automatically
5. User redirected to login page

### Login Flow
1. User enters registered email
2. System verifies email exists in database
3. Generates JWT token (valid for 7 days)
4. Token stored in localStorage
5. User redirected to dashboard

### Protected Routes
- `/dashboard` - Requires valid token
- `/api/profile` - Protected API endpoint example

## API Endpoints

### POST /api/auth/login
Login with email only.

**Request:**
```json
{
  "email": "mentor@example.com"
}
```

**Response:**
```json
{
  "message": "Login successful",
  "token": "jwt-token-here",
  "mentor": {
    "id": 1,
    "name": "John Doe",
    "email": "mentor@example.com",
    "college": "ABC College",
    "exam": "JEE",
    "subject": "JEE Physics"
  }
}
```

### GET /api/auth/me
Get current user profile (requires Bearer token).

**Headers:**
```
Authorization: Bearer <token>
```

**Response:**
```json
{
  "id": 1,
  "name": "John Doe",
  "email": "mentor@example.com",
  "selectedChapters": ["Chapter 1", "Chapter 2"],
  "assignedChapters": ["Chapter 1", "Chapter 2"]
}
```

### GET /api/profile
Protected endpoint example using auth middleware.

## Using Auth Middleware

```javascript
import { requireAuth } from '../../lib/auth';

async function handler(req, res) {
  // req.user is available here
  const userId = req.user.id;
  
  // Your protected logic here
}

export default requireAuth(handler);
```

## Frontend Usage

### Storing Token
```javascript
localStorage.setItem('token', data.token);
localStorage.setItem('mentor', JSON.stringify(data.mentor));
```

### Making Authenticated Requests
```javascript
const token = localStorage.getItem('token');

fetch('/api/auth/me', {
  headers: {
    'Authorization': `Bearer ${token}`
  }
});
```

### Logout
```javascript
localStorage.removeItem('token');
localStorage.removeItem('mentor');
router.push('/login');
```

## Security Notes
- JWT_SECRET should be set in environment variables
- Tokens expire after 7 days
- No password storage = simpler but less secure
- Suitable for internal/trusted mentor systems
- For production, consider adding email verification or OTP
