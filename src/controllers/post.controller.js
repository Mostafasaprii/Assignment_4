const { Sequelize } = require("sequelize");
const { User, Post, Comment } = require("../models");

// 1. Create Post
const createPost = async (req, res) => {
    try {
        const { title, content, userId } = req.body;

        const post = new Post({
            title,
            content,
            userId
        });

        await post.save();

        res.status(201).json({
            message: "Post created successfully",
            post
        });

    } catch (error) {
        res.status(400).json({
            message: "Error",
            error: error.message
        });
    }
};


// 2. Delete Post
const deletePost = async (req, res) => {
    try {
        const { postId } = req.params;
        const { userId } = req.body;

        const post = await Post.findByPk(postId);

        if (!post) {
            return res.status(404).json({
                message: "Post not found"
            });
        }

        if (post.userId != userId) {
            return res.status(403).json({
                message: "You are not the owner of this post"
            });
        }

        await post.destroy();

        res.status(200).json({
            message: "Post deleted successfully"
        });

    } catch (error) {
        res.status(500).json({
            message: "Error",
            error: error.message
        });
    }
};


// 3. Get Posts with User and Comments
const getPostsDetails = async (req, res) => {
    try {
        const posts = await Post.findAll({
            attributes: ["id", "title"],

            include: [
                {
                    model: User,
                    attributes: ["id", "name"]
                },
                {
                    model: Comment,
                    attributes: ["id", "content"]
                }
            ]
        });

        res.status(200).json({
            posts
        });

    } catch (error) {
        res.status(500).json({
            message: "Error",
            error: error.message
        });
    }
};


// 4. Get Posts with Comment Count
const getPostsCommentCount = async (req, res) => {
    try {
        const posts = await Post.findAll({
            attributes: [
                "id",
                "title",
                [
                    Sequelize.fn(
                        "COUNT",
                        Sequelize.col("Comments.id")
                    ),
                    "commentCount"
                ]
            ],

            include: [
                {
                    model: Comment,
                    attributes: []
                }
            ],

            group: ["Post.id"]
        });

        res.status(200).json({
            posts
        });

    } catch (error) {
        res.status(500).json({
            message: "Error",
            error: error.message
        });
    }
};


module.exports = {
    createPost,
    deletePost,
    getPostsDetails,
    getPostsCommentCount
};