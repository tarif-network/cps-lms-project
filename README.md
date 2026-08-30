CPS Academy LMS

A Learning Management System built with Next.js and Strapi.

## Features

* **Multi-Role Authentication**: Secure JWT authentication for `admin`, `manager`, `instructor`, and `student`.
* **Admin Dashboard (`/admin`)**:
  * View all users and courses.
  * User role assignment

* **Content Manager Dashboard (`/manager`)**:
  * Create new courses.
  * Assign courses to instructors.

* **Instructor Dashboard (`/instructor`)**:
  * Showing only courses assigned to them instructor.
  * Create own courses.

* **Student & Public Browsing**:
  * Student and Public can view courses.

---

## Getting Started (Local Setup)


### 1. Backend Setup (Strapi)


### Prerequisites
* **Node.js**
* **npm** 
---

### 1. Start the Backend (Strapi)

Open your terminal and run:

```bash
# Navigate to backend directory
cd backend

# Install dependencies
npm install

# Start the Strapi development server
npm run develop

### 2. Start the Frontend (Next.js)

Open a new terminal window:

cd frontend
npm install

Create a .env.local file inside the frontend folder:

NEXT_PUBLIC_STRAPI_URL=http://localhost:1337

Start the development server:

npm run dev

- Open http://localhost:3000 in your browser.