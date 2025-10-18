# Instagram Clone

This project was designed to enhance my modern web development skills by cloning the core functionality of the popular social media platform, Instagram.
Users can share photos, like other users' posts, leave comments, and view profiles.

## Features

- User registration and login system
- Profile editing and viewing
- Users can be followed and unfollowed
- Photo uploading and sharing
- Story uploading and sharing
- Liking and commenting on posts
- Real-time updates
- Mobile-responsive and user-friendly interface
- Real-time messaging

## Screenshots

### Login Page
![Login Page](./screenshots/login-page.PNG)

### Registration Page
![Registration Page](./screenshots/register-page.PNG)

### Home Page
![Home Page](./screenshots/home-page.PNG)

### Search Area
![Search Area](./screenshots/search.PNG)

### Notifications Area
![Notifications Area](./screenshots/notifications.PNG)

### Share Post
![Share Post](./screenshots/share-post.PNG)

### Profile Page
![Profile Page](./screenshots/profile-page.PNG)

### Empty Profile Page
![Empty Profile Page](./screenshots/empty-profile-page.PNG)

### Private Profile Page
![Private Profile Page](./screenshots/private-profile-page.PNG)

### Follow Request
![Follow Request](./screenshots/follow-request.PNG)

### Edit Profile Page
![Edit Profile Page](./screenshots/edit-profile.PNG)

### Followings
![Followigns](./screenshots/followings.PNG)

### Messages Page
![Messages Page](./screenshots/messages-page.PNG)

### Conversation
![Conversation](./screenshots/conversation.PNG)

## Tech Stack

**Client (Frontend):** Next.js, TypeScript, React Hook Form, Tailwind CSS, Shadcn UI

**Server (Backend):** Django REST Framework

**Database:** MySQL

**Real Time Communication:** WebSocket (Django Channels)

**Authentication:** JWT (JSON Web Token)

## Notes

- The "Suggested For You" section was created for design purposes only. This component was added to reflect the Instagram user experience and to complement the layout of the homepage. Currently, it does not have any backend logic implemented.

- Since the web version of Instagram does not have a direct story upload feature, a story upload interface has not been included on the frontend. However, a story creation endpoint is available on the backend for development and testing purposes.