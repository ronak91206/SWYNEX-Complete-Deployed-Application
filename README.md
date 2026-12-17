# SWYNEX Complete Deployed Application

### MyNotes – Notes Management Application

MyNotes is a web-based Notes Management Application developed as part of the SWYNEX internship project. It allows users to register, log in, create, view, edit, delete, and manage their personal notes.

The application includes a responsive interface that works across desktop, tablet, and mobile devices.

## Project Links

- **GitHub Repository:** https://github.com/ronak91206/SWYNEX-Complete-Deployed-Application
- **Live Website:** https://mynotes-ronak.42web.io/

## Features

- User Registration
- User Login
- Create New Notes
- View All Notes
- Edit Existing Notes
- Delete Notes
- Organize Notes by Category
- Search Notes
- Dashboard with Notes Statistics
- Loading and Error States
- Responsive Design for Mobile, Tablet, and Desktop
- MySQL Database Integration

## Technologies Used

**Frontend**
- HTML
- CSS
- JavaScript

**Backend**
- PHP
- MySQLi (Procedural)
- REST-style PHP APIs
- JSON
- Fetch API

**Database**
- MySQL
- SQL
- phpMyAdmin

**Development Tools**
- Visual Studio Code
- XAMPP
- Thunder Client
- GitHub

## Project Structure

```text
SWYNEX-Complete-Deployed-Application/
│
├── frontend/
│   ├── css/
│   │   └── style.css
│   ├── js/
│   │   └── app.js
│   ├── images/
│   └── index.html
│
├── backend/
│   ├── api/
│   │   ├── auth/
│   │   │   ├── register.php
│   │   │   └── login.php
│   │   │
│   │   └── notes/
│   │       ├── create.php
│   │       ├── read.php
│   │       ├── update.php
│   │       └── delete.php
│   │
│   └── config/
│       └── database.example.php
│
├── database/
│   └── mynotes.sql
│
├── docs/
│   └── architecture.md
│
├── screenshots/
│   ├── login.png
│   ├── register.png
│   ├── dashboard.png
│   ├── create.png
│   └── edit.png
│
├── .gitignore
└── README.md
```

## Installation and Setup

Follow these steps to run MyNotes on your local computer.

### 1. Install XAMPP

Download and install XAMPP. Start Apache and MySQL from the XAMPP Control Panel.

### 2. Clone the Repository

```bash
git clone https://github.com/ronak91206/SWYNEX-Complete-Deployed-Application.git
```

### 3. Move the Project

Place the project folder inside the XAMPP `htdocs` directory.

```text
C:\xampp\htdocs\SWYNEX-Complete-Deployed-Application
```

### 4. Create the Database

1. Open phpMyAdmin: `http://localhost/phpmyadmin`
2. Import the `database/mynotes.sql` file.
3. The MyNotes database and its tables will be created.

### 5. Configure Database Connection

1. Open `backend/config/`.
2. Create a copy of `database.example.php`.
3. Rename the copied file to `database.php`.
4. Update the database host, username, password, and database name according to your XAMPP configuration.

**Note:** Keep `database.php` private. Do not upload it to GitHub.

### 6. Run the Application

Open the following URL in your browser:

```text
http://localhost/SWYNEX-Complete-Deployed-Application/frontend/
```

Register an account and log in to start managing your notes.

## API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| POST | `backend/api/auth/register.php` | Register a new user |
| POST | `backend/api/auth/login.php` | User login |
| POST | `backend/api/notes/create.php` | Create a note |
| GET | `backend/api/notes/read.php` | Retrieve notes |
| POST | `backend/api/notes/update.php` | Update a note |
| POST | `backend/api/notes/delete.php` | Delete a note |

## Application Screenshots

### 1. Login Page
![MyNotes Login](screenshots/login.png)
screenshots/login.png

### 2. Registration Page
![MyNotes Registration](screenshots/register.png)
screenshots/register.png

### 3. Dashboard
![MyNotes Dashboard](screenshots/dashboard.png)
screenshots/dashboard.png

### 4. Create Note
![MyNotes Create Note](screenshots/create.png)
screenshots/create.png

### 5. Edit Note
![MyNotes Edit Note](screenshots/edit.png)
screenshots/edit.png


## Project Status

**Development Completed**

The project includes frontend development, backend API development, database integration, frontend and backend integration, CRUD operations, and responsive UI design.

## Author

**Ronak Kumar**

- GitHub: [ronak91206](https://github.com/ronak91206)
- LinkedIn: [Ronak Kumar](https://www.linkedin.com/in/ronak-kumar-aba334255)

---

*SWYNEX Complete Deployed Application | MyNotes – Notes Management Application*
