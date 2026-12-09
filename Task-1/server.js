const express = require('express');
const Database = require('better-sqlite3');

const db = new Database('registrations.db');
db.exec(`
    CREATE TABLE IF NOT EXISTS registrations (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        name TEXT NOT NULL,
        email TEXT NOT NULL,
        phone TEXT NOT NULL,
        course TEXT NOT NULL,
        created_at DATETIME DEFAULT CURRENT_TIMESTAMP
    )
`);

const app = express();
const PORT = 3000;

app.use(express.urlencoded({ extended: true }));
app.use(express.static('public'));
app.set('view engine', 'ejs');

// Registration form submit hone par
app.post('/register', (req, res) => {
    const { name, email, phone, course } = req.body;

// Server-side form validation
    const errors = [];

    if (!name || !name.trim()) {
        errors.push('Full name is required.');
    }

    if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
        errors.push('Please enter a valid email address.');
    }

    if (!phone || !/^[0-9]{10}$/.test(phone.trim())) {
        errors.push('Phone number must contain exactly 10 digits.');
    }

    const allowedCourses = ['BCA', 'MCA', 'B.Tech', 'Other'];

    if (!course || !allowedCourses.includes(course)) {
        errors.push('Please select a valid course.');
    }

    if (errors.length > 0) {
        return res.status(400).send(`
            <!DOCTYPE html>
            <html lang="en">
            <head>
                <meta charset="UTF-8">
                <meta name="viewport" content="width=device-width, initial-scale=1.0">
                <title>Registration Error</title>
            </head>
            <body style="font-family: Arial; max-width: 500px; margin: 60px auto; padding: 20px;">
                <h1 style="color: #dc2626;">Please check your details</h1>
                <ul>
                    ${errors.map(error => `<li>${error}</li>`).join('')}
                </ul>
                <p><a href="/">Back to Registration Form</a></p>
            </body>
            </html>
        `);
    }
    const escapeHtml = (value = '') =>
        String(value).replace(/[&<>"']/g, char => ({
            '&': '&amp;',
            '<': '&lt;',
            '>': '&gt;',
            '"': '&quot;',
            "'": '&#39;'
        }[char]));

    try {
        // Registration details database mein save karna
        const insert = db.prepare(`
            INSERT INTO registrations (name, email, phone, course)
            VALUES (?, ?, ?, ?)
        `);

        insert.run(name, email, phone, course);

        // Successful registration page
        res.render('success', {
name: escapeHtml(name),
email: escapeHtml(email),
phone: escapeHtml(phone),
course: escapeHtml(course)
});
    } catch (error) {
        console.error('Registration error:', error);
        res.status(500).send('Registration save nahi ho paya. Please try again.');
    }
});
// Server start karna
app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});
