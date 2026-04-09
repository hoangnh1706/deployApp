const { getPool } = require("./backend/src/config/db");
require("dotenv").config();

async function checkSchema() {
    try {
        const pool = getPool();
        const res = await pool.query("SELECT column_name, data_type FROM information_schema.columns WHERE table_name = 'users'");
        console.log("Users table columns:", res.rows);
        
        const userRes = await pool.query("SELECT * FROM users LIMIT 1");
        console.log("First user sample:", userRes.rows[0]);
    } catch (err) {
        console.error("Error checking schema:", err);
    } finally {
        process.exit();
    }
}

checkSchema();
