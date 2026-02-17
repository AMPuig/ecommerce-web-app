// Import the Express framework
const express = require('express');

// Import the database connection
const db = require('./db/db_connection');

// Create an Express application
const app = express();

// ----------------------------
// CONFIGURATION
// ----------------------------

// Set EJS as the template engine
// This allows rendering .ejs files from the "views" folder
app.set('view engine', 'ejs');

// Make the "public" folder available for static files (CSS, JS, images)
app.use(express.static('public'));

// Allow Express to read form data sent via POST
app.use(express.urlencoded({ extended: true }));

// ----------------------------
// ROUTES (temporary test route)
// ----------------------------

// Test route to check that the server is working
app.get('/', (req, res) => {
  res.send('Server is running correctly');
});


// ----------------------------
// LOGIN ROUTE
// ----------------------------

// GET /login
// Renders the login page
app.get('/login', (req, res) => {
  res.render('login');
});

// ----------------------------
// SHOP ROUTE 
// ----------------------------

// GET /shop
// Displays the shop page after successful login
app.get('/shop', async (req, res) => {
  try {
    const [products] = await db.query('SELECT * FROM products');
    res.render('shop', { 
      products, 
      query: req.query,});
} catch (error) {
  console.error(error);
  res.render('shop',{
    products: [],
    error: 'Unable to load products'
  });
}
  
});

// ----------------------------
// PURCHASE ROUTE
// ----------------------------

// POST /purchase
// Calculates total cost of selected products
app.post('/purchase', async (req, res) => {
  try {
  
    const [products] = await db.query('SELECT * FROM products'); 
    let total = 0; // Initialize total cost

    // Loop through all products  
    products.forEach(product => {
    // Read quantity from form data
    const quantity = parseInt(req.body[`quantity_${product.id}`]) || 0;
    // Calculate total cost
    total += product.price * quantity;
  });

  //Validation: No products selected
  if (total === 0) {
    return res.redirect('/shop?error=empty')
    };


  // If total > 0, send total to summary page
  res.render('summary', {
    total: total.toFixed(2) // Format to 2 decimal places
  });

} catch (error) {
    console.error(error);
    res.render('shop', {
      products: [],
      error: 'Unable to process purchase'
    });
  }
});



// ----------------------------
// SERVER
// ----------------------------

// Define the port number
const PORT = 3000;

// ----------------------------
// LOGIN FORM HANDLING
// ----------------------------

// POST /login
// Handles login form submission
app.post('/login', (req, res) => {

  // Read values from the form
  const email = req.body.email;
  const password = req.body.password;

  // ----------------------------
  // BASIC VALIDATION
  // ----------------------------

  // Check for empty fields 
  if (!email || !password) {
    return res.render('login', {
      error: 'All fields are required'
    });
  }

// Simple email format validation
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(email)) {
    return res.render('login', {
      error: 'Please enter a valid email address'
    });
  } 


  // Fixed credentials (as required by the assignment)
  const correctEmail = 'user@123.com';
  const correctPassword = 'pass';

  // Check if credentials are correct
  if (email === correctEmail && password === correctPassword) {
    // Login successful → redirect to shop page
    res.redirect('/shop');
  } else {
    // Login failed → reload login page with error message
    res.render('login', {
      error: 'Invalid email or password'
    });
  }
});


// Start the server
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});


