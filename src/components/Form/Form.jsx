import React, { useEffect, useState } from "react";
import { TextField, Paper, Button, Typography } from "@mui/material";
import FileBase from "react-file-base64";
import { useDispatch, useSelector } from "react-redux";
import { createPost, updatePost } from "../../Features/Posts/PostSlice";

const Form = ({ currentId, setCurrentId }) => {
  const [postData, setPostData] = useState({
    creator: "",
    title: "",
    message: "",
    tags: "",
    selectedFile: "",
  });
  const post = useSelector((state) =>
    currentId ? state.posts.post.find((p) => p._id === currentId) : null
  );

  const dispatch = useDispatch();

  const handleSubmit = (e) => {
    e.preventDefault();
    if (currentId) {
      dispatch(updatePost({ id: currentId, post: postData }));
      console.log("DISPATCHED UPDATE", currentId, postData);
    } else {
      dispatch(createPost(postData));
    }
    clear();
  };

  useEffect(() => {
    if (post) setPostData(post);
    // console.log(post);
  }, [post]);

  // console.log("Current State of postData:", postData);

  const clear = () => {
    setCurrentId(null);
    setPostData({
      creator: "",
      title: "",
      message: "",
      tags: "",
      selectedFile: "",
    });
  };

  const converToBase64 = (file) => {
    return new Promise((resolve, reject) => {
      const fileReader = new FileReader();
      fileReader.readAsDataURL(file);

      fileReader.onload = () => {
        resolve(fileReader.result);
      };
      fileReader.onerror = (error) => {
        reject(error);
      };
    });
  };

  const handleFileChange = async (e) => {
    const file = e.target.files[0];
    if (!file) return;

    try {
      const base64 = await converToBase64(file);
      setPostData({ ...postData, selectedFile: base64 });
    } catch (error) {
      console.error("error converting file to base64", error);
    }
  };

  return (
    <div>
      <Paper
        sx={{
          p: 2,
          maxWidth: 600,
          mx: "auto",
        }}
      >
        <form autoComplete="off" noValidate onSubmit={handleSubmit}>
          <Typography variant="h6">creating memory</Typography>
          <TextField
            variant="outlined"
            name="creator"
            label="creator"
            fullWidth
            value={postData.creator}
            onChange={(e) =>
              setPostData({ ...postData, creator: e.target.value })
            }
          ></TextField>
          <TextField
            variant="outlined"
            name="title"
            label="title"
            fullWidth
            value={postData.title}
            onChange={(e) =>
              setPostData({ ...postData, title: e.target.value })
            }
          ></TextField>

          <TextField
            variant="outlined"
            name="message"
            label="message"
            fullWidth
            value={postData.message}
            onChange={(e) =>
              setPostData({ ...postData, message: e.target.value })
            }
          ></TextField>

          <TextField
            variant="outlined"
            name="tags"
            label="tags"
            fullWidth
            value={postData.tags}
            onChange={(e) =>
              setPostData({ ...postData, tags: e.target.value.split(",") })
            }
          ></TextField>

          <input
            type="file"
            onChange={handleFileChange}
            // Optional: add some simple inline styles to match your MUI layout
            style={{
              padding: "10px",
              border: "1px solid #ccc",
              borderRadius: "4px",
              width: "100%",
              boxSizing: "border-box",
            }}
          />

          <Button
            fullWidth
            type="submit"
            variant="contained"
            color="primary"
            size="large"
          >
            submit
          </Button>

          <Button
            fullWidth
            onClick={clear}
            variant="contained"
            color="secondary"
            size="small"
          >
            clear
          </Button>
        </form>
      </Paper>
    </div>
  );
};

export default Form;
