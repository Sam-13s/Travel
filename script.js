// Navbar scroll effect
window.addEventListener('scroll', function() {
    const navbar = document.querySelector('.navbar');
    if (window.scrollY > 50) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
});

// Hero Slider Enhancements
document.addEventListener('DOMContentLoaded', function() {


    // Parallax effect for hero slider
    window.addEventListener('scroll', function() {
        const scrolled = window.pageYOffset;
        const heroSection = document.querySelector('.hero-slider');
        if (heroSection) {
            const rate = scrolled * -0.5;
            heroSection.style.transform = `translateY(${rate}px)`;
        }
    });

    // Function to add animation classes to active slide
    function addAnimationClasses() {
        const activeSlide = document.querySelector('.carousel-item.active');
        if (activeSlide) {
            const captionContent = activeSlide.querySelector('.caption-content');
            const slideTitle = activeSlide.querySelector('.slide-title');
            const slideDescription = activeSlide.querySelector('.slide-description');
            const slideFeatures = activeSlide.querySelector('.slide-features');
            const animatedIcon = activeSlide.querySelector('.animated-icon');
            const customBtn = activeSlide.querySelector('.custom-btn');

            // Add trigger class to trigger animations
            if (captionContent) captionContent.classList.add('trigger-animation');
            if (slideTitle) slideTitle.classList.add('trigger-animation');
            if (slideDescription) slideDescription.classList.add('trigger-animation');
            if (slideFeatures) slideFeatures.classList.add('trigger-animation');
            if (animatedIcon) animatedIcon.classList.add('trigger-animation');
            if (customBtn) customBtn.classList.add('trigger-animation');
        }
    }

    // Animate elements on carousel slide change
    const carousel = document.querySelector('#heroCarousel');
    if (carousel) {
        carousel.addEventListener('slid.bs.carousel', function() {
            addAnimationClasses();
        });
        // Add animation classes to initial active slide
        addAnimationClasses();
    }


});

// Navbar toggle functionality - removed to let Bootstrap handle it



// Lightbox functionality for gallery
const galleryImages = document.querySelectorAll('#gallery img');
const lightbox = document.createElement('div');
lightbox.className = 'lightbox';
lightbox.innerHTML = `
    <span class="close">&times;</span>
    <img class="lightbox-content" id="lightboxImg">
    <a class="prev">&#10094;</a>
    <a class="next">&#10095;</a>
`;
document.body.appendChild(lightbox);

let currentImageIndex = 0;

galleryImages.forEach((img, index) => {
    img.addEventListener('click', () => {
        openLightbox(index);
    });
});

function openLightbox(index) {
    currentImageIndex = index;
    const imgSrc = galleryImages[currentImageIndex].src;
    const imgAlt = galleryImages[currentImageIndex].alt;
    document.getElementById('lightboxImg').src = imgSrc;
    document.getElementById('lightboxImg').alt = imgAlt;
    lightbox.style.display = 'flex';
    document.body.style.overflow = 'hidden';
}

lightbox.querySelector('.close').addEventListener('click', closeLightbox);
lightbox.querySelector('.prev').addEventListener('click', () => {
    currentImageIndex = (currentImageIndex - 1 + galleryImages.length) % galleryImages.length;
    openLightbox(currentImageIndex);
});
lightbox.querySelector('.next').addEventListener('click', () => {
    currentImageIndex = (currentImageIndex + 1) % galleryImages.length;
    openLightbox(currentImageIndex);
});

function closeLightbox() {
    lightbox.style.display = 'none';
    document.body.style.overflow = 'auto';
}

lightbox.addEventListener('click', (e) => {
    if (e.target === lightbox) {
        closeLightbox();
    }
});

document.addEventListener('keydown', (e) => {
    if (lightbox.style.display === 'flex') {
        if (e.key === 'Escape') closeLightbox();
        if (e.key === 'ArrowLeft') lightbox.querySelector('.prev').click();
        if (e.key === 'ArrowRight') lightbox.querySelector('.next').click();
    }
});

// Form validation and interactivity
document.querySelector('form').addEventListener('submit', function(e) {
    e.preventDefault();

    const nameField = document.getElementById('name');
    const emailField = document.getElementById('email');
    const messageField = document.getElementById('message');

    const name = nameField.value.trim();
    const email = emailField.value.trim();
    const message = messageField.value.trim();

    let isValid = true;

    // Reset previous validation states
    nameField.classList.remove('is-invalid');
    emailField.classList.remove('is-invalid');
    messageField.classList.remove('is-invalid');

    if (!name) {
        nameField.classList.add('is-invalid');
        isValid = false;
    }

    if (!email) {
        emailField.classList.add('is-invalid');
        isValid = false;
    } else if (!/\S+@\S+\.\S+/.test(email)) {
        emailField.classList.add('is-invalid');
        isValid = false;
    }

    if (!message) {
        messageField.classList.add('is-invalid');
        isValid = false;
    }

    if (!isValid) {
        return;
    }

    // Show loading state
    const submitBtn = this.querySelector('button[type="submit"]');
    submitBtn.classList.add('loading');
    submitBtn.disabled = true;

    // Simulate form submission
    setTimeout(() => {
        alert('Thank you for your inquiry! We\'ll respond soon.');
        this.reset();
        submitBtn.classList.remove('loading');
        submitBtn.disabled = false;

        // Reset validation states
        nameField.classList.remove('is-invalid');
        emailField.classList.remove('is-invalid');
        messageField.classList.remove('is-invalid');
    }, 1000);
});

// Smooth scrolling for navigation links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        document.querySelector(this.getAttribute('href')).scrollIntoView({
            behavior: 'smooth'
        });
    });
});

// Booking form submission with validation
document.getElementById('bookingForm').addEventListener('submit', function(e) {
    e.preventDefault();

    const nameField = document.getElementById('bookingName');
    const emailField = document.getElementById('bookingEmail');
    const phoneField = document.getElementById('bookingPhone');
    const packageField = document.getElementById('bookingPackage');
    const dateField = document.getElementById('bookingDate');
    const guestsField = document.getElementById('bookingGuests');

    const name = nameField.value.trim();
    const email = emailField.value.trim();
    const phone = phoneField.value.trim();
    const package = packageField.value;
    const date = dateField.value;
    const guests = guestsField.value;

    let isValid = true;

    // Reset previous validation states
    nameField.classList.remove('is-invalid');
    emailField.classList.remove('is-invalid');
    phoneField.classList.remove('is-invalid');
    packageField.classList.remove('is-invalid');
    dateField.classList.remove('is-invalid');
    guestsField.classList.remove('is-invalid');

    if (!name) {
        nameField.classList.add('is-invalid');
        isValid = false;
    }

    if (!email) {
        emailField.classList.add('is-invalid');
        isValid = false;
    } else if (!/\S+@\S+\.\S+/.test(email)) {
        emailField.classList.add('is-invalid');
        isValid = false;
    }

    if (!phone) {
        phoneField.classList.add('is-invalid');
        isValid = false;
    }

    if (!package) {
        packageField.classList.add('is-invalid');
        isValid = false;
    }

    if (!date) {
        dateField.classList.add('is-invalid');
        isValid = false;
    } else {
        // Validate date is in the future
        const selectedDate = new Date(date);
        const today = new Date();
        today.setHours(0, 0, 0, 0);

        if (selectedDate < today) {
            dateField.classList.add('is-invalid');
            isValid = false;
        }
    }

    if (!guests) {
        guestsField.classList.add('is-invalid');
        isValid = false;
    }

    if (!isValid) {
        return;
    }

    // Show loading state
    const submitBtn = this.querySelector('button[type="submit"]');
    submitBtn.classList.add('loading');
    submitBtn.disabled = true;

    // Simulate booking process
    setTimeout(() => {
        alert('Thank you for your booking request! We\'ll contact you soon with confirmation details.');
        this.reset();
        submitBtn.classList.remove('loading');
        submitBtn.disabled = false;

        // Reset validation states
        nameField.classList.remove('is-invalid');
        emailField.classList.remove('is-invalid');
        phoneField.classList.remove('is-invalid');
        packageField.classList.remove('is-invalid');
        dateField.classList.remove('is-invalid');
        guestsField.classList.remove('is-invalid');
    }, 1000);
});

// Initialize interactive map
let map;
try {
    map = L.map('travelMap').setView([20, 0], 2); // Centered on world view

    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
        attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
    }).addTo(map);
} catch (error) {
    console.error('Error initializing map:', error);
    document.getElementById('travelMap').innerHTML = '<p class="text-center text-muted">Map loading failed. Please check your internet connection.</p>';
}

// Define destinations with coordinates and package names
const destinations = [
    { name: 'Paris, France', lat: 48.8566, lng: 2.3522, package: 'Paris Romance' },
    { name: 'Tokyo, Japan', lat: 35.6762, lng: 139.6503, package: 'Tokyo Adventure' },
    { name: 'Bali, Indonesia', lat: -8.3405, lng: 115.0920, package: 'Bali Paradise' },
    { name: 'Barcelona, Spain', lat: 41.3851, lng: 2.1734, package: 'Barcelona Bliss' },
    { name: 'Mexico City, Mexico', lat: 19.4326, lng: -99.1332, package: 'Mexico City Magic' },
    { name: 'Himalayas', lat: 27.9881, lng: 86.9250, package: 'Global Explorer' },
    { name: 'Maldives', lat: 3.2028, lng: 73.2207, package: 'Maldives Escape' },
    { name: 'Seoul, South Korea', lat: 37.5665, lng: 126.9780, package: 'Asian Adventure' },
    { name: 'Istanbul, Turkey', lat: 41.0082, lng: 28.9784, package: 'Global Explorer' },
    { name: 'New Zealand (South Island)', lat: -43.5321, lng: 172.6362, package: 'Global Explorer' }
];

// Add markers for each destination
destinations.forEach(dest => {
    const marker = L.marker([dest.lat, dest.lng]).addTo(map);
    marker.bindPopup(`<b>${dest.name}</b><br><button class="btn btn-primary btn-sm" onclick="selectDestination('${dest.package}')">Book Now</button>`);
});

// Function to select destination and open booking modal
function selectDestination(packageName) {
    const selectElement = document.getElementById('bookingPackage');
    selectElement.value = packageName;
    const modal = new bootstrap.Modal(document.getElementById('booking'));
    modal.show();
}
