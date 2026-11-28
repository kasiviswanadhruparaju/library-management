// --- Initial Sample Data & LocalStorage Initialization ---
function initializeLocalStorage() {
  if (!localStorage.getItem('library_admins')) {
    const defaultAdmins = [
      { username: 'admin', password: 'admin123' }
    ];
    localStorage.setItem('library_admins', JSON.stringify(defaultAdmins));
  }

  if (!localStorage.getItem('library_books')) {
    const sampleBooks = [
      { id: 'B001', title: 'Introduction to Algorithms', author: 'Thomas H. Cormen', category: 'Computer Science', publisher: 'MIT Press', total: 5, available: 3 },
      { id: 'B002', title: 'Clean Code', author: 'Robert C. Martin', category: 'Software Engineering', publisher: 'Prentice Hall', total: 4, available: 2 },
      { id: 'B003', title: 'Database System Concepts', author: 'Abraham Silberschatz', category: 'Computer Science', publisher: 'McGraw-Hill', total: 6, available: 6 },
      { id: 'B004', title: 'Digital Logic and Computer Design', author: 'M. Morris Mano', category: 'Electronics', publisher: 'Pearson', total: 3, available: 1 },
      { id: 'B005', title: 'Engineering Mathematics', author: 'B.S. Grewal', category: 'Mathematics', publisher: 'Khanna Publishers', total: 10, available: 8 }
    ];
    localStorage.setItem('library_books', JSON.stringify(sampleBooks));
  }

  if (!localStorage.getItem('library_students')) {
    const sampleStudents = [
      { id: 'S001', name: 'Alice Johnson', department: 'Computer Science', email: 'alice@college.edu', phone: '9876543210' },
      { id: 'S002', name: 'Bob Smith', department: 'Information Technology', email: 'bob@college.edu', phone: '9876543211' },
      { id: 'S003', name: 'Charlie Brown', department: 'Electronics', email: 'charlie@college.edu', phone: '9876543212' },
      { id: 'S004', name: 'Diana Prince', department: 'Mechanical', email: 'diana@college.edu', phone: '9876543213' }
    ];
    localStorage.setItem('library_students', JSON.stringify(sampleStudents));
  }

  if (!localStorage.getItem('library_issues')) {
    const sampleIssues = [
      { id: 'ISS-101', bookId: 'B001', bookTitle: 'Introduction to Algorithms', studentId: 'S001', studentName: 'Alice Johnson', issueDate: '2026-05-01', dueDate: '2026-05-15', status: 'Issued' },
      { id: 'ISS-102', bookId: 'B002', bookTitle: 'Clean Code', studentId: 'S002', studentName: 'Bob Smith', issueDate: '2026-05-03', dueDate: '2026-05-17', status: 'Issued' }
    ];
    localStorage.setItem('library_issues', JSON.stringify(sampleIssues));
  }

  if (!localStorage.getItem('library_returns')) {
    const sampleReturns = [
      { id: 'RET-201', bookId: 'B004', bookTitle: 'Digital Logic and Computer Design', studentId: 'S003', studentName: 'Charlie Brown', issueDate: '2026-04-10', returnDate: '2026-04-20', status: 'Returned' }
    ];
    localStorage.setItem('library_returns', JSON.stringify(sampleReturns));
  }
}

// --- Authentication Guard ---
function checkAuth() {
  const isLoggedIn = localStorage.getItem('isLoggedIn');
  const currentPage = window.location.pathname.split('/').pop();
  
  if (!isLoggedIn && currentPage !== 'login.html') {
    window.location.href = 'login.html';
  } else if (isLoggedIn && currentPage === 'login.html') {
    window.location.href = 'dashboard.html';
  }
}

// --- Logout ---
function logout() {
  localStorage.removeItem('isLoggedIn');
  localStorage.removeItem('currentUser');
  window.location.href = 'login.html';
}

// --- Common UI Shell Render ---
function renderShell(currentPageTitle) {
  const currentUser = localStorage.getItem('currentUser') || 'Administrator';

  const sidebarHTML = `
    <aside class="sidebar" id="sidebar">
      <div class="sidebar-brand">
        <i class="fas fa-book-reader"></i>
        <h2>LibManager</h2>
      </div>
      <ul class="sidebar-menu">
        <li><a href="dashboard.html" class="${currentPageTitle === 'Dashboard' ? 'active' : ''}"><i class="fas fa-home"></i> Dashboard</a></li>
        <li><a href="books.html" class="${currentPageTitle === 'Books Management' ? 'active' : ''}"><i class="fas fa-book"></i> Books</a></li>
        <li><a href="students.html" class="${currentPageTitle === 'Students Management' ? 'active' : ''}"><i class="fas fa-users"></i> Students</a></li>
        <li><a href="issue.html" class="${currentPageTitle === 'Book Issue' ? 'active' : ''}"><i class="fas fa-share-square"></i> Issue Book</a></li>
        <li><a href="returns.html" class="${currentPageTitle === 'Book Returns' ? 'active' : ''}"><i class="fas fa-undo-alt"></i> Return Book</a></li>
        <li><a href="reports.html" class="${currentPageTitle === 'Reports' ? 'active' : ''}"><i class="fas fa-chart-bar"></i> Reports</a></li>
        <li><a href="#" onclick="logout()"><i class="fas fa-sign-out-alt"></i> Logout</a></li>
      </ul>
    </aside>
  `;

  const topbarHTML = `
    <header class="topbar">
      <div class="topbar-left">
        <h1>${currentPageTitle}</h1>
      </div>
      <div class="topbar-right">
        <div class="user-profile">
          <i class="fas fa-user-circle"></i>
          <span>${currentUser}</span>
        </div>
      </div>
    </header>
  `;

  const container = document.querySelector('.app-container');
  if (container) {
    container.insertAdjacentHTML('afterbegin', sidebarHTML);
    const mainContent = container.querySelector('.main-content');
    if (mainContent) {
      mainContent.insertAdjacentHTML('afterbegin', topbarHTML);
    }
  }
}

// Run init on load
document.addEventListener('DOMContentLoaded', () => {
  initializeLocalStorage();
  checkAuth();
});