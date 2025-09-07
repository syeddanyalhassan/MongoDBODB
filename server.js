// file: server.js

const express = require('express');
const mongoose = require('mongoose');
const path = require('path');
require('dotenv').config();

const app = express();
const PORT = 3000;

// Connect to MongoDB
mongoose.connect(process.env.MONGODB_URI, {
    useNewUrlParser: true,
    useUnifiedTopology: true,
}).then(() => {
    console.log('MongoDB connected successfully!');
}).catch(err => {
    console.error('MongoDB connection error:', err);
});

// Middleware to serve static files from the 'public' directory
app.use(express.static(path.join(__dirname, 'public')));
app.use(express.json());

// -----------------------------------------------
// Mongoose Schema and Model (The ODM Core)
// -----------------------------------------------
const postSchema = new mongoose.Schema({
    title: { type: String, required: true },
    author: { type: String, required: true },
    content: { type: String, required: true },
    date: { type: Date, default: Date.now }
});

const Post = mongoose.model('Post', postSchema);
// -----------------------------------------------

// API endpoint to get all posts
app.get('/api/posts', async (req, res) => {
    try {
        const posts = await Post.find(); // Mongoose method to find all documents
        res.json(posts);
    } catch (error) {
        res.status(500).json({ error: 'Failed to fetch posts' });
    }
});

// API endpoint to create a new post
app.post('/api/posts', async (req, res) => {
    try {
        const newPost = new Post(req.body); // Create a Mongoose document from the request body
        await newPost.save(); // Mongoose method to save the document
        res.status(201).json(newPost);
    } catch (error) {
        res.status(400).json({ error: 'Failed to create post. Check required fields.' });
    }
});

app.listen(PORT, () => {
    console.log(`Server is running at http://localhost:${PORT}`);
});