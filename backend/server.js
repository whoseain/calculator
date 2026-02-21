const express = require("express");
const app = express();

app.use(express.static("public"));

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
    res.json({ result: Number(a) / Number(b) });
});

app.listen(3000, () => {
    console.log("Server running on port 3000");
});
const express = require("express");
const app = express();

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
    res.json({ result: Number(a) / Number(b) });
});

app.listen(3000, () => {
    console.log("Server running on port 3000");
});
