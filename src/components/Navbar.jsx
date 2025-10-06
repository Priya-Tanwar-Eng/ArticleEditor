import React, { useState } from "react";
import { Box, Button, IconButton, Typography, useMediaQuery, Menu, MenuItem } from "@mui/material";
import DarkModeOutlinedIcon from "@mui/icons-material/DarkModeOutlined";
import LightModeOutlinedIcon from "@mui/icons-material/LightModeOutlined";
import CloseFullscreenIcon from "@mui/icons-material/CloseFullscreen";
import VisibilityIcon from "@mui/icons-material/Visibility";
import PublishIcon from "@mui/icons-material/Publish";
import SaveIcon from '@mui/icons-material/Save';
import MenuIcon from "@mui/icons-material/Menu";

const Navbar = ({
  view,
  onViewChange,
  wordCount,
  readTime,
  isSaving,
  darkMode,
  setDarkMode,
  fullScreen,
  setFullScreen
}) => {
  const isSmallScreen = useMediaQuery("(max-width:600px)");
  const [anchorEl, setAnchorEl] = useState(null);

  const handleMenuOpen = (event) => {
    setAnchorEl(event.currentTarget);
  };
  const handleMenuClose = () => {
    setAnchorEl(null);
  };

  return (
    <Box
      sx={{
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        p: { xs: "6px 12px", sm: "8px 20px" },
        borderBottom: "1px solid #eee",
        backgroundColor: 'background.paper',
        color: 'text.primary',
        position: "sticky",
        top: 0,
        zIndex: 1000,
        flexWrap: "wrap",
      }}
    >
      {/* Left Section */}
      <Box sx={{ display: "flex", alignItems: "center", gap: { xs: 1, sm: 2 }, flexWrap: "wrap" }}>
        <Box sx={{
          background: "linear-gradient(135deg, #6366F1, #9333EA)",
          color: "#fff",
          width: { xs: 28, sm: 32 },
          height: { xs: 28, sm: 32 },
          borderRadius: 1,
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          fontWeight: "bold",
          fontSize: { xs: 14, sm: 16 },
        }}>P</Box>

        <Typography variant="h6" sx={{ fontWeight: 600, m: 0, fontSize: { xs: 14, sm: 18 } }}>
          Priya's Editor
        </Typography>

        {!isSmallScreen && (
          <Box sx={{ display: "flex", gap: 0 }}>
            <Button
              variant={view === 'editor' ? 'contained' : 'outlined'}
              size="small"
              onClick={() => onViewChange('editor')}
              sx={{
                background: view === 'editor' ? "linear-gradient(135deg,#2563eb,#9333EA)" : "transparent",
                color: view === 'editor' ? "#fff" : "text.primary",
                textTransform: "none",
                borderRadius: "8px 0 0 8px",
                fontSize: { xs: 12, sm: 14 },
              }}
            >Editor</Button>
            <Button
              variant={view === 'preview' ? 'contained' : 'outlined'}
              size="small"
              onClick={() => onViewChange('preview')}
              sx={{
                background: view === 'preview' ? "linear-gradient(135deg,#2563eb,#9333EA)" : "transparent",
                color: view === 'preview' ? "#fff" : "text.primary",
                textTransform: "none",
                borderRadius: "0 8px 8px 0",
                fontSize: { xs: 12, sm: 14 },
              }}
            >Preview</Button>
          </Box>
        )}

        {!isSmallScreen && view === 'editor' && (
          <>
            <Typography sx={{ color: 'text.secondary', fontSize: 14 }}>{wordCount} words</Typography>
            <Typography sx={{ color: 'text.secondary', fontSize: 14 }}>• {readTime} min read</Typography>
            {isSaving && (
              <Typography sx={{ color: "#3b82f6", fontSize: 14, display: 'flex', alignItems: 'center', gap: 0.5 }}>
                <SaveIcon fontSize="small" /> Saving...
              </Typography>
            )}
          </>
        )}
      </Box>

      {/* Right Section */}
      <Box sx={{ display: "flex", alignItems: "center", gap: { xs: 0.5, sm: 1.25 }, flexWrap: "wrap" }}>
        <IconButton
          sx={{
            border: "1px solid #ddd",
            borderRadius: 1,
            width: { xs: 32, sm: 36 },
            height: { xs: 32, sm: 36 },
            color: "text.primary",
            "&:hover": { backgroundColor: "#f9f9f9" },
          }}
          onClick={() => setDarkMode(!darkMode)}
        >
          {darkMode ? <LightModeOutlinedIcon fontSize="small" /> : <DarkModeOutlinedIcon fontSize="small" />}
        </IconButton>

        {!isSmallScreen && view === 'editor' && (
          <IconButton
            sx={{
              border: "1px solid #ddd",
              borderRadius: 1,
              width: { xs: 32, sm: 36 },
              height: { xs: 32, sm: 36 },
              color: "text.primary",
              "&:hover": { backgroundColor: "#f9f9f9" },
            }}
            onClick={() => setFullScreen(!fullScreen)}
          >
            <CloseFullscreenIcon fontSize="small" />
          </IconButton>
        )}
{isSmallScreen && (
  <>
    <IconButton onClick={handleMenuOpen} sx={{ color: "text.primary" }}>
      <MenuIcon />
    </IconButton>
    <Menu anchorEl={anchorEl} open={Boolean(anchorEl)} onClose={handleMenuClose}>
      <MenuItem
        onClick={() => { onViewChange('editor'); handleMenuClose(); }}
        sx={{
          backgroundColor: view === 'editor' ? 'rgba(99,102,241,0.2)' : 'transparent',
          color: view === 'editor' ? '#6366F1' : 'inherit',
        }}
      >
        Editor
      </MenuItem>
      <MenuItem
        onClick={() => { onViewChange('preview'); handleMenuClose(); }}
        sx={{
          backgroundColor: view === 'preview' ? 'rgba(99,102,241,0.2)' : 'transparent',
          color: view === 'preview' ? '#6366F1' : 'inherit',
        }}
      >
        Preview
      </MenuItem>
      <MenuItem
        onClick={() => { onViewChange('allPublished'); handleMenuClose(); }}
        sx={{
          backgroundColor: view === 'allPublished' ? 'rgba(99,102,241,0.2)' : 'transparent',
          color: view === 'allPublished' ? '#6366F1' : 'inherit',
        }}
      >
        All Posts
      </MenuItem>
      <MenuItem
        onClick={() => { onViewChange('published'); handleMenuClose(); }}
        sx={{
          backgroundColor: view === 'published' ? 'rgba(99,102,241,0.2)' : 'transparent',
          color: view === 'published' ? '#6366F1' : 'inherit',
        }}
      >
        Publish
      </MenuItem>
    </Menu>
  </>
)}


        {!isSmallScreen && (
          <>
            <Button
              variant="outlined"
              size="small"
              startIcon={<VisibilityIcon />}
              onClick={() => onViewChange('allPublished')}
              sx={{
                background: view === 'allPublished' ? "linear-gradient(135deg,#2563eb,#9333EA)" : "transparent",
                color: view === 'allPublished' ? "#fff" : "text.primary",
                textTransform: "none",
                borderRadius: 1,
                borderColor: "#ddd",
                fontSize: { xs: 12, sm: 14 },
              }}
            >
              All Posts
            </Button>
            <Button
              variant="contained"
              size="small"
              startIcon={<PublishIcon />}
              onClick={() => onViewChange('published')}
              sx={{
                background: "linear-gradient(135deg,#2563eb,#9333EA)",
                color: "#fff",
                textTransform: "none",
                borderRadius: 1,
                fontSize: { xs: 12, sm: 14 },
              }}
            >
              Publish
            </Button>
          </>
        )}
      </Box>
    </Box>
  );
};

export default Navbar;
