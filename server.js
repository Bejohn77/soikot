const express = require('express');
const cors = require('cors');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.static('public'));

// Routes
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

app.get('/api/courses', (req, res) => {
  const courses = [
    {
      id: 1,
      name: 'Mathematics',
      level: 'High School',
      instructor: 'Dr. John Smith',
      price: '$50/hour',
      students: 25,
      rating: 4.8
    },
    {
      id: 2,
      name: 'Physics',
      level: 'High School',
      instructor: 'Prof. Sarah Johnson',
      price: '$55/hour',
      students: 18,
      rating: 4.7
    },
    {
      id: 3,
      name: 'English',
      level: 'Elementary',
      instructor: 'Mrs. Emma Wilson',
      price: '$40/hour',
      students: 30,
      rating: 4.9
    },
    {
      id: 4,
      name: 'Science',
      level: 'Middle School',
      instructor: 'Mr. David Brown',
      price: '$45/hour',
      students: 22,
      rating: 4.6
    }
  ];
  res.json(courses);
});

app.get('/api/testimonials', (req, res) => {
  const testimonials = [
    {
      id: 1,
      name: 'Alex Rodriguez',
      course: 'Mathematics',
      message: 'Excellent teaching methods! My grades improved significantly.',
      rating: 5
    },
    {
      id: 2,
      name: 'Maria Garcia',
      course: 'English',
      message: 'Very patient and understanding instructor. Highly recommended!',
      rating: 5
    },
    {
      id: 3,
      name: 'James Chen',
      course: 'Physics',
      message: 'Complex concepts made simple. Great value for money.',
      rating: 4
    }
  ];
  res.json(testimonials);
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
