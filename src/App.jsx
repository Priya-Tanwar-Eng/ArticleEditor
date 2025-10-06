import React, { useState, useMemo, useEffect, useCallback } from 'react';
import { Box, CssBaseline, Snackbar, IconButton, Typography } from '@mui/material';
import { ThemeProvider } from '@mui/material/styles';
import CheckCircleIcon from "@mui/icons-material/CheckCircle";
import CloseIcon from "@mui/icons-material/Close";
import theme from './theme';
import Navbar from './components/Navbar';
import PostEditor from './components/PostEditor';
import PostCard from './components/PostCard';

export default function App() {
  const [view, setView] = useState('editor');
  const [darkMode, setDarkMode] = useState(false);
  const [fullScreen, setFullScreen] = useState(false);
  const [currentPost, setCurrentPost] = useState({ title: '', content: '', tags: [], image: null });

console.log("currentPost", currentPost);
  // localStorage se published posts load karein
  const [publishedPosts, setPublishedPosts] = useState(() => {
    const saved = localStorage.getItem('publishedPosts');
    return saved ? JSON.parse(saved) : [
      {
        title: 'My First Blog Post with React + MUI 🚀',
        content: 'This is an example blog post. It shows how your content will look after publishing.\nYou can add multiple lines and formatting as well.',
        tags: ['#react', '#mui', '#blog'],
        image: 'https://images.unsplash.com/photo-1499750310107-5fef28a66643?w=800',
        date: new Date().toLocaleDateString(),
      },
    ];
  });

  const [isSaving, setIsSaving] = useState(false);
  const [saveTimer, setSaveTimer] = useState(null);
  const [showSuccess, setShowSuccess] = useState(false);

  const appliedTheme = useMemo(() => theme(darkMode), [darkMode]);

  // Published posts ko localStorage mein save karein
  useEffect(() => {
    localStorage.setItem('publishedPosts', JSON.stringify(publishedPosts));
  }, [publishedPosts]);

  const handlePostChange = (postData) => {
    setCurrentPost(postData);
    setIsSaving(true);
    if (saveTimer) clearTimeout(saveTimer);
    const timer = setTimeout(() => setIsSaving(false), 2000);
    setSaveTimer(timer);
  };

  const handleViewChange = (newView) => {
    if (newView === 'published') {
      // Publish only when clicking Publish button
      if (currentPost.title || currentPost.content) {
        const postWithDate = {
          ...currentPost,
          date: new Date().toLocaleDateString()
        };
        setPublishedPosts([postWithDate, ...publishedPosts]);
        setShowSuccess(true);
        setCurrentPost({ title: '', content: '', tags: [], image: null });
      }
      setView('allPublished');
    } else if (newView === 'preview') {
      // Preview current post
      setView('preview');
    } else if (newView === 'allPublished') {
      // Show all published posts
      setView('allPublished');
    } else {
      setView(newView);
    }
  };

  function SlideTransition(props) {
    return (
      <Box
        {...props}
        sx={{
          transform: props.in ? 'translateY(0)' : 'translateY(-100%)',
          transition: 'transform 0.3s ease-in-out',
        }}
      />
    );
  }

  const wordCount = currentPost.content.trim() ? currentPost.content.trim().split(/\s+/).length : 0;
  const readTime = Math.max(1, Math.ceil(wordCount / 200));

  return (
    <ThemeProvider theme={appliedTheme}>
      <CssBaseline />
      <Box sx={{ minHeight: '100vh', bgcolor: 'background.default', color: 'text.primary' }}>
        <Navbar
          view={view}
          onViewChange={handleViewChange}
          wordCount={wordCount}
          readTime={readTime}
          isSaving={isSaving}
          darkMode={darkMode}
          setDarkMode={setDarkMode}
          fullScreen={fullScreen}
          setFullScreen={setFullScreen}
          currentPost={currentPost}
          setCurrentPost={setCurrentPost}
        />

        {/* Success Snackbar */}
        <Snackbar
          open={showSuccess}
          autoHideDuration={3000}
          onClose={() => setShowSuccess(false)}
          anchorOrigin={{ vertical: "top", horizontal: "right" }}
          TransitionComponent={SlideTransition}
          sx={{ mt: 2 }}
        >
          <Box
            sx={{
              display: "flex",
              alignItems: "center",
              gap: 2,
              backgroundColor: "#34C759",
              color: "#fff",
              padding: "14px 20px",
              borderRadius: "12px",
              boxShadow: "0 4px 12px rgba(0,0,0,0.15)",
              minWidth: "320px",
            }}
          >
            <CheckCircleIcon sx={{ fontSize: 32 }} />
            <Box sx={{ flex: 1 }}>
              <Box sx={{ fontWeight: 600, fontSize: "16px", mb: 0.5 }}>
                Published Successfully!
              </Box>
              <Box sx={{ fontSize: "14px", opacity: 0.95 }}>
                Your article is now live
              </Box>
            </Box>
            <IconButton
              size="small"
              onClick={() => setShowSuccess(false)}
              sx={{
                color: "#fff",
                padding: "4px",
                "&:hover": { backgroundColor: "rgba(255,255,255,0.1)" },
              }}
            >
              <CloseIcon sx={{ fontSize: 18 }} />
            </IconButton>
          </Box>
        </Snackbar>

        <Box
          sx={{
            maxWidth: fullScreen ? '100vw' : 800,
            width: '100%',
            mx: 'auto',
            p: 2,
            mt: fullScreen ? '64px' : 2,
            minHeight: fullScreen ? `calc(100vh - 64px)` : 'auto',
            position: 'relative',
            bgcolor: 'background.default',
            zIndex: 'auto',
            overflowY: fullScreen ? 'auto' : 'visible',
            transition: 'all 0.3s ease-in-out',
          }}
        >
          {view === 'editor' && (
            <PostEditor currentPost={currentPost} onPostChange={handlePostChange} darkMode={darkMode} fullScreen={fullScreen} />
          )}

          {view === 'preview' && (
            <>
              {currentPost.title || currentPost.content ? (
                <PostCard {...currentPost} darkMode={darkMode} />
              ) : (
                <Box sx={{ textAlign: 'center', mt: 4 }}>
                  Nothing to preview. Start writing your article!
                </Box>
              )}
            </>
          )}

          {(view === 'published' || view === 'allPublished') && (
            <Box sx={{ maxWidth: 800, mx: 'auto', p: 2, pt: 0 }}>
              <Typography variant="h4" sx={{ fontWeight: 'bold', mb: 3, mt: 0 }}>
                Published Posts
              </Typography>
              {publishedPosts.length === 0 ? (
                <Typography variant="body1" color="text.secondary">
                  No published posts yet. Create your first post!
                </Typography>
              ) : (
                publishedPosts.map((post, index) => (
                  <PostCard key={index} {...post} darkMode={darkMode} />
                ))
              )}
            </Box>
          )}
        </Box>
      </Box>
    </ThemeProvider>
  );
}