// src/components/Navbar.js
import React from 'react';
import { AppBar, Toolbar, Typography, Button, Stack } from '@mui/material';
import './Navbar.css';

const Navbar = () => {
  return (
    <AppBar position="static">
      <Toolbar>
        <Typography variant="h6" sx={{ flexGrow: 1 }}>
          D.Y. Patil College of Engineering and Technology, Kolhapur
        </Typography>
        <Stack direction="row" spacing={2}>
          <Button color="inherit">Home</Button>
          <Button color="inherit">About</Button>
          <Button color="inherit">Courses</Button>
          <Button color="inherit">Contact</Button>
        </Stack>
      </Toolbar>
    </AppBar>
  );
};

export default Navbar;
