/**
 * GREETING APP - Assignment Implementation
 * Logic: POST request takes the name -> Stores in Session -> GET request displays it
 */

const express = require('express');
const session = require('express-session');
const app = express();
const PORT = 3000;

// 1. MIDDLEWARE 
// This allows the backend to read the data sent from the HTML form
app.use(express.urlencoded({ extended: true }));

// This allows the server to remember the user's name after redirecting
app.use(session({
    secret: 'assignment-secret-key',
    resave: false,
    saveUninitialized: true
}));

// 2. FRONTEND: Initial Page (GET Request)
// This displays the form you see in the screenshot
app.get('/', (req, res) => {
    res.send(`
        <div style="text-align: center; margin-top: 50px; font-family: sans-serif;">
            <h1>Welcome</h1>
            <p>Please enter your name to receive a greeting.</p>
            <form action="/submit-name" method="POST">
                <input type="text" name="userName" placeholder="Enter your name" required 
                       style="padding: 10px; border-radius: 5px; border: 1px solid #ccc;">
                <br><br>
                <button type="submit" style="padding: 10px 20px; background: #6366f1; color: white; border: none; border-radius: 5px; cursor: pointer;">
                    Get Greeting
                </button>
            </form>
        </div>
    `);
});

// 3. BACKEND: Process Data (POST Request)
// This takes the name and stores it in a variable (session)
app.post('/submit-name', (req, res) => {
    const name = req.body.userName; // Take in name
    req.session.userGreetingName = name; // Store in session variable
    res.redirect('/greet'); // Redirect to the GET page
});

// 4. FRONTEND: Redirected Page (GET Request)
// This displays the stored name on a new page
app.get('/greet', (req, res) => {
    const name = req.session.userGreetingName || 'Guest';
    res.send(`
        <div style="text-align: center; margin-top: 50px; font-family: sans-serif;">
            <h1 style="color: #6366f1;">Hello, ${name}!</h1>
            <a href="/" style="text-decoration: none; color: gray;">Go Back</a>
        </div>
    `);
});

// Start Server
app.listen(PORT, () => {
    console.log(`Server is running at http://localhost:${PORT}`);
});