import React from "react";
import {
  Card,
  CardActions,
  CardContent,
  CardMedia,
  Button,
  Typography,
  Box,
} from "@mui/material";

import ThumbUpAltIcon from "@mui/icons-material/ThumbUpAlt";
import DeleteIcon from "@mui/icons-material/Delete";
import MoreHorizIcon from "@mui/icons-material/MoreHoriz";
import moment from "moment";
import { useDispatch } from "react-redux";
import { deletePost, likePost } from "../../../Features/Posts/PostSlice";

const Post = ({ post, setCurrentId }) => {
  const dispatch = useDispatch();

  return (
    <Card
      sx={{
        borderRadius: 3,
        overflow: "hidden",
        display: "flex",
        flexDirection: "column",
        height: "100%",
        minHeight: 420,
        boxShadow: 3,
      }}
    >
      {/* IMAGE SECTION */}
      <Box sx={{ position: "relative" }}>
        <CardMedia
          component="img"
          image={post.selectedFile}
          alt={post.title}
          sx={{
            width: "100%",
            height: 200,
            objectFit: "cover",
          }}
        />

        {/* Creator + Date (Overlay) */}
        <Box
          sx={{
            position: "absolute",
            top: 10,
            left: 10,
            color: "white",
            background: "rgba(0,0,0,0.5)",
            px: 1.5,
            py: 0.5,
            borderRadius: 2,
          }}
        >
          <Typography variant="subtitle2">{post.creator}</Typography>
          <Typography variant="caption">
            {moment(post.createdAt).fromNow()}
          </Typography>
        </Box>

        {/* Edit Button (Top Right) */}
        <Button
          onClick={() => setCurrentId(post._id)}
          sx={{
            position: "absolute",
            top: 10,
            right: 10,
            minWidth: 0,
            color: "white",
          }}
        >
          <MoreHorizIcon />
        </Button>
      </Box>

      {/* CONTENT */}
      <CardContent sx={{ flexGrow: 1 }}>
        {/* Tags */}
        <Typography variant="body2" color="primary" sx={{ mb: 1 }}>
          {post.tags?.map((tag) => `#${tag} `)}
        </Typography>

        {/* Title */}
        <Typography variant="h6" gutterBottom sx={{ fontWeight: 600 }}>
          {post.title}
        </Typography>

        {/* Message */}
        <Typography variant="body2" color="text.secondary">
          {post.message}
        </Typography>
      </CardContent>

      {/* ACTIONS */}
      <CardActions
        sx={{
          display: "flex",
          justifyContent: "space-between",
          px: 2,
          pb: 2,
        }}
      >
        <Button size="small" onClick={() => dispatch(likePost(post._id))}>
          <ThumbUpAltIcon fontSize="small" sx={{ mr: 1 }} />
          {post.likeCount}
        </Button>

        <Button
          size="small"
          color="error"
          onClick={() => dispatch(deletePost(post._id))}
        >
          <DeleteIcon fontSize="small" />
        </Button>
      </CardActions>
    </Card>
  );
};

export default Post;
