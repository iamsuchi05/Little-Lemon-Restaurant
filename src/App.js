import React, { createContext, useContext, useState } from 'react';
import { Calendar, Clock, Users, Mail, Phone, User, CheckCircle, Home as HomeIcon } from 'lucide-react';
import './App.css';


// BOOKING CONTEXT - State Management

const BookingContext = createContext();

export const BookingProvider = ({ children }) => {
  const [currentStep, setCurrentStep] = useState('home');
  const [bookingData, setBookingData] = useState({
    date: '',
    time: '',
    guests: 2,
    occasion: '',
    firstName: '',
    lastName: '',
    email: '',
    phone: ''
  });

  const resetBooking = () => {
    setBookingData({
      date: '',
      time: '',
      guests: 2,
      occasion: '',
      firstName: '',
      lastName: '',
      email: '',
      phone: ''
    });
    setCurrentStep('home');
  };

  return (
    <BookingContext.Provider value={{ 
      currentStep, 
      setCurrentStep, 
      bookingData, 
      setBookingData,
      resetBooking 
    }}>
      {children}
    </BookingContext.Provider>
  );
};

export const useBooking = () => {
  const context = useContext(BookingContext);
  if (!context) {
    throw new Error('useBooking must be used within BookingProvider');
  }
  return context;
};


// HEADER COMPONENT

const Header = () => (
  <header className="header" role="banner">
    <nav className="nav-container" role="navigation" aria-label="Main navigation">
      <div className="logo" aria-label="Little Lemon Restaurant">
        🍋 <span>Little Lemon</span>
      </div>
      <ul className="nav-links">
        <li><a href="#home">Home</a></li>
        <li><a href="#about">About</a></li>
        <li><a href="#menu">Menu</a></li>
        <li><a href="#reservations">Reservations</a></li>
      </ul>
    </nav>
  </header>
);


// HERO SECTION COMPONENT

const Hero = () => {
  const { setCurrentStep } = useBooking();

  return (
    <section className="hero" role="region" aria-label="Hero section">
      <div className="hero-content">
        <div className="hero-text">
          <h1>Little Lemon</h1>
          <h2>Chicago</h2>
          <p>
            We are a family owned Mediterranean restaurant, focused on traditional 
            recipes served with a modern twist.
          </p>
          <button 
            className="cta-button"
            onClick={() => setCurrentStep('booking')}
            aria-label="Reserve a table at Little Lemon"
          >
            Reserve a Table
          </button>
        </div>
        <div className="hero-image" aria-hidden="true">
          <div className="image-placeholder">🍋</div>
        </div>
      </div>
    </section>
  );
};


// SPECIALS SECTION COMPONENT

const Specials = () => {
  const specials = [
    {
      id: 1,
      name: 'Greek Salad',
      price: '$12.99',
      description: 'Fresh vegetables, feta cheese, and olives',
      emoji: '🥗'
    },
    {
      id: 2,
      name: 'Bruschetta',
      price: '$7.99',
      description: 'Grilled bread with tomatoes and garlic',
      emoji: '🍞'
    },
    {
      id: 3,
      name: 'Lemon Dessert',
      price: '$6.99',
      description: 'Traditional Mediterranean lemon cake',
      emoji: '🍰'
    }
  ];

  return (
    <section className="specials" role="region" aria-labelledby="specials-heading">
      <div className="specials-header">
        <h2 id="specials-heading">This Week's Specials</h2>
      </div>
      <div className="specials-grid">
        {specials.map(special => (
          <article key={special.id} className="special-card">
            <div className="special-image" aria-hidden="true">{special.emoji}</div>
            <div className="special-content">
              <div className="special-header">
                <h3>{special.name}</h3>
                <span className="price">{special.price}</span>
              </div>
              <p>{special.description}</p>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
};


// BOOKING FORM COMPONENT - Step 1

export const BookingForm = () => {
  const { bookingData, setBookingData, setCurrentStep } = useBooking();
  const [errors, setErrors] = useState({});

  // Validation function
  const validateForm = () => {
    const newErrors = {};
    
    if (!bookingData.date) {
      newErrors.date = 'Please select a date';
    } else {
      const selectedDate = new Date(bookingData.date);
      const today = new Date();
      today.setHours(0, 0, 0, 0);
      if (selectedDate < today) {
        newErrors.date = 'Please select a future date';
      }
    }
    
    if (!bookingData.time) {
      newErrors.time = 'Please select a time';
    }
    
    if (bookingData.guests < 1 || bookingData.guests > 10) {
      newErrors.guests = 'Number of guests must be between 1 and 10';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (validateForm()) {
      setCurrentStep('details');
    }
  };

  const handleInputChange = (field, value) => {
    setBookingData({ ...bookingData, [field]: value });
    // Clear error when user starts typing
    if (errors[field]) {
      setErrors({ ...errors, [field]: '' });
    }
  };

  // Get minimum date (today)
  const getMinDate = () => {
    const today = new Date();
    return today.toISOString().split('T')[0];
  };

  return (
    <main className="booking-container" role="main">
      <form className="booking-form" onSubmit={handleSubmit} aria-labelledby="booking-form-title">
        <h2 id="booking-form-title">Reserve a Table</h2>
        <p className="form-subtitle">Book your experience at Little Lemon</p>

        {/* Date Field */}
        <div className="form-group">
          <label htmlFor="booking-date">
            <Calendar size={18} aria-hidden="true" /> Date <span className="required" aria-label="required">*</span>
          </label>
          <input
            type="date"
            id="booking-date"
            value={bookingData.date}
            onChange={(e) => handleInputChange('date', e.target.value)}
            min={getMinDate()}
            aria-required="true"
            aria-invalid={errors.date ? 'true' : 'false'}
            aria-describedby={errors.date ? 'date-error' : undefined}
          />
          {errors.date && (
            <span id="date-error" className="error-message" role="alert">
              {errors.date}
            </span>
          )}
        </div>

        {/* Time Field */}
        <div className="form-group">
          <label htmlFor="booking-time">
            <Clock size={18} aria-hidden="true" /> Time <span className="required" aria-label="required">*</span>
          </label>
          <select
            id="booking-time"
            value={bookingData.time}
            onChange={(e) => handleInputChange('time', e.target.value)}
            aria-required="true"
            aria-invalid={errors.time ? 'true' : 'false'}
            aria-describedby={errors.time ? 'time-error' : undefined}
          >
            <option value="">Select time...</option>
            <option value="17:00">5:00 PM</option>
            <option value="18:00">6:00 PM</option>
            <option value="19:00">7:00 PM</option>
            <option value="20:00">8:00 PM</option>
            <option value="21:00">9:00 PM</option>
            <option value="22:00">10:00 PM</option>
          </select>
          {errors.time && (
            <span id="time-error" className="error-message" role="alert">
              {errors.time}
            </span>
          )}
        </div>

        {/* Guests Field */}
        <div className="form-group">
          <label htmlFor="booking-guests">
            <Users size={18} aria-hidden="true" /> Number of Guests <span className="required" aria-label="required">*</span>
          </label>
          <input
            type="number"
            id="booking-guests"
            value={bookingData.guests}
            onChange={(e) => handleInputChange('guests', parseInt(e.target.value) || 0)}
            min="1"
            max="10"
            aria-required="true"
            aria-invalid={errors.guests ? 'true' : 'false'}
            aria-describedby={errors.guests ? 'guests-error' : undefined}
          />
          {errors.guests && (
            <span id="guests-error" className="error-message" role="alert">
              {errors.guests}
            </span>
          )}
        </div>

        {/* Occasion Field */}
        <div className="form-group">
          <label htmlFor="booking-occasion">Occasion (Optional)</label>
          <select
            id="booking-occasion"
            value={bookingData.occasion}
            onChange={(e) => handleInputChange('occasion', e.target.value)}
          >
            <option value="">Select occasion...</option>
            <option value="birthday">Birthday</option>
            <option value="anniversary">Anniversary</option>
            <option value="business">Business</option>
            <option value="date">Date Night</option>
            <option value="other">Other</option>
          </select>
        </div>

        <button type="submit" className="submit-button" aria-label="Continue to guest details">
          Continue to Guest Details →
        </button>
      </form>
    </main>
  );
};


// GUEST DETAILS FORM COMPONENT - Step 2

const GuestDetailsForm = () => {
  const { bookingData, setBookingData, setCurrentStep } = useBooking();
  const [errors, setErrors] = useState({});

  // Email validation
  const validateEmail = (email) => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  };

  // Phone validation
  const validatePhone = (phone) => {
    const phoneRegex = /^[\d\s\-\(\)]+$/;
    return phoneRegex.test(phone) && phone.replace(/\D/g, '').length >= 10;
  };

  // Form validation
  const validateForm = () => {
    const newErrors = {};

    if (!bookingData.firstName.trim()) {
      newErrors.firstName = 'First name is required';
    }

    if (!bookingData.lastName.trim()) {
      newErrors.lastName = 'Last name is required';
    }

    if (!bookingData.email.trim()) {
      newErrors.email = 'Email is required';
    } else if (!validateEmail(bookingData.email)) {
      newErrors.email = 'Please enter a valid email address';
    }

    if (!bookingData.phone.trim()) {
      newErrors.phone = 'Phone number is required';
    } else if (!validatePhone(bookingData.phone)) {
      newErrors.phone = 'Please enter a valid phone number';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (validateForm()) {
      setCurrentStep('confirmation');
    }
  };

  const handleInputChange = (field, value) => {
    setBookingData({ ...bookingData, [field]: value });
    if (errors[field]) {
      setErrors({ ...errors, [field]: '' });
    }
  };

  // Format date for display
  const formatDate = (dateString) => {
    if (!dateString) return '';
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', { 
      weekday: 'long', 
      year: 'numeric', 
      month: 'long', 
      day: 'numeric' 
    });
  };

  // Format time for display
  const formatTime = (timeString) => {
    if (!timeString) return '';
    const [hours, minutes] = timeString.split(':');
    const hour = parseInt(hours);
    const ampm = hour >= 12 ? 'PM' : 'AM';
    const displayHour = hour > 12 ? hour - 12 : hour;
    return `${displayHour}:${minutes} ${ampm}`;
  };

  return (
    <main className="booking-container" role="main">
      <form className="booking-form" onSubmit={handleSubmit} aria-labelledby="details-form-title">
        <h2 id="details-form-title">Guest Details</h2>
        <p className="form-subtitle">Please provide your contact information</p>

        {/* Booking Summary */}
        <div className="booking-summary" role="region" aria-labelledby="summary-title">
          <h3 id="summary-title">Booking Summary</h3>
          <p><strong>Date:</strong> {formatDate(bookingData.date)}</p>
          <p><strong>Time:</strong> {formatTime(bookingData.time)}</p>
          <p><strong>Guests:</strong> {bookingData.guests}</p>
          {bookingData.occasion && <p><strong>Occasion:</strong> {bookingData.occasion}</p>}
        </div>

        {/* First Name */}
        <div className="form-group">
          <label htmlFor="first-name">
            <User size={18} aria-hidden="true" /> First Name <span className="required" aria-label="required">*</span>
          </label>
          <input
            type="text"
            id="first-name"
            value={bookingData.firstName}
            onChange={(e) => handleInputChange('firstName', e.target.value)}
            placeholder="John"
            aria-required="true"
            aria-invalid={errors.firstName ? 'true' : 'false'}
            aria-describedby={errors.firstName ? 'firstname-error' : undefined}
          />
          {errors.firstName && (
            <span id="firstname-error" className="error-message" role="alert">
              {errors.firstName}
            </span>
          )}
        </div>

        {/* Last Name */}
        <div className="form-group">
          <label htmlFor="last-name">
            <User size={18} aria-hidden="true" /> Last Name <span className="required" aria-label="required">*</span>
          </label>
          <input
            type="text"
            id="last-name"
            value={bookingData.lastName}
            onChange={(e) => handleInputChange('lastName', e.target.value)}
            placeholder="Doe"
            aria-required="true"
            aria-invalid={errors.lastName ? 'true' : 'false'}
            aria-describedby={errors.lastName ? 'lastname-error' : undefined}
          />
          {errors.lastName && (
            <span id="lastname-error" className="error-message" role="alert">
              {errors.lastName}
            </span>
          )}
        </div>

        {/* Email */}
        <div className="form-group">
          <label htmlFor="email">
            <Mail size={18} aria-hidden="true" /> Email Address <span className="required" aria-label="required">*</span>
          </label>
          <input
            type="email"
            id="email"
            value={bookingData.email}
            onChange={(e) => handleInputChange('email', e.target.value)}
            placeholder="john.doe@example.com"
            aria-required="true"
            aria-invalid={errors.email ? 'true' : 'false'}
            aria-describedby={errors.email ? 'email-error' : undefined}
          />
          {errors.email && (
            <span id="email-error" className="error-message" role="alert">
              {errors.email}
            </span>
          )}
        </div>

        {/* Phone */}
        <div className="form-group">
          <label htmlFor="phone">
            <Phone size={18} aria-hidden="true" /> Phone Number <span className="required" aria-label="required">*</span>
          </label>
          <input
            type="tel"
            id="phone"
            value={bookingData.phone}
            onChange={(e) => handleInputChange('phone', e.target.value)}
            placeholder="(123) 456-7890"
            aria-required="true"
            aria-invalid={errors.phone ? 'true' : 'false'}
            aria-describedby={errors.phone ? 'phone-error' : undefined}
          />
          {errors.phone && (
            <span id="phone-error" className="error-message" role="alert">
              {errors.phone}
            </span>
          )}
        </div>

        <div className="button-group">
          <button 
            type="button" 
            className="back-button"
            onClick={() => setCurrentStep('booking')}
            aria-label="Go back to table reservation"
          >
            ← Back
          </button>
          <button type="submit" className="submit-button" aria-label="Confirm reservation">
            Confirm Reservation
          </button>
        </div>
      </form>
    </main>
  );
};


// CONFIRMATION COMPONENT - Step 3

const Confirmation = () => {
  const { bookingData, resetBooking } = useBooking();

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', { 
      weekday: 'long', 
      year: 'numeric', 
      month: 'long', 
      day: 'numeric' 
    });
  };

  const formatTime = (timeString) => {
    const [hours, minutes] = timeString.split(':');
    const hour = parseInt(hours);
    const ampm = hour >= 12 ? 'PM' : 'AM';
    const displayHour = hour > 12 ? hour - 12 : hour;
    return `${displayHour}:${minutes} ${ampm}`;
  };

  return (
    <main className="confirmation-container" role="main">
      <div className="confirmation-card">
        <div className="success-icon" aria-hidden="true">
          <CheckCircle size={80} />
        </div>
        <h1>Reservation Confirmed!</h1>
        <p className="confirmation-message">
          Thank you! Your table has been reserved.
        </p>

        <div className="confirmation-details" role="region" aria-labelledby="details-heading">
          <h2 id="details-heading">Reservation Details</h2>
          <div className="detail-row">
            <span className="detail-label">Name:</span>
            <span className="detail-value">{bookingData.firstName} {bookingData.lastName}</span>
          </div>
          <div className="detail-row">
            <span className="detail-label">Date:</span>
            <span className="detail-value">{formatDate(bookingData.date)}</span>
          </div>
          <div className="detail-row">
            <span className="detail-label">Time:</span>
            <span className="detail-value">{formatTime(bookingData.time)}</span>
          </div>
          <div className="detail-row">
            <span className="detail-label">Guests:</span>
            <span className="detail-value">{bookingData.guests}</span>
          </div>
          {bookingData.occasion && (
            <div className="detail-row">
              <span className="detail-label">Occasion:</span>
              <span className="detail-value">{bookingData.occasion}</span>
            </div>
          )}
          <div className="detail-row">
            <span className="detail-label">Email:</span>
            <span className="detail-value">{bookingData.email}</span>
          </div>
          <div className="detail-row">
            <span className="detail-label">Phone:</span>
            <span className="detail-value">{bookingData.phone}</span>
          </div>
        </div>

        <p className="email-notice">
          A confirmation email has been sent to <strong>{bookingData.email}</strong>
        </p>

        <button 
          className="home-button"
          onClick={resetBooking}
          aria-label="Return to home page"
        >
          <HomeIcon size={18} aria-hidden="true" /> Return to Home
        </button>
      </div>
    </main>
  );
};


// HOME PAGE COMPONENT

const HomePage = () => (
  <>
    <Hero />
    <Specials />
  </>
);


// FOOTER COMPONENT

const Footer = () => (
  <footer className="footer" role="contentinfo">
    <div className="footer-content">
      <div className="footer-section">
        <h3>Little Lemon</h3>
        <p>Family-owned Mediterranean restaurant</p>
      </div>
      <div className="footer-section">
        <h4>Contact</h4>
        <p>123 Main Street, Chicago, IL</p>
        <p>(312) 555-0100</p>
        <p>info@littlelemon.com</p>
      </div>
      <div className="footer-section">
        <h4>Hours</h4>
        <p>Mon-Fri: 5:00 PM - 11:00 PM</p>
        <p>Sat-Sun: 12:00 PM - 11:00 PM</p>
      </div>
    </div>
    <div className="footer-bottom">
      <p>&copy; 2026 Little Lemon. All rights reserved.</p>
    </div>
  </footer>
);


// MAIN APP COMPONENT

function App() {
  return (
    <BookingProvider>
      <div className="App">
        <Header />
        <AppContent />
        <Footer />
      </div>
    </BookingProvider>
  );
}

// Content router based on current step
const AppContent = () => {
  const { currentStep } = useBooking();

  switch (currentStep) {
    case 'booking':
      return <BookingForm />;
    case 'details':
      return <GuestDetailsForm />;
    case 'confirmation':
      return <Confirmation />;
    default:
      return <HomePage />;
  }
};

export default App;