const express = require("express");
const bodyParser = require("body-parser");
const path = require("path");

const app = express();
app.use(bodyParser.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, "public")));
app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));

let tasks = [];

app.get("/", (req, res) => {
    res.render("index", { tasks: tasks });
});

app.post("/addtask", (req, res) => {
    const task = req.body.newtask;
    if (task) tasks.push(task);
    res.redirect("/");
});

app.post("/deletetask", (req, res) => {
    const index = req.body.index;
    tasks.splice(index, 1);
    res.redirect("/");
});

app.listen(3000, () => console.log("Server running on http://localhost:3000"));
