# Library Management System (College Mini-Project)

A complete, modern, and responsive **Library Management System** built with HTML5, CSS3, and vanilla JavaScript. Designed with a professional blue-and-white college interface, sidebar navigation, dynamic statistic cards, and persistent `localStorage` data storage.

---

## Features

1. **Authentication & Registration**:
   - Secure login page with credential validation (Default: `admin` / `admin123`).
   - **New Admin Registration**: Register new administrator/librarian accounts directly from the login screen with password confirmation and duplicate username checks.
   - Show/hide password toggle, persistent session management across tabs, and logout functionality.
2. **Professional Dashboard**: Real-time overview of Total Books, Available Books, Issued Books, Total Students, and recent issue/return logs.
3. **Book Management**: Add, edit, delete, search (by title, author, or ID), filter by category, and track available book quantities.
4. **Student Management**: Register, update, delete, and search student records across departments.
5. **Book Issue Management**: Issue books to registered students, automatically decrease available quantities, and prevent issuing books with zero availability.
6. **Book Return Management**: Process returns, automatically restore book inventory quantities, update status to Returned, and maintain complete return history.
7. **Reports & Analytics**: Comprehensive statistical overview including most issued books, full issue history, and return logs.
8. **Responsive Design**: Fully mobile-friendly layout with smooth hover effects and modern card-based styling.

---

## Project Structure

```text
library-management-system/
├── index.html          # Root entry point & auth router
├── login.html          # Administrator login & registration interface
├── dashboard.html      # Main system dashboard & statistics
├── books.html          # Book catalog & inventory management
├── students.html       # Student records management
├── issue.html          # Book issuing module
├── returns.html        # Book return processing module
├── reports.html        # Comprehensive system reports
├── style.css           # Global modern CSS styling
├── script.js           # Shared utilities, auth guards & localStorage handlers
└── README.md           # Project documentation
