import React from "react";

import { Grid, CircularProgress } from "@mui/material";

import Post from "./Post/Post";
import { useDispatch, useSelector } from "react-redux";
import { getPosts } from "../../Features/Posts/PostSlice";

const Posts = ({ setCurrentId, currentId }) => {
  const posts = useSelector((state) => state.posts);
  const { post } = posts;
  const dispatch = useDispatch();
  // console.log(post);
  return (
    <>
      {!post.length ? (
        // <CircularProgress />
        <h2
          onClick={() => {
            dispatch(getPosts());
          }}
        >
          <CircularProgress />
        </h2>
      ) : (
        <Grid container spacing={3} alignItems="flex-start">
          {post.map((postItem) => (
            <Grid
              item
              key={postItem._id}
              xs={12} // Mobile → 1 per row
              sm={6} // Tablet → 2 per row
              md={6} // Small desktop → 2 per row
              lg={4} // Large desktop → 3 per row
            >
              <Post
                post={postItem}
                setCurrentId={setCurrentId}
                currentId={currentId}
              />
            </Grid>
          ))}
        </Grid>
      )}
    </>
  );
};

export default Posts;
