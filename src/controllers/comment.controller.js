const { Op } = require("sequelize");
const { User, Post, Comment } = require("../models");


const createComments = async (req, res) => {
    try {
        const comments = await Comment.bulkCreate(req.body);

        res.status(201).json({
            message: "Comments created successfully",
            comments
        });
    } catch (error) {
        res.status(400).json({
            message: "Error",
            error: error.message
        });
    }
};


const updateComment = async (req, res) => {
    try {
        const { commentId } = req.params;
        const { content, userId } = req.body;

        const comment = await Comment.findByPk(commentId);

        if (!comment) {
            return res.status(404).json({
                message: "Comment not found"
            });
        }

        if (comment.userId != userId) {
            return res.status(403).json({
                message: "You are not the owner of this comment"
            });
        }

        comment.content = content;

        await comment.save();

        res.status(200).json({
            message: "Comment updated successfully",
            comment
        });
    } catch (error) {
        res.status(400).json({
            message: "Error",
            error: error.message
        });
    }
};


const findOrCreateComment = async (req, res) => {
    try {
        const { content, postId, userId } = req.body;

        const [comment, created] = await Comment.findOrCreate({
            where: {
                content,
                postId,
                userId
            },
            defaults: {
                content,
                postId,
                userId
            }
        });

        res.status(created ? 201 : 200).json({
            message: created
                ? "Comment created successfully"
                : "Comment already exists",
            comment
        });
    } catch (error) {
        res.status(400).json({
            message: "Error",
            error: error.message
        });
    }
};


const searchComments = async (req, res) => {
    try {
        const { content } = req.query;

        const result = await Comment.findAndCountAll({
            where: {
                content: {
                    [Op.like]: `%${content}%`
                }
            }
        });

        res.status(200).json({
            count: result.count,
            comments: result.rows
        });
    } catch (error) {
        res.status(500).json({
            message: "Error",
            error: error.message
        });
    }
};


const getLatestComments = async (req, res) => {
    try {
        const comments = await Comment.findAll({
            order: [["createdAt", "DESC"]],
            limit: 3
        });

        res.status(200).json({
            comments
        });
    } catch (error) {
        res.status(500).json({
            message: "Error",
            error: error.message
        });
    }
};

0
const getCommentDetails = async (req, res) => {
    try {
        const { commentId } = req.params;

        const comment = await Comment.findByPk(commentId, {
            include: [
                {
                    model: User,
                    attributes: ["id", "name"]
                },
                {
                    model: Post,
                    attributes: ["id", "title"]
                }
            ]
        });

        if (!comment) {
            return res.status(404).json({
                message: "Comment not found"
            });
        }

        res.status(200).json({
            comment
        });
    } catch (error) {
        res.status(500).json({
            message: "Error",
            error: error.message
        });
    }
};

module.exports = {
    createComments,
    updateComment,
    findOrCreateComment,
    searchComments,
    getLatestComments,
    getCommentDetails
};