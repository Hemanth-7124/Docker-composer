import dotenv from 'dotenv';
import mysql from 'mysql2/promise';
import path from 'path';
import { fileURLToPath } from 'url';

// Get directory name in ES modules
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Load .env from project root (works for both Docker and local dev)
dotenv.config({ path: path.resolve(__dirname, '../../.env') });

console.log("DB connection", process.env.MYSQL_HOST || process.env.DB_HOST)
const db = mysql.createPool({
  host: process.env.MYSQL_HOST || process.env.DB_HOST,
  port: parseInt(process.env.MYSQL_PORT || process.env.DB_PORT || '3306'),
  user: process.env.MYSQL_USER || process.env.DB_USER,
  password: process.env.MYSQL_PASSWORD || process.env.DB_PASSWORD,
  database: process.env.MYSQL_DATABASE || process.env.DB_NAME,
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0,
  connectTimeout: 60000, // 60 seconds
});

db.on('error', err => {
  console.error('Database connection lost:', err);
});




// Test the connection
(async () => {
  try {
    const conn = await db.getConnection();
    console.log('✅ Connected to AWS RDS successfully!');
    conn.release();
  } catch (err) {
    console.error('❌ Database connection failed:', err.message);
  }
})();



console.log("DB connection",db)

// Get all todos
export const getAllTodos = async (req, res) => {
  try {
   
    const [rows] = await db.execute('SELECT * FROM todos ORDER BY created_at DESC');
   
    res.json({ success: true, data: rows });
  } catch (error) {
    console.error('Error fetching todos:', error);
    res.status(500).json({ success: false, message: 'Failed to fetch todos' });
  }
};

// Create a new todo
export const createTodo = async (req, res) => {
  try {
    const { title, description, completed = false } = req.body;

    if (!title) {
      return res.status(400).json({ success: false, message: 'Title is required' });
    }

    const [result] = await db.execute(
      'INSERT INTO todos (title, description, completed) VALUES (?, ?, ?)',
      [title, description || '', completed]
    );

    const insertId = result.insertId;
    const [rows] = await db.execute('SELECT * FROM todos WHERE id = ?', [insertId]);
    const createdTodo = rows[0];

    res.status(201).json({ success: true, data: createdTodo });
  } catch (error) {
    console.error('Error creating todo:', error);
    res.status(500).json({ success: false, message: 'Failed to create todo' });
  }
};

// Update a todo
export const updateTodo = async (req, res) => {
  try {
    const { id } = req.params;
    const updates = [];
    const values = [];

    if (req.body.title !== undefined) {
      updates.push('title = ?');
      values.push(req.body.title);
    }
    if (req.body.description !== undefined) {
      updates.push('description = ?');
      values.push(req.body.description);
    }
    if (req.body.completed !== undefined) {
      updates.push('completed = ?');
      values.push(req.body.completed);
    }

    if (updates.length === 0) {
      return res.status(400).json({ success: false, message: 'No fields to update' });
    }

    values.push(id);
    await db.execute(`UPDATE todos SET ${updates.join(', ')} WHERE id = ?`, values);

    const [rows] = await db.execute('SELECT * FROM todos WHERE id = ?', [id]);
    const updatedTodo = rows[0];

    if (!updatedTodo) {
      return res.status(404).json({ success: false, message: 'Todo not found' });
    }

    res.json({ success: true, data: updatedTodo });
  } catch (error) {
    console.error('Error updating todo:', error);
    res.status(500).json({ success: false, message: 'Failed to update todo' });
  }
};

// Delete a todo
export const deleteTodo = async (req, res) => {
  try {
    const { id } = req.params;
    const [result] = await db.execute('DELETE FROM todos WHERE id = ?', [id]);

    if (result.affectedRows === 0) {
      return res.status(404).json({ success: false, message: 'Todo not found' });
    }

    res.json({ success: true, message: 'Todo deleted successfully' });
  } catch (error) {
    console.error('Error deleting todo:', error);
    res.status(500).json({ success: false, message: 'Failed to delete todo' });
  }
};
