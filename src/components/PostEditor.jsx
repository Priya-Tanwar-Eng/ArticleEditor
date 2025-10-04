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
  FormControl,
  Autocomplete
} from '@mui/material';
import AddPhotoAlternateIcon from '@mui/icons-material/AddPhotoAlternate';
import CloseIcon from '@mui/icons-material/Close';
import AddIcon from '@mui/icons-material/Add';
import FormatBoldIcon from '@mui/icons-material/FormatBold';
import FormatItalicIcon from '@mui/icons-material/FormatItalic';
import FormatListBulletedIcon from '@mui/icons-material/FormatListBulleted';
import InsertLinkIcon from '@mui/icons-material/InsertLink';
import WatchLaterIcon from '@mui/icons-material/WatchLater';

export default function PostEditorWithTags() {
  const [files, setFiles] = useState([]);
  const [heading, setHeading] = useState('');
  const [tags, setTags] = useState([]);
  const [tagInput, setTagInput] = useState('');

  // Predefined tags for autocomplete suggestions (with # prefix)
  const availableTags = [
    '#React', '#JavaScript', '#WebDevelopment', '#Frontend', '#Backend',
    '#MUI', '#CSS', '#HTML', '#NodeJS', '#Express', '#MongoDB'
  ];

  const handleFileChange = (event) => {
    const selectedFiles = Array.from(event.target.files);
    const newFiles = selectedFiles.slice(0, 3 - files.length).map(file => ({
      url: URL.createObjectURL(file),
      name: file.name
    }));
    setFiles([...files, ...newFiles].slice(0, 3));
  };

  const handleRemoveImage = (index) => {
    const newFiles = files.filter((_, i) => i !== index);
    setFiles(newFiles);
  };

  const handleAddTag = () => {
    if (tagInput.trim()) {
      const formattedTag = tagInput.trim().startsWith('#') 
        ? tagInput.trim() 
        : `#${tagInput.trim()}`;
      if (!tags.includes(formattedTag)) {
        setTags([...tags, formattedTag]);
      }
      setTagInput('');
    }
  };

  const handleRemoveTag = (indexToRemove) => {
    setTags(tags.filter((_, index) => index !== indexToRemove));
  };

  const handleTagInputKeyPress = (event) => {
    if (event.key === 'Enter') {
      event.preventDefault();
      handleAddTag();
    }
  };

  const handleHeadingChange = (event) => {
    setHeading(event.target.value);
  };

  return (
    <Card
      sx={{
        maxWidth: { xs: '100%', sm: 700 },
        mx: 'auto',
        mt: { xs: 2, sm: 3 },
        p: { xs: 2, sm: 3 },
        boxShadow: 3,
        borderRadius: 2,
      }}
    >
      {/* File Upload */}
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
          '&:hover': { borderColor: '#6c63ff' },
          position: 'relative',
        }}
      >
        {files.length > 0 ? (
          <Box sx={{ display: 'flex', gap: 1, flexWrap: 'wrap', width: '100%', height: '100%', p: 1 }}>
            {files.map((file, index) => (
              <Box
                key={index}
                sx={{
                  position: 'relative',
                  flex: files.length === 1 ? '1 1 100%' : '1 1 calc(50% - 8px)',
                  minHeight: 140,
                  maxHeight: files.length === 1 ? '100%' : 200,
                  pt: 3,
                }}
              >
                <IconButton
                  size="small"
                  onClick={() => handleRemoveImage(index)}
                  sx={{
                    position: 'absolute',
                    top: 0,
                    right: 8,
                    bgcolor: 'rgba(255, 255, 255, 0.9)',
                    '&:hover': { bgcolor: 'rgba(255, 255, 255, 1)' },
                    padding: '4px',
                    zIndex: 1,
                  }}
                >
                  <CloseIcon fontSize="small" />
                </IconButton>
                <CardMedia
                  component="img"
                  src={file.url}
                  alt={`Upload ${index + 1}`}
                  sx={{
                    width: '100%',
                    height: '100%',
                    objectFit: 'cover',
                    borderRadius: 2,
                  }}
                />
              </Box>
            ))}
            {files.length < 3 && (
              <Box
                sx={{
                  flex: '1 1 calc(50% - 8px)',
                  minHeight: 140,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  border: '2px dashed #bbb',
                  borderRadius: 2,
                  bgcolor: '#fafafa',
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
          <Box sx={{ textAlign: 'center', color: '#888' }}>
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
            <Typography variant="body2" sx={{ mt: 1 }}>Click to upload cover images (max 3)</Typography>
          </Box>
        )}
      </Box>

      {/* Title */}
      <TextField
        placeholder="Add your title..."
        variant="outlined"
        size="small"
        fullWidth
        sx={{ mb: 2 }}
      />

      {/* Tags Input */}
      <Box sx={{ mb: 2 }}>
        <Box sx={{ display: 'flex', gap: 1, alignItems: 'flex-start' }}>
          <Box sx={{ flex: 1 }}>
            <Autocomplete
              multiple
              freeSolo
              options={availableTags}
              filterOptions={(options, state) => {
                if (state.inputValue.length < 3) return [];
                const searchValue = state.inputValue.toLowerCase().replace('#', '');
                return options.filter(opt => 
                  opt.toLowerCase().replace('#', '').includes(searchValue)
                );
              }}
              value={tags}
              onChange={(event, newValue) => {
                const formatted = newValue.map(tag => (tag.startsWith('#') ? tag : `#${tag}`));
                setTags(formatted);
              }}
              inputValue={tagInput}
              onInputChange={(event, newInputValue) => {
                setTagInput(newInputValue);
              }}
              renderInput={(params) => (
                <TextField
                  {...params}
                  placeholder="Add tags (type 3+ letters for suggestions)..."
                  size="small"
                  onKeyPress={handleTagInputKeyPress}
                />
              )}
            />
          </Box>
          <IconButton
            color="primary"
            onClick={handleAddTag}
            sx={{
              bgcolor: '#6c63ff',
              color: 'white',
              '&:hover': { bgcolor: '#5a52d5' },
              width: 40,
              height: 40,
              mt: 0.2,
            }}
          >
            <AddIcon />
          </IconButton>
        </Box>
      </Box>

      {/* Toolbar */}
      <Toolbar sx={{ gap: 1, borderBottom: '1px solid #eee', mb: 1, flexWrap: 'wrap' }}>
        <IconButton size="small"><FormatBoldIcon fontSize="small" /></IconButton>
        <IconButton size="small"><FormatItalicIcon fontSize="small" /></IconButton>
        <IconButton size="small"><FormatListBulletedIcon fontSize="small" /></IconButton>
        <IconButton size="small"><InsertLinkIcon fontSize="small" /></IconButton>

        {/* Heading Selector */}
        <FormControl size="small" sx={{ minWidth: 100 }}>
          <Select
            value={heading}
            onChange={handleHeadingChange}
            displayEmpty
            renderValue={(selected) => selected || 'Heading'}
            sx={{ borderRadius: '8px', py: 0.3, px: 1, fontSize: '0.85rem', height: '32px' }}
          >
            <MenuItem value="h1">Heading 1</MenuItem>
            <MenuItem value="h2">Heading 2</MenuItem>
            <MenuItem value="h3">Heading 3</MenuItem>
          </Select>
        </FormControl>
      </Toolbar>

      {/* Content */}
      <TextField
        placeholder="Start writing your masterpiece..."
        variant="outlined"
        multiline
        rows={6}
        fullWidth
        sx={{ fontSize: { xs: '0.9rem', sm: '1rem' } }}
      />

      {/* Tags display */}
      <Box sx={{ mt: 2, display: 'flex', flexWrap: 'wrap', gap: 1 }}>
        {tags.map((tag, index) => (
          <Box
            key={index}
            sx={{
              bgcolor: '#e0e0ff',
              px: 1.5,
              py: 0.5,
              borderRadius: 1,
              fontSize: '0.85rem',
              display: 'flex',
              alignItems: 'center',
              gap: 0.5,
            }}
          >
            {tag}
            <CloseIcon
              fontSize="small"
              sx={{
                fontSize: '0.9rem',
                cursor: 'pointer',
                '&:hover': { color: '#6c63ff' },
              }}
              onClick={() => handleRemoveTag(index)}
            />
          </Box>
        ))}
      </Box>

      {/* Footer */}
      <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 2, mt: 2, color: '#555', fontSize: { xs: '0.75rem', sm: '0.85rem' }, alignItems: 'center' }}>
        <Typography variant="body2"><strong>0</strong> words</Typography>
        <Typography variant="body2"><strong>0</strong> characters</Typography>
        <Typography variant="body2" sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}><WatchLaterIcon fontSize="small" /> 1 min read</Typography>
      </Box>
    </Card>
  );
}