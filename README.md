# My Blogs - Blog Application

A responsive blog application built using Node.js, Express.js,
EJS, HTML, CSS, and JavaScript. This application allows users
to create, view, edit, and delete blog posts through a clean
and user-friendly interface.

## Features

- Create and publish new blog posts.
- View all published posts on the homepage.
- View individual posts with full content.
- Edit existing blog posts.
- Delete posts with a confirmation dialog.
- Display author name, publication date, and cover image.
- Responsive design for desktop and mobile devices.
- Empty-state handling when no posts are available.
- Dynamic content rendering using EJS.
- Reusable header and footer components.

## Technologies Used

- HTML5
- CSS3
- JavaScript
- Node.js
- Express.js
- EJS
- Font Awesome

## Project Structure

```text
blog-application/
├── public/
│   ├── images/
│   └── styles/
│       └── main.css
├── views/
│   ├── partials/
│   │   ├── header.ejs
│   │   └── footer.ejs
│   ├── index.ejs
│   ├── create.ejs
│   ├── edit.ejs
│   └── post.ejs
├── index.js
├── package.json
├── package-lock.json
├── .gitignore
└── README.md
```

## Installation and Setup

1. Clone the repository.

```bash
git clone <repository-url>
```

2. Navigate to the project directory.

```bash
cd blog-application
```

3. Install the required dependencies.

```bash
npm install
```

4. Start the server.

```bash
node index.js
```

5. Open your browser and visit:

```text
http://localhost:3000
```

## Data Storage

This application uses an in-memory JavaScript array to store
blog posts. No database is required.

All posts are cleared when the server restarts.

## Future Improvements

- Database integration using PostgreSQL or MongoDB.
- User authentication and authorization.
- Blog search and filtering.
- Image upload functionality.
- Blog categories and tags.
- Comments and likes.

## Learning Outcomes

Through this project, I gained practical experience in:

- Building web applications using Node.js and Express.js.
- Implementing CRUD operations.
- Working with dynamic routes and route parameters.
- Rendering dynamic content using EJS templates.
- Handling HTML forms and HTTP requests.
- Creating responsive layouts using Flexbox and CSS Grid.
- Organizing a full-stack web application.

## Author

**Praveen Kumar**

Aspiring Full Stack Developer