const express = require("express");
const app = express();

app.use(express.static("public"));

app.get("/", (req, res) => {
    res.send("Calculator API Running");
});

app.get("/add", (req, res) => {
    const { a, b } = req.query;
    res.json({ result: Number(a) + Number(b) });
});

app.get("/sub", (req, res) => {
    const { a, b } = req.query;
    res.json({ result: Number(a) - Number(b) });
});

app.get("/mul", (req, res) => {
    const { a, b } = req.query;
    res.json({ result: Number(a) * Number(b) });
});

app.get("/div", (req, res) => {
    const { a, b } = req.query;

    if (Number(b) === 0) {
        return res.status(400).json({ error: "Cannot divide by zero" });
    }

    res.json({ result: Number(a) / Number(b) });
});

app.listen(3000, () => {
    console.log("Server running on port 3000");
});
