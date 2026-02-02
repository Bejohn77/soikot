// Load Courses
async function loadCourses() {
    try {
        const response = await fetch('/api/courses');
        const courses = await response.json();
        displayCourses(courses);
    } catch (error) {
        console.error('Error loading courses:', error);
    }
}

function displayCourses(courses) {
    const coursesGrid = document.getElementById('coursesGrid');
    coursesGrid.innerHTML = '';

    courses.forEach(course => {
        const courseCard = document.createElement('div');
        courseCard.className = 'course-card';
        courseCard.innerHTML = `
            <div class="course-card-content">
                <h3>${course.name}</h3>
                <div class="level">${course.level}</div>
                <p><strong>Instructor:</strong> ${course.instructor}</p>
                <p><strong>Price:</strong> ${course.price}</p>
                <div class="stats">
                    <span>👥 ${course.students} students</span>
                    <span class="rating">⭐ ${course.rating}</span>
                </div>
                <button class="enroll-button">Enroll Now</button>
            </div>
        `;
        coursesGrid.appendChild(courseCard);
    });
}

// Load Testimonials
async function loadTestimonials() {
    try {
        const response = await fetch('/api/testimonials');
        const testimonials = await response.json();
        displayTestimonials(testimonials);
    } catch (error) {
        console.error('Error loading testimonials:', error);
    }
}

function displayTestimonials(testimonials) {
    const testimonialsGrid = document.getElementById('testimonialsGrid');
    testimonialsGrid.innerHTML = '';

    testimonials.forEach(testimonial => {
        const testimonialCard = document.createElement('div');
        testimonialCard.className = 'testimonial-card';
        testimonialCard.innerHTML = `
            <div class="rating">${'⭐'.repeat(testimonial.rating)}</div>
            <p>"${testimonial.message}"</p>
            <div class="student-name">- ${testimonial.name}</div>
            <div class="course-name">${testimonial.course}</div>
        `;
        testimonialsGrid.appendChild(testimonialCard);
    });
}

// Contact Form Submission
document.querySelector('.contact-form').addEventListener('submit', function(e) {
    e.preventDefault();
    alert('Thank you for your message! We will get back to you soon.');
    this.reset();
});

// CTA Button
document.querySelector('.cta-button').addEventListener('click', function() {
    document.querySelector('#courses').scrollIntoView({ behavior: 'smooth' });
});

// Smooth Scrolling for Navigation Links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({ behavior: 'smooth' });
        }
    });
});

// Initialize
document.addEventListener('DOMContentLoaded', function() {
    loadCourses();
    loadTestimonials();
});
