import React from 'react'
import Grid from "@mui/material/Grid";
import Paper from "@mui/material/Paper";
import Navbar from './components/Navbar';
import PostEditor from './components/PostEditor';
import PostCard from './components/PostCard';

export default function App() {
   const dummyPost = {
    title: "My First Blog Post with React + MUI 🚀",
    content:
      "This is an example blog post. It shows how your content will look after publishing.\nYou can add multiple lines and formatting as well.",
    tags: ["react", "mui", "blog"],
    image: "https://source.unsplash.com/random/600x300/?coding",
  };
  return (
    <div>
      <Navbar />
      {/* <PostEditor /> */}
      <PostCard {...dummyPost}/>
       </div>
  );
}
