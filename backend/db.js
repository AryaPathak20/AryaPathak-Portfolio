console.log("DB FILE LOADED");
const mysql = require("mysql2");

const db = mysql.createConnection({
    host: "localhost",
    user: "root",
    password: "arya2087",
    database: "AryaPathak_db"
});

db.connect((err) => {
    if (err) {
        console.error(err);
        return;
    }

    console.log("✅ MySQL Connected");
});

module.exports = db;