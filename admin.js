// Admin Panel Functionality
document.addEventListener('DOMContentLoaded', function() {
    // Check if user is already logged in
    const isLoggedIn = localStorage.getItem('adminLoggedIn');
    if (isLoggedIn) {
        showAdminDashboard();
    }
    
    // Login Form
    const loginForm = document.getElementById('admin-login-form');
    if (loginForm) {
        loginForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const email = document.getElementById('admin-email').value;
            const password = document.getElementById('admin-password').value;
            
            // Simple validation (in a real app, you would verify against a server)
            if (email && password) {
                // For demo purposes, any non-empty credentials will work
                localStorage.setItem('adminLoggedIn', 'true');
                showAdminDashboard();
            } else {
                alert('Please enter both email and password');
            }
        });
    }
    
    // Show signup form
    const showSignup = document.getElementById('show-signup');
    if (showSignup) {
        showSignup.addEventListener('click', function(e) {
            e.preventDefault();
            alert('In a real application, this would show a signup form. For demo purposes, you can use any credentials to login.');
        });
    }
    
    // Logout functionality
    const logoutBtn = document.getElementById('admin-logout');
    if (logoutBtn) {
        logoutBtn.addEventListener('click', function() {
            localStorage.removeItem('adminLoggedIn');
            location.reload();
        });
    }
    
    // Product Management
    const addProductBtn = document.getElementById('add-product-btn');
    const productModal = document.getElementById('product-modal');
    const closeProductModal = document.getElementById('close-product-modal');
    
    if (addProductBtn && productModal) {
        addProductBtn.addEventListener('click', function() {
            document.getElementById('product-modal-title').textContent = 'Add New Product';
            productModal.style.display = 'flex';
        });
    }
    
    if (closeProductModal) {
        closeProductModal.addEventListener('click', function() {
            productModal.style.display = 'none';
        });
    }
    
    // Close modal when clicking outside
    window.addEventListener('click', function(e) {
        if (e.target === productModal) {
            productModal.style.display = 'none';
        }
    });
    
    // Product form submission
    const productForm = document.getElementById('product-form');
    if (productForm) {
        productForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Get form data
            const name = document.getElementById('product-name').value;
            const category = document.getElementById('product-category').value;
            const price = document.getElementById('product-price').value;
            const description = document.getElementById('product-description').value;
            
            // In a real app, you would send this data to your server
            alert(`Product "${name}" would be saved to the database.`);
            
            // Close modal and reset form
            productModal.style.display = 'none';
            productForm.reset();
        });
    }
    
    // Edit and Delete buttons
    const editButtons = document.querySelectorAll('.btn-edit');
    editButtons.forEach(button => {
        button.addEventListener('click', function() {
            const row = this.closest('tr');
            const id = row.cells[0].textContent;
            const name = row.cells[1].textContent;
            
            // In a real app, you would fetch the product data and populate the form
            document.getElementById('product-modal-title').textContent = `Edit Product: ${name}`;
            document.getElementById('product-name').value = name;
            // Populate other fields as needed
            
            productModal.style.display = 'flex';
        });
    });
    
    const deleteButtons = document.querySelectorAll('.btn-delete');
    deleteButtons.forEach(button => {
        button.addEventListener('click', function() {
            const row = this.closest('tr');
            const name = row.cells[1].textContent;
            
            if (confirm(`Are you sure you want to delete "${name}"?`)) {
                // In a real app, you would send a delete request to your server
                row.remove();
                alert(`"${name}" has been deleted.`);
            }
        });
    });
});

function showAdminDashboard() {
    document.querySelector('.auth-form').style.display = 'none';
    document.getElementById('admin-dashboard').style.display = 'block';
}