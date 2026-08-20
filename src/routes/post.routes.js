const express = require("express");

const router = express.Router();

const postController = require("../controllers/post.controller");

router.post("/", postController.createPost);

router.get("/details", postController.getPostsDetails);

router.get("/comment-count", postController.getPostsCommentCount);

router.delete("/:postId", postController.deletePost);

module.exports = router;