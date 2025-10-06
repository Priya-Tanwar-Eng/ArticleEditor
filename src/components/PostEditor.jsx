import React, { useState, useEffect, useRef } from "react";
import {
  Card,
  CardMedia,
  IconButton,
  Typography,
  TextField,
  Toolbar,
  Box,
  Select,
  MenuItem,
  FormControl,
  Chip,
  Autocomplete,
  Tooltip,
  useTheme
} from "@mui/material";
import AddPhotoAlternateIcon from "@mui/icons-material/AddPhotoAlternate";
import CloseIcon from "@mui/icons-material/Close";
import AddIcon from "@mui/icons-material/Add";
import FormatBoldIcon from "@mui/icons-material/FormatBold";
import FormatItalicIcon from "@mui/icons-material/FormatItalic";
import FormatListBulletedIcon from "@mui/icons-material/FormatListBulleted";
import InsertLinkIcon from "@mui/icons-material/InsertLink";

export default function PostEditor({
  currentPost,
  onPostChange,
  fullScreen,
}) {
  const [files, setFiles] = useState(!currentPost.image ? [] : [currentPost.image]);
  console.log("files", files);
  const [tags, setTags] = useState(currentPost.tags || []);
  const [title, setTitle] = useState(currentPost.title || "");
  const [content, setContent] = useState(currentPost.content || "");
  const [heading, setHeading] = useState(currentPost.heading || "");
  const autocompleteRef = useRef();
  const theme = useTheme();

  useEffect(() => {
    onPostChange({ title, content, tags, image: files[0]?.url || null });
  }, [title, content, tags, files]);

  const handleFileChange = (e) => {
    const selectedFiles = Array.from(e.target.files);
    const newFiles = selectedFiles
      .slice(0, 3 - files.length)
      .map((file) => ({
        url: URL.createObjectURL(file),
        name: file.name,
      }));
    setFiles([...files, ...newFiles].slice(0, 3));
  };

  const handleRemoveImage = (index) =>
    setFiles(files.filter((_, i) => i !== index));

  const handleHeadingChange = (event) => {
    setHeading(event.target.value);
  };

  const wordCount = content.trim() ? content.trim().split(/\s+/).length : 0;
  const charCount = content.length;
  const readTime = Math.max(1, Math.ceil(wordCount / 200));

   const bgColor = theme.palette.background.paper;
  const inputBgColor = theme.palette.mode === 'dark' ? '#2c2c3a' : '#f6f6ff';
  const textColor = theme.palette.text.primary;
  const borderColor = theme.palette.mode === 'dark' ? '#444' : '#bbb';
  const tagBgColor = theme.palette.primary.main;
  const tagTextColor = theme.palette.getContrastText(theme.palette.primary.main);

  const tagOptions = ["#React", "#JavaScript", "#WebDev", "#Frontend", "#Programming"];

  return (
    <Card
      sx={{
        width: "100%",
        minHeight: fullScreen ? "calc(100vh - 80px)" : "auto",
        p: 3,
        borderRadius: fullScreen ? 0 : 3,
        boxShadow: fullScreen ? "none" : 4,
        bgcolor: bgColor,
        color: textColor,
        transition: "all 0.3s ease-in-out",
        overflowY: "auto",
      }}
    >
      {/* Image Upload */}
      <Box
        sx={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          minHeight: 280,
          bgcolor: inputBgColor,
          mb: 3,
          borderRadius: 3,
          border: `2px dashed ${borderColor}`,
          "&:hover": { borderColor: "#6c63ff" },
          position: "relative",
          transition: "0.3s",
        }}
      >
        {files.length > 0 ? (
          <Box
            sx={{
              display: "flex",
              gap: 1,
              flexWrap: "wrap",
              width: "100%",
              p: 1,
            }}
          >
            {files.map((file, index) => (
              <Box
                key={index}
                sx={{
                  position: "relative",
                  flex: "1 1 calc(50% - 8px)",
                  minHeight: 200,
                  overflow: "hidden",
                  borderRadius: 2,
                  "&:hover img": { transform: "scale(1.05)" },
                }}
              >
                <IconButton
                  size="small"
                  onClick={() => handleRemoveImage(index)}
                  sx={{
                    position: "absolute",
                    top: 6,
                    right: 6,
                    bgcolor: "rgba(255,255,255,0.9)",
                    "&:hover": { bgcolor: "rgba(255,255,255,1)" },
                    zIndex: 1,
                  }}
                >
                  <CloseIcon fontSize="small" />
                </IconButton>
                <CardMedia
                  component="img"
                  src={file?.url}
                  alt={`Upload ${index + 1}`}
                  sx={{
                    width: "100%",
                    height: "100%",
                    objectFit: "cover",
                    borderRadius: 2,
                    transition: "0.3s",
                  }}
                />
              </Box>
            ))}
            {files.length < 3 && (
              <Box
                sx={{
                  flex: "1 1 calc(50% - 8px)",
                  minHeight: 140,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  border: `2px dashed ${borderColor}`,
                  borderRadius: 2,
                  bgcolor: inputBgColor,
                }}
              >
                <IconButton color="primary" component="label">
                  <AddPhotoAlternateIcon fontSize="large" />
                  <input
                    type="file"
                    accept="image/*"
                    multiple
                    hidden
                    onChange={handleFileChange}
                  />
                </IconButton>
              </Box>
            )}
          </Box>
        ) : (
          <Box sx={{ textAlign: "center", color: "#888" }}>
            <IconButton color="primary" component="label">
              <AddPhotoAlternateIcon fontSize="large" />
              <input
                type="file"
                accept="image/*"
                multiple
                hidden
                onChange={handleFileChange}
              />
            </IconButton>
            <Typography variant="body2" sx={{ mt: 1 }}>
              Click to upload cover images (max 3)
            </Typography>
          </Box>
        )}
      </Box>

      {/* Title */}
      <TextField
        placeholder="Add your title..."
        variant="outlined"
        fullWidth
        sx={{
          mb: 2,
          input: { color: textColor, fontSize: "1.2rem", fontWeight: 500 },
          bgcolor: inputBgColor,
          borderRadius: 2,
        }}
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />

      {/* Tags */}
      <Box sx={{ mb: 2, display: "flex", gap: 1, alignItems: "center" }}>
        <Autocomplete
          multiple
          freeSolo
          options={tagOptions}
          filterOptions={(options, params) => {
            const input = params.inputValue;
            return input.length >= 3
              ? options.filter((option) =>
                  option.toLowerCase().includes(input.toLowerCase())
                )
              : [];
          }}
          value={tags}
          onChange={(event, newValue) => {
            const formatted = newValue.map((tag) =>
              tag.startsWith("#") ? tag : `#${tag}`
            );
            setTags(formatted);
          }}
          renderTags={(value, getTagProps) =>
            value.map((option, index) => (
              <Chip
                key={index}
                label={option}
                {...getTagProps({ index })}
                sx={{ bgcolor: tagBgColor, color: tagTextColor }}
              />
            ))
          }
          renderInput={(params) => (
            <TextField
              {...params}
              placeholder="Add tags..."
              size="small"
              sx={{
                input: { color: textColor },
                bgcolor: inputBgColor,
                borderRadius: 2,
              }}
            />
          )}
          sx={{ flex: 1 }}
          ref={autocompleteRef}
        />

        {/* Add Button */}
        <Tooltip title="Add tag">
          <IconButton
            color="primary"
            onClick={() => {
              const inputValue =
                autocompleteRef.current?.querySelector("input")?.value?.trim();
              if (inputValue) {
                const formatted = inputValue.startsWith("#")
                  ? inputValue
                  : `#${inputValue}`;
                if (!tags.includes(formatted)) setTags([...tags, formatted]);
                if (autocompleteRef.current) {
                  autocompleteRef.current.querySelector("input").value = "";
                }
              }
            }}
            sx={{
              background: "linear-gradient(135deg, #6366F1, #9333EA)",
              color: "#fff",
              width: 36,
              height: 36,
              borderRadius: "50%",
              display: "flex",
              justifyContent: "center",
              alignItems: "center",
              transition: "0.3s",
              "&:hover": { transform: "scale(1.1)" },
            }}
          >
            <AddIcon />
          </IconButton>
        </Tooltip>
      </Box>

      {/* Toolbar */}
      <Toolbar
        sx={{
          gap: 1,
          borderBottom: `1px solid ${borderColor}`,
          mb: 2,
          flexWrap: "wrap",
          px: 0,
          minHeight: "44px !important",
        }}
      >
        <Tooltip title="Bold">
          <IconButton size="small">
            <FormatBoldIcon fontSize="small" />
          </IconButton>
        </Tooltip>
        <Tooltip title="Italic">
          <IconButton size="small">
            <FormatItalicIcon fontSize="small" />
          </IconButton>
        </Tooltip>
        <Tooltip title="Bullet list">
          <IconButton size="small">
            <FormatListBulletedIcon fontSize="small" />
          </IconButton>
        </Tooltip>
        <Tooltip title="Insert link">
          <IconButton size="small">
            <InsertLinkIcon fontSize="small" />
          </IconButton>
        </Tooltip>

        {/* Heading Selector */}
        <FormControl size="small" sx={{ minWidth: 110, ml: "auto" }}>
          <Select
            value={heading}
            onChange={handleHeadingChange}
            displayEmpty
            renderValue={(selected) => selected || "Heading"}
            sx={{
              borderRadius: "8px",
              py: 0.3,
              px: 1,
              fontSize: "0.85rem",
              height: "32px",
            }}
          >
            <MenuItem value="">None</MenuItem>
            <MenuItem value="h1">Heading 1</MenuItem>
            <MenuItem value="h2">Heading 2</MenuItem>
            <MenuItem value="h3">Heading 3</MenuItem>
          </Select>
        </FormControl>
      </Toolbar>

      {/* Content */}
      <TextField
        placeholder="Start writing..."
        variant="outlined"
        multiline
        rows={fullScreen ? 20 : 6}
        fullWidth
        sx={{
          fontSize: "1rem",
          input: { color: textColor },
          bgcolor: inputBgColor,
          borderRadius: 2,
        }}
        value={content}
        onChange={(e) => setContent(e.target.value)}
      />

      {/* Footer */}
      <Box
        sx={{
          display: "flex",
          flexWrap: "wrap",
          gap: 3,
          mt: 3,
          color: textColor,
          fontSize: "0.85rem",
          opacity: 0.8,
        }}
      >
        <Typography>{wordCount} words</Typography>
        <Typography>{charCount} characters</Typography>
        <Typography>{readTime} min read</Typography>
      </Box>
    </Card>
  );
}