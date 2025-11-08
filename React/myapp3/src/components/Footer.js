// src/components/Footer.js
import React from 'react';
import { Box, Typography } from '@mui/material';
import './Footer.css';

const Footer = () => {
  return (
    <Box sx={{ backgroundColor: '#1976d2', color: 'white', padding: 3, textAlign: 'center' }}>
      <Typography>
        © 2025 D.Y. Patil College of Engineering and Technology, Kolhapur. All rights reserved.
      </Typography>
    </Box>
  );
};

export default Footer;

