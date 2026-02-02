# EduTutor - Tuition Website

A professional, full-stack tuition management website built with Node.js, Express, and modern web technologies.

## Features

✨ **Modern, Responsive Design**
- Mobile-friendly interface
- Beautiful gradient UI with smooth animations
- SEO-optimized structure

📚 **Course Management**
- Display available courses with details
- Instructor information
- Pricing and ratings
- Student enrollment counts

⭐ **Student Testimonials**
- Display student reviews and ratings
- Build trust with prospective students

📧 **Contact System**
- Contact form for inquiries
- Direct communication channels
- Business information display

## Project Structure

```
soikot/
├── public/
│   ├── index.html      # Main HTML file
│   ├── styles.css      # CSS styling
│   └── script.js       # Client-side JavaScript
├── server.js           # Express server
├── package.json        # Project dependencies
└── README.md          # This file
```

## Installation

1. Navigate to the project directory:
```bash
cd soikot
```

2. Install dependencies:
```bash
npm install
```

## Running the Application

### Development Mode (with auto-reload):
```bash
npm run dev
```

### Production Mode:
```bash
npm start
```

The server will run on `http://localhost:5000`

## API Endpoints

- `GET /` - Main page
- `GET /api/courses` - Get all available courses
- `GET /api/testimonials` - Get student testimonials

## Customization

### Adding More Courses
Edit the `/api/courses` endpoint in `server.js` to add more courses.

### Changing Colors
Modify the gradient colors in `styles.css`:
- Primary gradient: `#667eea` and `#764ba2`
- Secondary gradient: `#f093fb` and `#f5576c`

### Contact Information
Update contact details in `index.html` under the Contact section.

## Technologies Used

- **Frontend**: HTML5, CSS3, Vanilla JavaScript
- **Backend**: Node.js, Express
- **Styling**: CSS Grid, Flexbox, CSS Gradients

## Future Enhancements

- User authentication and registration
- Student dashboard
- Booking/scheduling system
- Payment integration
- Database integration (MongoDB/PostgreSQL)
- Admin panel
- Email notifications

## License

© 2026 EduTutor. All rights reserved.
