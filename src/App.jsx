import { useEffect, useState } from "react";
import target from "./assets/target.png";
import { useDispatch } from "react-redux";
import { getPosts } from "./Features/Posts/PostSlice";
import "./App.css";
// import {Container, AppB} from @materi
import { AppBar, Box, Container, Grid, Grow, Typography } from "@mui/material";
import Posts from "./components/Posts/Posts";
import Form from "./components/Form/Form";

function App() {
  const dispatch = useDispatch();
  const [currentId, setCurrentId] = useState(null);
  console.log(currentId);

  useEffect(() => {
    dispatch(getPosts());
  }, [currentId, dispatch]);

  return (
    <div>
      <Container maxWidth="lg" border="1px solid black">
        <AppBar
          sx={{
            borderRadius: 2,
            mt: 2,
            mb: 2,
            p: 2,
            flexDirection: { xs: "row", sm: "row" },
            alignItems: "center",
            justifyContent: "center",
            gap: 2,
          }}
          position="static"
          color="inherit"
        >
          <Typography
            sx={{
              color: "rgba(0,183,255,1)",
              fontWeight: 600,
              fontSize: {
                xs: "2rem",
                sm: "2.5rem",
                md: "3rem",
              },
            }}
            variant="h2"
            align="center"
          >
            memories
          </Typography>
          <Box
            component="img"
            src={target}
            alt="memories"
            sx={{
              height: {
                xs: 40,
                sm: 50,
                md: 60,
              },
            }}
          />
        </AppBar>
        <Grow in>
          <Grid
            container
            spacing={4}
            sx={{
              flexDirection: {
                xs: "column-reverse",
                md: "row",
              },
            }}
          >
            {/* POSTS */}
            <Grid item xs={12} md={8}>
              <Posts setCurrentId={setCurrentId} currentId={currentId} />
            </Grid>

            {/* FORM */}
            <Grid item xs={12} md={4}>
              <Form currentId={currentId} setCurrentId={setCurrentId} />
            </Grid>
          </Grid>
        </Grow>
      </Container>
    </div>
  );
}

export default App;
