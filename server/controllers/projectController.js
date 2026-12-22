
import db from "../config/database.js";

// GET ALL PROJECTS
export const getProjects = async (req, res) => {
  try {
    const [projects] = await db.query(
      `SELECT
        p.*,
        m.name AS methodology_name
       FROM projects p
       LEFT JOIN methodologies m
         ON p.methodology_id = m.id
       WHERE p.user_id = ?
       ORDER BY p.created_at DESC`,
      [req.user.id]
    );

    res.json({
      status: "success",
      data: projects,
    });
  } catch (error) {
    console.error(error);

    res.status(500).json({
      status: "error",
      message: "Failed to retrieve projects",
    });
  }
};

// GET PROJECT DETAIL
export const getProjectById = async (req, res) => {
  try {
    const [projects] = await db.query(
      `SELECT
        p.*,
        m.name AS methodology_name
       FROM projects p
       LEFT JOIN methodologies m
         ON p.methodology_id = m.id
       WHERE p.id = ? AND p.user_id = ?`,
      [req.params.id, req.user.id]
    );

    if (projects.length === 0) {
      return res.status(404).json({
        status: "error",
        message: "Project not found",
      });
    }

    res.json({
      status: "success",
      data: projects[0],
    });
  } catch (error) {
    console.error(error);

    res.status(500).json({
      status: "error",
      message: "Failed to retrieve project",
    });
  }
};

// CREATE PROJECT
export const createProject = async (req, res) => {
  try {
    const {
      name,
      description,
      methodology_id,
      status,
      start_date,
      target_date,
    } = req.body;

    if (!name || !name.trim()) {
      return res.status(400).json({
        status: "error",
        message: "Project name is required",
      });
    }

    const [result] = await db.query(
      `INSERT INTO projects
       (user_id, name, description, methodology_id, status, start_date, target_date)
       VALUES (?, ?, ?, ?, ?, ?, ?)`,
      [
        req.user.id,
        name.trim(),
        description || null,
        methodology_id || null,
        status || "planning",
        start_date || null,
        target_date || null,
      ]
    );

    res.status(201).json({
      status: "success",
      message: "Project created successfully",
      data: {
        id: result.insertId,
        name: name.trim(),
      },
    });
  } catch (error) {
    console.error(error);

    res.status(500).json({
      status: "error",
      message: "Failed to create project",
    });
  }
};

// UPDATE PROJECT
export const updateProject = async (req, res) => {
  try {
    const {
      name,
      description,
      methodology_id,
      status,
      start_date,
      target_date,
    } = req.body;

    if (!name || !name.trim()) {
      return res.status(400).json({
        status: "error",
        message: "Project name is required",
      });
    }

    const [result] = await db.query(
      `UPDATE projects
       SET name = ?,
           description = ?,
           methodology_id = ?,
           status = ?,
           start_date = ?,
           target_date = ?
       WHERE id = ? AND user_id = ?`,
      [
        name.trim(),
        description || null,
        methodology_id || null,
        status || "planning",
        start_date || null,
        target_date || null,
        req.params.id,
        req.user.id,
      ]
    );

    if (result.affectedRows === 0) {
      return res.status(404).json({
        status: "error",
        message: "Project not found",
      });
    }

    res.json({
      status: "success",
      message: "Project updated successfully",
    });
  } catch (error) {
    console.error(error);

    res.status(500).json({
      status: "error",
      message: "Failed to update project",
    });
  }
};

// DELETE PROJECT
export const deleteProject = async (req, res) => {
  try {
    const [result] = await db.query(
      "DELETE FROM projects WHERE id = ? AND user_id = ?",
      [req.params.id, req.user.id]
    );

    if (result.affectedRows === 0) {
      return res.status(404).json({
        status: "error",
        message: "Project not found",
      });
    }

    res.json({
      status: "success",
      message: "Project deleted successfully",
    });
  } catch (error) {
    console.error(error);

    res.status(500).json({
      status: "error",
      message: "Failed to delete project",
    });
  }
};
