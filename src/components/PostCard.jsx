import React from "react";
import {
  Card,
  CardMedia,
  CardContent,
  Typography,
  Box,
  Chip,
  IconButton,
  Divider,
  Tooltip,
  Avatar,
  useTheme,
} from "@mui/material";
import ThumbUpAltOutlinedIcon from "@mui/icons-material/ThumbUpAltOutlined";
import ChatBubbleOutlineIcon from "@mui/icons-material/ChatBubbleOutline";
import ShareOutlinedIcon from "@mui/icons-material/ShareOutlined";

export default function PostCard({
  title,
  content,
  tags = [],
  image,
  author = { name: "Priya", avatar: "https://tse1.mm.bing.net/th/id/OIP.PvMsRDcUjsR655n2gqEKlgHaHa?cb=12&pid=Api" },
  date = new Date().toLocaleDateString(),
}) {
  const theme = useTheme();

  const likes = 0;
  const comments = 0;
  const shares = 0;

  // Theme-based colors
  const cardBg = theme.palette.background.paper;
  const textPrimary = theme.palette.text.primary;
  const textSecondary = theme.palette.text.secondary;
  const chipBg = theme.palette.mode === "dark" ? "#424242" : "#f0f0f0";
  const chipColor = theme.palette.primary.main;
  const iconHoverBg = theme.palette.primary.light;
  const iconHoverColor = theme.palette.getContrastText(theme.palette.primary.light);

  return (
    <Card
      sx={{
        maxWidth: { xs: "100%", sm: 650 },
        mx: "auto",
        mt: 3,
        boxShadow: 4,
        borderRadius: 3,
        overflow: "hidden",
        bgcolor: cardBg,
        color: textPrimary,
        transition: "all 0.3s ease",
        "&:hover": {
          boxShadow: 8,
          transform: "translateY(-4px)",
        },
      }}
    >
      {/* Cover Image */}
      {image && (
        <CardMedia
          component="img"
          src={image}
          alt="Post Cover"
          sx={{
            height: 260,
            objectFit: "cover",
            transition: "transform 0.3s ease",
            "&:hover": { transform: "scale(1.02)" },
          }}
        />
      )}

      <CardContent sx={{ p: 3 }}>
        {/* Author Info */}
        <Box sx={{ display: "flex", alignItems: "center", mb: 2, gap: 1 }}>
          <Avatar src={author.avatar} alt={author.name} />
          <Box>
            <Typography variant="subtitle2" sx={{ fontWeight: 600 }}>
              {author.name}
            </Typography>
            <Typography variant="caption" color={textSecondary}>
              {date}
            </Typography>
          </Box>
        </Box>

        {/* Title */}
        <Typography
          variant="h5"
          fontWeight="bold"
          gutterBottom
          sx={{ color: textPrimary }}
        >
          {title || "Untitled Post"}
        </Typography>

        {/* Tags */}
        {tags.length > 0 && (
          <Box sx={{ display: "flex", gap: 1, flexWrap: "wrap", mb: 2 }}>
            {tags.map((tag, index) => (
              <Chip
                key={index}
                label={tag}
                size="small"
                sx={{
                  bgcolor: chipBg,
                  color: chipColor,
                  fontWeight: 500,
                }}
              />
            ))}
          </Box>
        )}

        {/* Content */}
        <Typography
          variant="body1"
          sx={{
            mb: 2,
            whiteSpace: "pre-line",
            color: textSecondary,
            lineHeight: 1.6,
          }}
        >
          {content || "No content yet..."}
        </Typography>

        <Divider sx={{ my: 2 }} />

        {/* Actions */}
        <Box
          sx={{
            display: "flex",
            justifyContent: "space-around",
            pt: 1,
            flexWrap: "wrap",
            gap: 2,
          }}
        >
          <Tooltip title="Like">
            <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
              <IconButton
                size="small"
                color="primary"
                sx={{
                  transition: "0.3s",
                  "&:hover": { bgcolor: iconHoverBg, color: iconHoverColor },
                }}
              >
                <ThumbUpAltOutlinedIcon fontSize="small" />
              </IconButton>
              <Typography variant="body2">{likes} Likes</Typography>
            </Box>
          </Tooltip>

          <Tooltip title="Comment">
            <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
              <IconButton
                size="small"
                color="primary"
                sx={{
                  transition: "0.3s",
                  "&:hover": { bgcolor: iconHoverBg, color: iconHoverColor },
                }}
              >
                <ChatBubbleOutlineIcon fontSize="small" />
              </IconButton>
              <Typography variant="body2">{comments} Comments</Typography>
            </Box>
          </Tooltip>

          <Tooltip title="Share">
            <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
              <IconButton
                size="small"
                color="primary"
                sx={{
                  transition: "0.3s",
                  "&:hover": { bgcolor: iconHoverBg, color: iconHoverColor },
                }}
              >
                <ShareOutlinedIcon fontSize="small" />
              </IconButton>
              <Typography variant="body2">{shares} Shares</Typography>
            </Box>
          </Tooltip>
        </Box>
      </CardContent>
    </Card>
  );
}
