
import pool from "@/lib/db";

// GET ALL USERS
export async function findAll() {
    const result = await pool.query(
        "SELECT * FROM users ORDER BY id ASC"
    );

    return result.rows;
}

// GET USER BY ID
export async function findById(id) {
    const result = await pool.query(
        "SELECT * FROM users WHERE id = $1",
        [id]
    );

    return result.rows[0] || null;
}

// CREATE USER
export async function create(data) {
    const result = await pool.query(
        `INSERT INTO users (name, email)
         VALUES ($1, $2)
         RETURNING *`,
        [data.name, data.email]
    );

    return result.rows[0];
}

// UPDATE USER
export async function update(id, data) {
    const result = await pool.query(
        `UPDATE users
         SET name = $1,
             email = $2,
             updated_at = CURRENT_TIMESTAMP
         WHERE id = $3
         RETURNING *`,
        [data.name, data.email, id]
    );

    return result.rows[0] || null;
}

// DELETE USER
export async function remove(id) {
    const result = await pool.query(
        "DELETE FROM users WHERE id = $1 RETURNING id",
        [id]
    );

    return result.rowCount > 0;
}
