const express = require("express");
const mongoose = require("mongoose");
const Post = require("./models/Post");
const app = express();
app.use(express.json());

// 1. Create a post
app.post("/posts", async (req, res) => {
    try {
        const post = await Post.create({
            title: req.body.title,
            content: req.body.content,
            comments: []
        });

        res.status(201).json(post);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
});

// 2. Read all posts
app.get("/posts", async (req, res) => {
    try {
        const posts = await Post.find();
        res.json(posts);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// 3. Edit a post
app.put("/posts/:id", async (req, res) => {
    try {
        const updateData = {};

        if (req.body.title !== undefined) {
            updateData.title = req.body.title;
        }

        if (req.body.content !== undefined) {
            updateData.content = req.body.content;
        }

        const post = await Post.findByIdAndUpdate(
            req.params.id,
            { $set: updateData },
            { new: true, runValidators: true }
        );

        if (!post) {
            return res.status(404).json({
                message: "Post not found"
            });
        }

        res.json(post);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
});

// 4. Delete a post
app.delete("/posts/:id", async (req, res) => {
    try {
        const post = await Post.findByIdAndDelete(req.params.id);

        if (!post) {
            return res.status(404).json({
                message: "Post not found"
            });
        }

        res.json({ message: "Post deleted" });
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
});

// 5. Add a comment to a post
app.post("/posts/:id/comments", async (req, res) => {
    try {
        const post = await Post.findById(req.params.id);

        if (!post) {
            return res.status(404).json({
                message: "Post not found"
            });
        }

        const comment = {
            content: req.body.content
        };

        post.comments.push(comment);
        await post.save();

        res.status(201).json(comment);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
});

// 6. Read comments of a post
app.get("/posts/:id/comments", async (req, res) => {
    try {
        const post = await Post.findById(req.params.id);

        if (!post) {
            return res.status(404).json({
                message: "Post not found"
            });
        }

        res.json(post.comments);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
});

// Connect to MongoDB and start server
mongoose.connect("mongodb+srv://nourmostafaasu_db_user:Jz2X6xKDbi9qx@clusterlab9.niegubn.mongodb.net/")
    .then(() => {
        console.log("MongoDB connected successfully");

        app.listen(3000, () => {
            console.log("Server running on http://localhost:3000");
        });
    })
    .catch(error => {
        console.log("MongoDB connection error:", error);
    });
