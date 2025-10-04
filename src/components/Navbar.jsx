import React from "react";
import { Box, Button, IconButton, Typography, useMediaQuery } from "@mui/material";
import DarkModeOutlinedIcon from "@mui/icons-material/DarkModeOutlined";
import CloseFullscreenIcon from "@mui/icons-material/CloseFullscreen";
import VisibilityIcon from "@mui/icons-material/Visibility";
import PublishIcon from "@mui/icons-material/Publish";
import SaveIcon from '@mui/icons-material/Save';

const Navbar = () => {
  // Breakpoint for small screens
  const isSmallScreen = useMediaQuery("(max-width:600px)");

  return (
    <Box
      sx={{
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        p: { xs: "6px 12px", sm: "8px 20px" },
        borderBottom: "1px solid #eee",
        backgroundColor: "#fff",
        position: "sticky",
        top: 0,
        zIndex: 1000,
        flexWrap: "wrap", // ensures items wrap on very small screens
      }}
    >
      {/* Left Section */}
      <Box
        sx={{
          display: "flex",
          alignItems: "center",
          gap: { xs: 1, sm: 2 },
          flexWrap: "wrap",
        }}
      >
        {/* Logo */}
        <Box
          sx={{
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
          }}
        >
          T
        </Box>

        {/* Brand */}
        <Typography variant="h6" sx={{ fontWeight: 600, m: 0, fontSize: { xs: 14, sm: 18 } }}>
          WriteFlow
        </Typography>

        {/* Toggle Buttons */}
        <Box sx={{ display: "flex", gap: 0 }}>
          <Button
            variant="contained"
            size="small"
            sx={{
              background: "linear-gradient(135deg,#2563eb,#9333EA)",
              color: "#fff",
              textTransform: "none",
              borderRadius: "8px 0 0 8px",
              boxShadow: "none",
              fontSize: { xs: 12, sm: 14 },
              "&:hover": {
                background: "linear-gradient(135deg,#1e40af,#7e22ce)",
              },
            }}
          >
            Editor
          </Button>
          <Button
            variant="outlined"
            size="small"
            sx={{
              textTransform: "none",
              borderRadius: "0 8px 8px 0",
              borderColor: "#ddd",
              color: "#555",
              fontSize: { xs: 12, sm: 14 },
              "&:hover": { backgroundColor: "#f9f9f9" },
            }}
          >
            Preview
          </Button>
        </Box>

        {/* Word Count & Reading Time */}
        {!isSmallScreen && (
          <>
            <Typography sx={{ color: "#555", fontSize: 14 }}>0 words</Typography>
            <Typography sx={{ color: "#555", fontSize: 14 }}>• 1 min read</Typography>
            <Typography sx={{ color: "#3b82f6", fontSize: 14 }}><SaveIcon/> Saving...</Typography>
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
            color: "#555",
            "&:hover": { backgroundColor: "#f9f9f9" },
          }}
        >
          <DarkModeOutlinedIcon fontSize="small" />
        </IconButton>

        <IconButton
          sx={{
            border: "1px solid #ddd",
            borderRadius: 1,
            width: { xs: 32, sm: 36 },
            height: { xs: 32, sm: 36 },
            color: "#555",
            "&:hover": { backgroundColor: "#f9f9f9" },
          }}
        >
          <CloseFullscreenIcon fontSize="small" />
        </IconButton>

        <Button
          variant="outlined"
          size="small"
          startIcon={<VisibilityIcon />}
          sx={{
            textTransform: "none",
            borderRadius: 1,
            borderColor: "#ddd",
            color: "#555",
            fontSize: { xs: 12, sm: 14 },
            "&:hover": { backgroundColor: "#f9f9f9" },
          }}
        >
          {!isSmallScreen && "Preview"}
        </Button>

        <Button
          variant="contained"
          size="small"
          startIcon={<PublishIcon />}
          sx={{
            background: "linear-gradient(135deg,#2563eb,#9333EA)",
            color: "#fff",
            textTransform: "none",
            borderRadius: 1,
            fontSize: { xs: 12, sm: 14 },
            "&:hover": {
              background: "linear-gradient(135deg,#1e40af,#7e22ce)",
            },
          }}
        >
          {!isSmallScreen && "Publish"}
        </Button>
      </Box>
    </Box>
  );
};

export default Navbar;
