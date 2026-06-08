import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import * as API from "../../api/index";

export const getPosts = createAsyncThunk("posts/fetchAll", async () => {
  const res = await API.fetchPosts();
  console.log(res.data);
  return res.data;
});

export const createPost = createAsyncThunk(
  "posts/createPost",
  async (newPost) => {
    const res = await API.createPost(newPost);
    console.log(res);
    return res.data;
  }
);

export const updatePost = createAsyncThunk(
  "posts/updatePost",
  async ({ id, post }) => {
    const res = await API.updatePost(id, post);
    console.log(res);
    return res.data;
  }
);

export const deletePost = createAsyncThunk("posts/deletePost", async (id) => {
  await API.deletePost(id);
  console.log("deleted");
  return id;
});

export const likePost = createAsyncThunk("posts/likePost", async (id) => {
  const res = await API.likePost(id);
  return res.data;
});

const postsSlice = createSlice({
  name: "posts",
  initialState: {
    post: [],
    loading: false,
    error: null,
  },

  extraReducers: (builder) => {
    builder
      .addCase(getPosts.pending, (state) => {
        state.loading = true;
      })
      .addCase(getPosts.fulfilled, (state, action) => {
        state.loading = false;
        state.post = action.payload;
        console.log(state.post);
      })
      .addCase(getPosts.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error;
      })

      // createpost
      .addCase(createPost.pending, (state) => {
        state.loading = true;
      })
      .addCase(createPost.fulfilled, (state, action) => {
        state.loading = false;
        state.post.push(action.payload);
        console.log(action.payload);
      })
      .addCase(createPost.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error;
      })

      //updating post
      .addCase(updatePost.pending, (state) => {
        state.loading = true;
      })

      .addCase(updatePost.fulfilled, (state, action) => {
        const index = state.post.findIndex(
          (post) => post._id === action.payload._id
        );
        if (index !== -1) {
          state.post[index] = action.payload;
        }
        state.loading = false;
        console.log(action.payload, state.post);
        console.log("UPDATED FROM SERVER", action.payload);
        console.log("FOUND INDEX", index);
      })
      .addCase(updatePost.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error;
      })
      // delete post
      .addCase(deletePost.pending, (state) => {
        state.loading = true;
      })
      .addCase(deletePost.fulfilled, (state, action) => {
        state.post = state.post.filter((p) => p._id !== action.payload);
        console.log("deleted");
      })
      .addCase(deletePost.rejected, (state, action) => {
        state.error = action.payload;
      })

      // likepost
      .addCase(likePost.pending, (state, action) => {
        state.loading = true;
      })
      .addCase(likePost.fulfilled, (state, action) => {
        const index = state.post.findIndex((p) => p._id === action.payload._id);
        if (index !== -1) {
          state.post[index] = action.payload;
        }
        state.loading = false;
      })
      .addCase(likePost.rejected, (state, action) => {
        state.error = action.payload;
      });
  },
});
export default postsSlice.reducer;
