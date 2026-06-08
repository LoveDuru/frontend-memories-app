import { configureStore } from "@reduxjs/toolkit";
import postsReducer from "../Features/Posts/PostSlice";
const store = configureStore({
  reducer: {
    posts: postsReducer,
  },
});

export default store;
