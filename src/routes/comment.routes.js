const express = require("express");

const router = express.Router();

const commentController = require("../controllers/comment.controller");

router.post("/", commentController.createComments);

router.post(
    "/find-or-create",
    commentController.findOrCreateComment
);

router.get(
    "/search",
    commentController.searchComments
);

router.get(
    "/latest",
    commentController.getLatestComments
);

router.put(
    "/:commentId",
    commentController.updateComment
);

router.get(
    "/:commentId",
    commentController.getCommentDetails
);

module.exports = router;