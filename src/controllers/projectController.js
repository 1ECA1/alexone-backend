import Project from "../models/Project.js";

// @desc    Create a new project
// @route   POST /api/projects
// @access  Admin
export const createProject = async (req, res) => {
  try {
    const body = req.body || {};

    const {
      title,
      client,
      description,
      technologies,
      category,
      image,
      liveUrl,
      githubUrl,
      isPublished,
      featured,
    } = body;

    console.log("PROJECT VALIDATION:", {
  title: Boolean(title),
  description: Boolean(description),
  image: Boolean(image)
});

    if (!title || !description || !image) {
      return res.status(400).json({
        success: false,
        message: "Title, description and image are required",
      });
    }

    const project = await Project.create({
      title,
      client,
      description,
      technologies,
      category,
      image,
      liveUrl,
      githubUrl,
      isPublished,
      featured,
    });

    return res.status(201).json({
      success: true,
      message: "Project created successfully",
      project,
    });
  } catch (error) {
    console.error("Create project error:", error.message);

    return res.status(500).json({
      success: false,
      message: "Failed to create project",
    });
  }
};

// @desc    Get all published projects
// @route   GET /api/projects
// @access  Public
export const getPublishedProjects = async (req, res) => {
  try {
    const projects = await Project.find({ isPublished: true }).sort({
      createdAt: -1,
    });

    return res.status(200).json({
      success: true,
      count: projects.length,
      projects,
    });
  } catch (error) {
    console.error("Get projects error:", error.message);

    return res.status(500).json({
      success: false,
      message: "Failed to fetch projects",
    });
  }
};

// @desc    Get all projects for admin
// @route   GET /api/projects/admin
// @access  Admin
export const getAllProjects = async (req, res) => {
  try {
    const projects = await Project.find().sort({ createdAt: -1 });

    return res.status(200).json({
      success: true,
      count: projects.length,
      projects,
    });
  } catch (error) {
    console.error("Get all projects error:", error.message);

    return res.status(500).json({
      success: false,
      message: "Failed to fetch projects",
    });
  }
};

// @desc    Update a project
// @route   PUT /api/projects/:id
// @access  Admin
export const updateProject = async (req, res) => {
  try {
    const project = await Project.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    });

    if (!project) {
      return res.status(404).json({
        success: false,
        message: "Project not found",
      });
    }

    return res.status(200).json({
      success: true,
      message: "Project updated successfully",
      project,
    });
  } catch (error) {
    console.error("Update project error:", error.message);

    return res.status(500).json({
      success: false,
      message: "Failed to update project",
    });
  }
};

// @desc    Delete a project
// @route   DELETE /api/projects/:id
// @access  Admin
export const deleteProject = async (req, res) => {
  try {
    const project = await Project.findByIdAndDelete(req.params.id);

    if (!project) {
      return res.status(404).json({
        success: false,
        message: "Project not found",
      });
    }

    return res.status(200).json({
      success: true,
      message: "Project deleted successfully",
    });
  } catch (error) {
    console.error("Delete project error:", error.message);

    return res.status(500).json({
      success: false,
      message: "Failed to delete project",
    });
  }
};
