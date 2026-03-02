import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import '@testing-library/jest-dom';
import App, { BookingForm, BookingProvider, useBooking } from './App';

// Mock lucide-react icons
jest.mock('lucide-react', () => ({
  Calendar: () => <div data-testid="calendar-icon" />,
  Clock: () => <div data-testid="clock-icon" />,
  Users: () => <div data-testid="users-icon" />,
  Mail: () => <div data-testid="mail-icon" />,
  Phone: () => <div data-testid="phone-icon" />,
  User: () => <div data-testid="user-icon" />,
  CheckCircle: () => <div data-testid="check-circle-icon" />,
  Home: () => <div data-testid="home-icon" />
}));

// Helper function to render components with BookingProvider
const renderWithProvider = (component) => {
  return render(
    <BookingProvider>
      {component}
    </BookingProvider>
  );
};

describe('Little Lemon Booking System', () => {
  
 
  // TEST SUITE 1: App Component Rendering
 
  describe('App Component', () => {
    test('renders the header with logo', () => {
      render(<App />);
      const logo = screen.getByText(/Little Lemon/i);
      expect(logo).toBeInTheDocument();
    });

    test('renders navigation links', () => {
      render(<App />);
      expect(screen.getByText('Home')).toBeInTheDocument();
      expect(screen.getByText('About')).toBeInTheDocument();
      expect(screen.getByText('Menu')).toBeInTheDocument();
      expect(screen.getByText('Reservations')).toBeInTheDocument();
    });

    test('renders the hero section', () => {
      render(<App />);
      expect(screen.getByText('Chicago')).toBeInTheDocument();
      expect(screen.getByText(/family owned Mediterranean restaurant/i)).toBeInTheDocument();
    });

    test('renders the Reserve a Table button', () => {
      render(<App />);
      const button = screen.getByRole('button', { name: /Reserve a table at Little Lemon/i });
      expect(button).toBeInTheDocument();
    });

    test('renders the specials section', () => {
      render(<App />);
      expect(screen.getByText(/This Week's Specials/i)).toBeInTheDocument();
      expect(screen.getByText('Greek Salad')).toBeInTheDocument();
      expect(screen.getByText('Bruschetta')).toBeInTheDocument();
      expect(screen.getByText('Lemon Dessert')).toBeInTheDocument();
    });

    test('renders the footer', () => {
      render(<App />);
      expect(screen.getByText(/Family-owned Mediterranean restaurant/i)).toBeInTheDocument();
    });
  });

 
  // TEST SUITE 2: BookingForm Component
 
  describe('BookingForm Component', () => {
    test('renders all form fields', () => {
      renderWithProvider(<BookingForm />);
      
      expect(screen.getByLabelText(/Date/i)).toBeInTheDocument();
      expect(screen.getByLabelText(/Time/i)).toBeInTheDocument();
      expect(screen.getByLabelText(/Number of Guests/i)).toBeInTheDocument();
      expect(screen.getByLabelText(/Occasion/i)).toBeInTheDocument();
    });

    test('renders the submit button', () => {
      renderWithProvider(<BookingForm />);
      const submitButton = screen.getByRole('button', { name: /Continue to guest details/i });
      expect(submitButton).toBeInTheDocument();
    });

    test('displays validation error when date is empty', async () => {
      renderWithProvider(<BookingForm />);
      
      const submitButton = screen.getByRole('button', { name: /Continue to guest details/i });
      fireEvent.click(submitButton);
      
      await waitFor(() => {
        expect(screen.getByText('Please select a date')).toBeInTheDocument();
      });
    });

    test('displays validation error when time is empty', async () => {
      renderWithProvider(<BookingForm />);
      
      const submitButton = screen.getByRole('button', { name: /Continue to guest details/i });
      fireEvent.click(submitButton);
      
      await waitFor(() => {
        expect(screen.getByText('Please select a time')).toBeInTheDocument();
      });
    });

    test('allows user to input date', () => {
      renderWithProvider(<BookingForm />);
      
      const dateInput = screen.getByLabelText(/Date/i);
      fireEvent.change(dateInput, { target: { value: '2026-12-25' } });
      
      expect(dateInput.value).toBe('2026-12-25');
    });

    test('allows user to select time from dropdown', () => {
      renderWithProvider(<BookingForm />);
      
      const timeSelect = screen.getByLabelText(/Time/i);
      fireEvent.change(timeSelect, { target: { value: '19:00' } });
      
      expect(timeSelect.value).toBe('19:00');
    });

    test('allows user to change number of guests', () => {
      renderWithProvider(<BookingForm />);
      
      const guestsInput = screen.getByLabelText(/Number of Guests/i);
      fireEvent.change(guestsInput, { target: { value: '4' } });
      
      expect(guestsInput.value).toBe('4');
    });

    test('validates that guests must be between 1 and 10', async () => {
      renderWithProvider(<BookingForm />);
      
      const guestsInput = screen.getByLabelText(/Number of Guests/i);
      fireEvent.change(guestsInput, { target: { value: '15' } });
      
      const submitButton = screen.getByRole('button', { name: /Continue to guest details/i });
      fireEvent.click(submitButton);
      
      await waitFor(() => {
        expect(screen.getByText('Number of guests must be between 1 and 10')).toBeInTheDocument();
      });
    });

    test('error message disappears when user corrects input', async () => {
      renderWithProvider(<BookingForm />);
      
      const submitButton = screen.getByRole('button', { name: /Continue to guest details/i });
      fireEvent.click(submitButton);
      
      await waitFor(() => {
        expect(screen.getByText('Please select a date')).toBeInTheDocument();
      });
      
      const dateInput = screen.getByLabelText(/Date/i);
      fireEvent.change(dateInput, { target: { value: '2026-12-25' } });
      
      await waitFor(() => {
        expect(screen.queryByText('Please select a date')).not.toBeInTheDocument();
      });
    });
  });

 
  // TEST SUITE 3: Form Accessibility
 
  describe('Accessibility Features', () => {
    test('all form fields have proper labels', () => {
      renderWithProvider(<BookingForm />);
      
      expect(screen.getByLabelText(/Date/i)).toBeInTheDocument();
      expect(screen.getByLabelText(/Time/i)).toBeInTheDocument();
      expect(screen.getByLabelText(/Number of Guests/i)).toBeInTheDocument();
      expect(screen.getByLabelText(/Occasion/i)).toBeInTheDocument();
    });

    test('required fields are marked with aria-required', () => {
      renderWithProvider(<BookingForm />);
      
      const dateInput = screen.getByLabelText(/Date/i);
      const timeSelect = screen.getByLabelText(/Time/i);
      const guestsInput = screen.getByLabelText(/Number of Guests/i);
      
      expect(dateInput).toHaveAttribute('aria-required', 'true');
      expect(timeSelect).toHaveAttribute('aria-required', 'true');
      expect(guestsInput).toHaveAttribute('aria-required', 'true');
    });

    test('invalid fields have aria-invalid attribute', async () => {
      renderWithProvider(<BookingForm />);
      
      const submitButton = screen.getByRole('button', { name: /Continue to guest details/i });
      fireEvent.click(submitButton);
      
      await waitFor(() => {
        const dateInput = screen.getByLabelText(/Date/i);
        expect(dateInput).toHaveAttribute('aria-invalid', 'true');
      });
    });

    test('error messages have role="alert"', async () => {
      renderWithProvider(<BookingForm />);
      
      const submitButton = screen.getByRole('button', { name: /Continue to guest details/i });
      fireEvent.click(submitButton);
      
      await waitFor(() => {
        const alerts = screen.getAllByRole('alert');
        expect(alerts.length).toBeGreaterThan(0);
      });
    });

    test('buttons have descriptive aria-labels', () => {
      renderWithProvider(<BookingForm />);
      
      const submitButton = screen.getByRole('button', { name: /Continue to guest details/i });
      expect(submitButton).toHaveAttribute('aria-label');
    });
  });

 
  // TEST SUITE 4: Form Validation Edge Cases
 
  describe('Edge Cases and Validation', () => {
    test('prevents selecting a past date', async () => {
      renderWithProvider(<BookingForm />);
      
      const dateInput = screen.getByLabelText(/Date/i);
      const pastDate = '2020-01-01';
      fireEvent.change(dateInput, { target: { value: pastDate } });
      
      const submitButton = screen.getByRole('button', { name: /Continue to guest details/i });
      fireEvent.click(submitButton);
      
      await waitFor(() => {
        expect(screen.getByText('Please select a future date')).toBeInTheDocument();
      });
    });

    test('accepts valid form data', async () => {
      const TestWrapper = () => {
        const { currentStep } = useBooking();
        return (
          <div>
            <BookingForm />
            <div data-testid="current-step">{currentStep}</div>
          </div>
        );
      };

      renderWithProvider(<TestWrapper />);
      
      // Fill in all required fields
      const futureDate = new Date();
      futureDate.setDate(futureDate.getDate() + 7);
      const dateString = futureDate.toISOString().split('T')[0];
      
      const dateInput = screen.getByLabelText(/Date/i);
      fireEvent.change(dateInput, { target: { value: dateString } });
      
      const timeSelect = screen.getByLabelText(/Time/i);
      fireEvent.change(timeSelect, { target: { value: '19:00' } });
      
      const guestsInput = screen.getByLabelText(/Number of Guests/i);
      fireEvent.change(guestsInput, { target: { value: '4' } });
      
      const submitButton = screen.getByRole('button', { name: /Continue to guest details/i });
      fireEvent.click(submitButton);
      
      await waitFor(() => {
        const stepIndicator = screen.getByTestId('current-step');
        expect(stepIndicator).toHaveTextContent('details');
      });
    });

    test('handles minimum guest count (1)', () => {
      renderWithProvider(<BookingForm />);
      
      const guestsInput = screen.getByLabelText(/Number of Guests/i);
      fireEvent.change(guestsInput, { target: { value: '1' } });
      
      expect(guestsInput.value).toBe('1');
    });

    test('handles maximum guest count (10)', () => {
      renderWithProvider(<BookingForm />);
      
      const guestsInput = screen.getByLabelText(/Number of Guests/i);
      fireEvent.change(guestsInput, { target: { value: '10' } });
      
      expect(guestsInput.value).toBe('10');
    });

    test('occasion field is optional', async () => {
      const TestWrapper = () => {
        const { currentStep } = useBooking();
        return (
          <div>
            <BookingForm />
            <div data-testid="current-step">{currentStep}</div>
          </div>
        );
      };

      renderWithProvider(<TestWrapper />);
      
      // Fill only required fields (leave occasion empty)
      const futureDate = new Date();
      futureDate.setDate(futureDate.getDate() + 7);
      const dateString = futureDate.toISOString().split('T')[0];
      
      fireEvent.change(screen.getByLabelText(/Date/i), { target: { value: dateString } });
      fireEvent.change(screen.getByLabelText(/Time/i), { target: { value: '19:00' } });
      fireEvent.change(screen.getByLabelText(/Number of Guests/i), { target: { value: '2' } });
      
      const submitButton = screen.getByRole('button', { name: /Continue to guest details/i });
      fireEvent.click(submitButton);
      
      // Should proceed without occasion being filled
      await waitFor(() => {
        const stepIndicator = screen.getByTestId('current-step');
        expect(stepIndicator).toHaveTextContent('details');
      });
    });
  });

 
  // TEST SUITE 5: Context Provider
 
  describe('Booking Context', () => {
    test('throws error when useBooking is used outside provider', () => {
      // Suppress console.error for this test
      const consoleSpy = jest.spyOn(console, 'error').mockImplementation(() => {});
      
      const TestComponent = () => {
        try {
          useBooking();
          return <div>Should not render</div>;
        } catch (error) {
          return <div>Error caught: {error.message}</div>;
        }
      };
      
      render(<TestComponent />);
      expect(screen.getByText(/useBooking must be used within BookingProvider/i)).toBeInTheDocument();
      
      consoleSpy.mockRestore();
    });

    test('provides default booking data', () => {
      const TestComponent = () => {
        const { bookingData } = useBooking();
        return <div data-testid="default-guests">{bookingData.guests}</div>;
      };
      
      renderWithProvider(<TestComponent />);
      
      const guestsDisplay = screen.getByTestId('default-guests');
      expect(guestsDisplay).toHaveTextContent('2');
    });
  });
});