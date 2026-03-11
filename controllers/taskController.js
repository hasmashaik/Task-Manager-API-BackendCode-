import { query } from "../config/db.js";


// CREATE TASK
export const createTask = async (req, res) => {
  try {

    const { title, description } = req.body;

    const result = await query(
      "INSERT INTO tasks (title, description) VALUES ($1,$2) RETURNING *",
      [title, description]
    );

    res.json({
      message: "Task created",
      data: result.rows[0]
    });

  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};


// GET ALL TASKS
export const getTasks = async (req, res) => {
  try {

    const result = await query("SELECT * FROM tasks ORDER BY id");

    res.json(result.rows);

  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};


// GET TASK BY ID
export const getTaskById = async (req, res) => {
  try {

    const id = req.params.id;

    const result = await query(
      "SELECT * FROM tasks WHERE id=$1",
      [id]
    );

    res.json(result.rows[0]);

  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};


// UPDATE TASK
export const updateTask = async (req, res) => {
  try {

    const id = req.params.id;
    const { title, description } = req.body;

    const result = await query(
      "UPDATE tasks SET title=$1, description=$2 WHERE id=$3 RETURNING *",
      [title, description, id]
    );

    res.json({
      message: "Task updated",
      data: result.rows[0]
    });

  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};


// DELETE TASK
export const deleteTask = async (req, res) => {
  try {

    const id = req.params.id;

    await query(
      "DELETE FROM tasks WHERE id=$1",
      [id]
    );

    res.json({
      message: "Task deleted"
    });

  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};