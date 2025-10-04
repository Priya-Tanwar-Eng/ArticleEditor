import React, { useState } from 'react';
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
  FormControl
} from '@mui/material';
import AddPhotoAlternateIcon from '@mui/icons-material/AddPhotoAlternate';
import FormatBoldIcon from '@mui/icons-material/FormatBold';
import FormatItalicIcon from '@mui/icons-material/FormatItalic';
import FormatListBulletedIcon from '@mui/icons-material/FormatListBulleted';
import InsertLinkIcon from '@mui/icons-material/InsertLink';
import WatchLaterIcon from '@mui/icons-material/WatchLater';

export default function ResponsivePostEditor() {
  const [file, setFile] = useState(null);
  const [heading, setHeading] = useState('');

  const handleFileChange = (event) => {
    setFile(URL.createObjectURL(event.target.files[0]));
  };

  const handleHeadingChange = (event) => {
    setHeading(event.target.value);
  };

  return (
    <Card
      sx={{
        maxWidth: { xs: '100%', sm: 600 },
        mx: 'auto',
        mt: { xs: 2, sm: 3 },
        p: { xs: 1.5, sm: 2 },
        boxShadow: 3,
        borderRadius: 2,
      }}
    >
      {/* File Upload Section */}
      <Box
        sx={{
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          minHeight: { xs: 180, sm: 300 },
          bgcolor: '#f6f6ff',
          mb: 2,
          borderRadius: 2,
          border: '2px dashed #bbb',
          transition: 'border-color 0.3s',
          '&:hover': {
            borderColor: '#6c63ff',
          },
          position: 'relative',
        }}
      >
        {file ? (
          <CardMedia
            component="img"
            src={file}
            alt="Cover Uploaded"
            sx={{
              width: '100%',
              height: '100%',
              objectFit: 'cover',
              borderRadius: 2,
            }}
          />
        ) : (
          <Box sx={{ textAlign: 'center', color: '#888' }}>
            <IconButton color="primary" component="label">
              <AddPhotoAlternateIcon fontSize="large" />
              <input
                type="file"
                accept="image/*"
                hidden
                onChange={handleFileChange}
              />
            </IconButton>
            <Typography
              variant="body2"
              color="text.secondary"
              sx={{ mt: 1 }}
            >
              Click to upload cover image
            </Typography>
          </Box>
        )}
      </Box>

      {/* Title */}
      <Typography
        variant="h6"
        color="text.secondary"
        sx={{ mb: 1, fontSize: { xs: '1rem', sm: '1.25rem' } }}
      >
        Your Compelling Title Goes Here...
      </Typography>

      {/* Tag Input */}
      <TextField
        placeholder="Add your title..."
        variant="outlined"
        size="small"
        fullWidth
        sx={{ mb: 2 }}
      />

      {/* Toolbar */}
      <Toolbar
        sx={{
          gap: 1,
          borderBottom: '1px solid #eee',
          mb: 1,
          flexWrap: 'wrap',
        }}
      >
        <IconButton size="small">
          <FormatBoldIcon fontSize="small" />
        </IconButton>
        <IconButton size="small">
          <FormatItalicIcon fontSize="small" />
        </IconButton>
        <IconButton size="small">
          <FormatListBulletedIcon fontSize="small" />
        </IconButton>
        <IconButton size="small">
          <InsertLinkIcon fontSize="small" />
        </IconButton>

        {/* Heading Selector */}
        <FormControl size="small" sx={{ minWidth: 100 }}>
          <Select
            value={heading}
            onChange={handleHeadingChange}
            displayEmpty
            renderValue={(selected) => selected || 'Heading'}
            sx={{
              borderRadius: '8px',
              py: 0.3,
              px: 1,
              fontSize: '0.85rem',
              height: '32px',
            }}
          >
            <MenuItem value="h1">Heading 1</MenuItem>
            <MenuItem value="h2">Heading 2</MenuItem>
            <MenuItem value="h3">Heading 3</MenuItem>
          </Select>
        </FormControl>
      </Toolbar>

      {/* Content Input */}
      <TextField
        placeholder="Start writing your masterpiece..."
        variant="outlined"
        multiline
        rows={6}
        fullWidth
        sx={{
          fontSize: { xs: '0.9rem', sm: '1rem' },
        }}
      />

      {/* Footer Info */}
      <Box
        sx={{
          display: 'flex',
          flexWrap: 'wrap',
          gap: 2,
          mt: 2,
          color: '#555',
          fontSize: { xs: '0.75rem', sm: '0.85rem' },
          alignItems: 'center',
        }}
      >
        <Typography variant="body2">
          <strong>0</strong> words
        </Typography>
        <Typography variant="body2">
          <strong>0</strong> characters
        </Typography>
        <Typography
          variant="body2"
          sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}
        >
          <WatchLaterIcon fontSize="small" /> 1 min read
        </Typography>
      </Box>
    </Card>
  );
}
