const express = require("express");
const router = express.Router();

const Blog = require("../models/Blog");
const auth = require("../middleware/auth");

// Get All Blogs
router.get("/blog", async (req, res) => {
  try {
    const blogs = await Blog.find().sort({ createdAt: -1 });
    res.json(blogs);
  } catch (error) {
    console.log(error);
    res.status(500).json({
      message: "Server Error",
    });
  }
});

// Get Single Blog
router.get("/blog/:id", async (req, res) => {
  try {
    const blog = await Blog.findById(req.params.id);

    if (!blog) {
      return res.status(404).json({
        message: "Blog Not Found",
      });
    }

    res.json(blog);
  } catch (error) {
    console.log(error);
    res.status(500).json({
      message: "Server Error",
    });
  }
});

// Create Blog
router.post("/blog/create",auth, async (req, res) => {
  try {
    const { title, content, author } = req.body;

    const newBlog = new Blog({
      title,
      content,
      author,
    });

    await newBlog.save();

    res.status(201).json({
      message: "Blog Created",
      blog: newBlog,
    });
  } catch (error) {
    console.log(error);
    res.status(500).json({
      message: "Server Error",
    });
  }
});

// Update Blog
router.put("/blog/:id",auth, async (req, res) => {
  
  try {
    const blog = await Blog.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );

    if (!blog) {
      return res.status(404).json({
        message: "Blog Not Found",
      });
    }

    res.json({
      message: "Blog Updated",
      blog,
    });
  } catch (error) {
    console.log(error);
    res.status(500).json({
      message: "Server Error",
    });
  }
});

// Delete Blog
router.delete("/blog/:id", auth, async (req, res) => {
  try {
    const blog = await Blog.findByIdAndDelete(req.params.id);

    if (!blog) {
      return res.status(404).json({
        message: "Blog Not Found",
      });
    }

    res.json({
      message: "Blog Deleted Successfully",
    });
  } catch (error) {
    console.log(error);
    res.status(500).json({
      message: "Server Error",
    });
  }
});

// Search Blogs
router.get("/blog/search/:text", async (req, res) => {
  try {
    const blogs = await Blog.find({
      title: {
        $regex: req.params.text,
        $options: "i",
      },
    });

    res.json(blogs);
  } catch (error) {
    console.log(error);
    res.status(500).json({
      message: "Server Error",
    });
  }
});

// Pagination
router.get("/blogs", async (req, res) => {
  try {
    const page = Number(req.query.page) || 1;
    const limit = 5;
    const skip = (page - 1) * limit;

    const blogs = await Blog.find()
      .skip(skip)
      .limit(limit)
      .sort({ createdAt: -1 });

    res.json(blogs);
  } catch (error) {
    console.log(error);
    res.status(500).json({
      message: "Server Error",
    });
  }
});

module.exports = router;