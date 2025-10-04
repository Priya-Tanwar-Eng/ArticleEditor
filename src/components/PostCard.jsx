import React from "react";
import { Card, CardMedia, CardContent, Typography, Box, Chip, IconButton } from "@mui/material";
import ThumbUpAltOutlinedIcon from "@mui/icons-material/ThumbUpAltOutlined";
import ChatBubbleOutlineIcon from "@mui/icons-material/ChatBubbleOutline";
import ShareOutlinedIcon from "@mui/icons-material/ShareOutlined";

export default function PostCard({ title, content, tags, image }) {
  // Dummy engagement counts
  const likes = 120;
  const comments = 15;
  const shares = 8;

  return (
    <Card
      sx={{
        maxWidth: { xs: "100%", sm: 600 },
        mx: "auto",
        mt: 3,
        boxShadow: 3,
        borderRadius: 2,
        p:3,
      }}
    >
      {/* Cover Image */}
      {image && (
        <CardMedia
          component="img"
          src={image}
          alt="Post Cover"
          sx={{ height: 250, objectFit: "cover" }}
        />
      )}

      {/* Content */}
      <CardContent>
        {/* Title */}
        <Typography variant="h5" fontWeight="bold" gutterBottom>
          {title}
        </Typography>

        {/* Tags */}
        <Box sx={{ display: "flex", gap: 1, flexWrap: "wrap", mb: 1 }}>
          {tags.map((tag, index) => (
            <Chip key={index} label={`#${tag}`} size="small" color="primary" />
          ))}
        </Box>

        {/* Post Body */}
        <Typography
          variant="body1"
          color="text.secondary"
          sx={{ mb: 2, whiteSpace: "pre-line" }}
        >
          {content}
        </Typography>

        {/* Social Footer */}
        <Box
          sx={{
            display: "flex",
            justifyContent: "space-between",
            borderTop: "1px solid #eee",
            pt: 1,
            mt: 2,
            flexWrap: "wrap",
          }}
        >
          <Box sx={{ display: "flex", alignItems: "center", gap: 2 }}>
            <IconButton size="small" color="primary">
              <ThumbUpAltOutlinedIcon fontSize="small" />
            </IconButton>
            <Typography variant="body2">{likes} Likes</Typography>
          </Box>

          <Box sx={{ display: "flex", alignItems: "center", gap: 2 }}>
            <IconButton size="small" color="primary">
              <ChatBubbleOutlineIcon fontSize="small" />
            </IconButton>
            <Typography variant="body2">{comments} Comments</Typography>
          </Box>

          <Box sx={{ display: "flex", alignItems: "center", gap: 2 }}>
            <IconButton size="small" color="primary">
              <ShareOutlinedIcon fontSize="small" />
            </IconButton>
            <Typography variant="body2">{shares} Shares</Typography>
          </Box>
        </Box>
      </CardContent>
    </Card>
  );
}
