# SaaS Task Manager – Production Capstone

## Project Overview

SaaS Task Manager is a responsive web application built using HTML, CSS, and JavaScript. It combines a dashboard interface with dynamic product browsing and task management features.

The application demonstrates DOM manipulation, REST API integration, CRUD operations, simulated authentication, and browser-based data persistence.

## Features

### Task Management
- Create new tasks.
- Edit existing tasks.
- Delete tasks.
- Mark tasks as completed or pending.
- Save tasks using localStorage.

### Demo Authentication
- Username and password form.
- Simulated login and logout.
- Persisted demo login state.

**Security note:** Authentication is simulated on the client side. This is not production-secure authentication and must not be used for real accounts or sensitive information.

### Dynamic Product Directory
- Fetch products from FakeStoreAPI using async/await.
- Search products dynamically.
- Filter products by category.
- Sort products by price.
- Display loading skeletons and error messages.
- Save the selected category preference using localStorage.

### Responsive Design
- Mobile-first layout.
- Responsive product and task cards.
- Keyboard focus indicators.
- Reduced-motion support for loading animations.

## Technology Stack

- HTML5
- CSS3
- JavaScript ES6+
- Fetch API
- FakeStoreAPI
- localStorage
- GitHub

## Architecture

```mermaid
flowchart TD
    A[User Interface - index.html] --> B[JavaScript Modules]
    B --> C[app.js - Product Logic]
    B --> D[api.js - API Requests]
    B --> E[task-manager.js - Task CRUD and Demo Login]
    B --> F[script.js - Dashboard Modal]
    C --> G[FakeStoreAPI]
    E --> H[localStorage]
    C --> H
```

## Project Structure

```text
saas-task-manager-capstone/
├── index.html
├── styles.css
├── script.js
├── api.js
├── app.js
├── task-manager.js
├── reports.html
├── settings.html
├── README.md
└── screenshots/
```

## Getting Started

1. Clone or download this repository.
2. Open the project folder in Visual Studio Code.
3. Open `index.html` using the Live Server extension.
4. Explore the task manager, demo login, and product directory.

No backend installation is required for this frontend demonstration. Product data is retrieved from the public FakeStoreAPI.

## API Integration

Product API endpoint:

https://fakestoreapi.com/products

## Data Persistence

The application uses browser localStorage to retain:
- Task information.
- Demo login username.
- Selected product category.

Data is stored in the browser and is not synchronized across devices or users.

## Responsive Testing

Included viewport screenshots:

- 320px – Mobile
- 768px – Tablet
- 1024px – Laptop
- 1440px – Desktop

## Deployment

This is a static frontend project and can be deployed using GitHub Pages, Netlify, or Vercel.

The public deployment URL will be added here after deployment.

## Future Improvements

- Secure backend authentication.
- Database integration.
- User-specific task storage.
- Task deadlines and priority levels.
- Automated testing.

## Author

GitHub: https://github.com/rowdygurll
