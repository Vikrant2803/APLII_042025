// src/components/Courses.js
import React from 'react';
import { Box, Grid, Card, CardContent, Typography } from '@mui/material';
import './Courses.css';

const courses = [
  { name: 'Computer Science', desc: 'Learn coding, algorithms, and more.' },
  { name: 'Mechanical Engineering', desc: 'Design and build machines.' },
  { name: 'Electrical Engineering', desc: 'Work with electronics and power systems.' },
];

const Courses = () => {
  return (
    <Box sx={{ padding: 5, textAlign: 'center' }}>
      <Typography variant="h4" gutterBottom>
        Courses
      </Typography>
      <Grid container spacing={3} justifyContent="center">
        {courses.map((course, index) => (
          <Grid item key={index} xs={12} sm={6} md={4}>
            <Card>
              <CardContent>
                <Typography variant="h6">{course.name}</Typography>
                <Typography variant="body2">{course.desc}</Typography>
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>
    </Box>
  );
};

export default Courses;
