import React from "react";
import { Card, CardMedia, CardContent, Typography, Box, Chip } from "@mui/material";
import WatchLaterIcon from "@mui/icons-material/WatchLater";

export default function PostCard({ title, content, tags, image }) {
  const wordCount = content.split(" ").filter(Boolean).length;
  const charCount = content.length;
  const readTime = Math.max(1, Math.round(wordCount / 200)); // 200 words per min

  return (
    <Card
      sx={{
        maxWidth: { xs: "100%", sm: 600 },
        mx: "auto",
        mt: 3,
        boxShadow: 3,
        borderRadius: 2,
      }}
    >
      {/* Image */}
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

        {/* Footer Info */}
        <Box
          sx={{
            display: "flex",
            gap: 2,
            flexWrap: "wrap",
            alignItems: "center",
            color: "#555",
          }}
        >
          <Typography variant="body2">
            <strong>{wordCount}</strong> words
          </Typography>
          <Typography variant="body2">
            <strong>{charCount}</strong> characters
          </Typography>
          <Typography variant="body2" sx={{ display: "flex", alignItems: "center", gap: 0.5 }}>
            <WatchLaterIcon fontSize="small" /> {readTime} min read
          </Typography>
        </Box>
      </CardContent>
    </Card>
  );
}
