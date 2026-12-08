const express = require("express");
const path = require("path");

const app = express();
const PORT = 3001;

// Middleware
app.use(express.urlencoded({ extended: true }));
app.use(express.json());

// Serve HTML file
app.get("/", (req, res) => {
    res.sendFile(path.join(__dirname, "index.html"));
});

// Server-side validation
app.post("/register", (req, res) => {
    const { name, email, phone, course } = req.body;

    if (!name || !email || !phone || !course) {
        return res.status(400).send("All fields are required.");
    }

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailPattern.test(email)) {
        return res.status(400).send("Please enter a valid email address.");
    }

    if (!/^[0-9]{10}$/.test(phone)) {
        return res.status(400).send("Phone number must contain 10 digits.");
    }

   res.send(`
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Registration Successful | Cognifyz</title>

    <style>
        * {
            box-sizing: border-box;
        }

        body {
            font-family: Arial, sans-serif;
            background: linear-gradient(135deg, #312e81, #7c3aed);
            min-height: 100vh;
            display: flex;
            justify-content: center;
            align-items: center;
            margin: 0;
            padding: 20px;
        }

        .success-card {
            background: white;
            width: 100%;
            max-width: 480px;
            padding: 40px 30px;
            border-radius: 18px;
            text-align: center;
            box-shadow: 0 15px 40px rgba(0,0,0,0.2);
        }

        .check {
            font-size: 65px;
            color: #16a34a;
        }

        h1 {
            color: #4c1d95;
            margin-bottom: 15px;
        }

        p {
            color: #555;
            line-height: 1.6;
        }

        .welcome {
            font-size: 19px;
            font-weight: bold;
        }

        a {
            display: inline-block;
            margin-top: 20px;
            padding: 13px 28px;
            background: #5b21b6;
            color: white;
            text-decoration: none;
            border-radius: 8px;
        }

        a:hover {
            background: #43158c;
        }

        .footer {
            margin-top: 25px;
            font-size: 12px;
            color: #888;
        }
    </style>
</head>

<body>
    <div class="success-card">
        <div class="check">✓</div>

        <h1>Registration Successful!</h1>

        <p class="welcome">
            Welcome, ${name.replace(/[&<>"']/g, "")}!
        </p>

        <p>Your registration has been completed successfully.</p>

        <p>Your form has passed server-side validation.</p>

        <a href="/">Go Back</a>

        <div class="footer">
            © 2026 Cognifyz Technologies
        </div>
    </div>
</body>
</html>
`); 
});

// Start server
app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});

