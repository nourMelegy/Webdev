const mongoose = require("mongoose");

const commentSchema = new mongoose.Schema({
    content: {
        type: String,
        required: true
    }
});

// Define the structure of a post
const postSchema = new mongoose.Schema({
    title: {
        type: String,
        required: true
    },

    content: {
        type: String,
        required: true
    },

    comments: [commentSchema]
});

// Create and export the Post model
module.exports = mongoose.model("Post", postSchema);
