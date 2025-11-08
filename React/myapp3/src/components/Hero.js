// src/components/Hero.js
import React from 'react';
import { Box, Typography, Button } from '@mui/material';
import './Hero.css';
import CustomDialog from './CustomDialog'

const Hero = () => {
  return (
    <Box
      sx={{
        height: '70vh',
        backgroundColor: '#1976d2',
        color: 'white',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        alignItems: 'center',
        textAlign: 'center',
        padding: 2
      }}
    >
      <Typography variant="h3" gutterBottom>
        Welcome to D.Y. Patil College of Engineering and Technology, Kolhapur
      </Typography>
      <Typography variant="h5" gutterBottom>
        Learn, Grow, and Succeed
      </Typography>
      <Button variant="contained" color="secondary">
        Apply Now
      </Button>
      <CustomDialog/>
    </Box>
  );
};

export default Hero;

