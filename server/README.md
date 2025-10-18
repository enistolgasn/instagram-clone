# Instagram Clone

This folder contains the server-side code of the Instagram Clone project. The project provides a RESTful API built with Django REST Framework. All core functionalities of the application—such as data processing, user management, posts, comments, following, stories, messaging, and notifications—are handled by this backend.

## Installation

Go to the project directory:

```bash
  cd server
```

Create and activate the virtual environment:

```bash
  python -m venv env
  source env/bin/activate  # Mac/Linux
  env\Scripts\activate     # Windows
```

Install the required packages:

```bash
  pip install -r requirements.txt
```

Update the connections in Django's settings.py:

Apply the database migrations:

```bash
  python manage.py makemigrations
  python manage.py migrate
```

Start the server:

```bash
  uvicorn instagram_clone_api.asgi:application
```

## Features

- User registration and authentication
- Post creation, editing, and deletion
- Like and comment system
- Follow / follower management
- Story sharing
- Real-time chat (WebSocket)
- Notifications
- User search

## Tech Stack

- Python
- Django
- Django REST Framework
- MySQL
- JWT Auth
- WebSocket (Django Channels)