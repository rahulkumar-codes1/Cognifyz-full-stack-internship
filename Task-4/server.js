const express = require("express");
const path = require("path");

const app = express();
const PORT = 3003;

app.use(express.static(__dirname));

app.get("/", (req, res) => {
    res.sendFile(path.join(__dirname, "index.html"));
});

app.listen(PORT, () => {
    console.log(`Task 4 server running at http://localhost:${PORT}`);
});