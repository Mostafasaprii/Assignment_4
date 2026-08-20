const User = require("./user.model");
const Post = require("./post.model");
const Comment = require("./comment.model");

// User -> Posts
User.hasMany(Post, {
    foreignKey: "userId"
});

Post.belongsTo(User, {
    foreignKey: "userId"
});

// User -> Comments
User.hasMany(Comment, {
    foreignKey: "userId"
});

Comment.belongsTo(User, {
    foreignKey: "userId"
});

// Post -> Comments
Post.hasMany(Comment, {
    foreignKey: "postId"
});

Comment.belongsTo(Post, {
    foreignKey: "postId"
});

module.exports = {
    User,
    Post,
    Comment
};