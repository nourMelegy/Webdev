
const express = require("express");

const app = express();
app.use(express.json());

// Store posts
const posts = [];
let nextId = 1;

// 1. Create a post
app.post("/posts", (req, res) => {
    const post = {
        id: nextId++,
        title: req.body.title,
        content: req.body.content,
        comments: []
    };

    posts.push(post);
    res.status(201).json(post);
});

// 2. Read all posts
app.get("/posts", (req, res) => {
    res.json(posts);
});

// 3. Edit a post
app.put("/posts/:id", (req, res) => {
    const post = posts.find(p => p.id === Number(req.params.id));

    if (!post) {
        return res.status(404).json({ message: "Post not found" });
    }

    post.title = req.body.title ?? post.title;
    post.content = req.body.content ?? post.content;

    res.json(post);
});

// 4. Delete a post
app.delete("/posts/:id", (req, res) => {
    const index = posts.findIndex(
        p => p.id === Number(req.params.id)
    );

    if (index === -1) {
        return res.status(404).json({ message: "Post not found" });
    }

    posts.splice(index, 1);

    res.json({ message: "Post deleted" });
});

// 5. Add a comment to a post
app.post("/posts/:id/comments", (req, res) => {
    const post = posts.find(p => p.id === Number(req.params.id));

    if (!post) {
        return res.status(404).json({ message: "Post not found" });
    }

    const comment = {
        content: req.body.content
    };

    post.comments.push(comment);

    res.status(201).json(comment);
});

// 6. Read comments of a post
app.get("/posts/:id/comments", (req, res) => {
    const post = posts.find(p => p.id === Number(req.params.id));

    if (!post) {
        return res.status(404).json({ message: "Post not found" });
    }

    res.json(post.comments);
});

// Start server
app.listen(3000, () => {
    console.log("Server running on http://localhost:3000");
});

