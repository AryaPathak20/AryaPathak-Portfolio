console.log("SERVER STARTED");

const express = require("express");
const cors = require("cors");
const db = require("./db");

console.log("DB IMPORTED");

const app = express();

app.use(cors());
app.use(express.json());


// Home Route
app.get("/", (req, res) => {
    res.send("Arya Backend Running 🚀");
});


// Test Database Route
app.get("/test-db", (req, res) => {

    db.query(
        "SELECT NOW() AS currentTime",
        (err, result) => {

            if (err) {
                return res.status(500).json(err);
            }

            res.json(result);
        }
    );

});


// Contact Form Route
app.post("/contact", (req, res) => {

    console.log("Received Data:", req.body);

    const { name, email, message } = req.body;

    const sql =
        "INSERT INTO contacts (name, email, message) VALUES (?, ?, ?)";

    db.query(
        sql,
        [name, email, message],
        (err, result) => {

            if (err) {
                console.error(err);

                return res.status(500).json({
                    message: "Error saving data"
                });
            }

            res.json({
                message: "Message saved successfully!"
            });

        }
    );

});


// Start Server
app.listen(5000, () => {
    console.log("Server running on port 5000");
});