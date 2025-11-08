// src/components/About.js
import React from 'react';
import { Box, Typography } from '@mui/material';
import './About.css';

const About = () => {
  return (
    <Box sx={{ padding: 5, textAlign: 'center' }}>
      <Typography variant="h4" gutterBottom>
        About Us
      </Typography>
      <Typography variant="body1">
        D.Y. Patil College of Engineering and Technology, Kolhapur is dedicated to providing 
        quality education and shaping the future of students. We focus on academic excellence, 
        practical skills, and holistic development.
      </Typography>
    </Box>
  );
};

export default About;
