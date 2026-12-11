
import mongoose from "mongoose";

const projectSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, "Project title is required"],
      trim: true
    },

    client: {
      type: String,
      trim: true,
      default: ""
    },

    description: {
      type: String,
      required: [true, "Project description is required"],
      trim: true
    },

    technologies: {
      type: [String],
      required: true,
      default: []
    },

    category: {
      type: String,
      trim: true,
      default: "Web Development"
    },

    image: {
      type: String,
      required: [true, "Project image is required"]
    },

    liveUrl: {
      type: String,
      trim: true,
      default: ""
    },

    githubUrl: {
      type: String,
      trim: true,
      default: ""
    },

    isPublished: {
      type: Boolean,
      default: false
    },

    featured: {
      type: Boolean,
      default: false
    }
  },
  { timestamps: true }
);

const Project = mongoose.model("Project", projectSchema);

export default Project;
