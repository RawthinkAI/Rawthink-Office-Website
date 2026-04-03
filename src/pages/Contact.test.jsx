import { describe, it, expect, vi, beforeEach } from 'vitest';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import Contact from './Contact';

// Mock fetch globally
global.fetch = vi.fn();

describe('Contact Form', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('renders contact form with all required fields', () => {
    render(<Contact />);

    expect(screen.getByLabelText(/full name/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/email address/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/company\/organization/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/message/i)).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /send message/i })).toBeInTheDocument();
  });

  it('shows contact information correctly', () => {
    render(<Contact />);

    expect(screen.getByText('rawthinkofficial.org@gmail.com')).toBeInTheDocument();
    expect(screen.getByText('Location: Global (Remote Work)')).toBeInTheDocument();
    expect(screen.getByText('Response Time: Within 24 hours')).toBeInTheDocument();
  });

  it('shows services list', () => {
    render(<Contact />);

    expect(screen.getByText(/AI Services/)).toBeInTheDocument();
    expect(screen.getByText(/Website Development/)).toBeInTheDocument();
    expect(screen.getByText(/App Design/)).toBeInTheDocument();
  });

  it('validates required fields', async () => {
    const user = userEvent.setup();
    render(<Contact />);

    const submitButton = screen.getByRole('button', { name: /send message/i });
    await user.click(submitButton);

    // HTML5 validation should prevent submission with empty required fields
    expect(global.fetch).not.toHaveBeenCalled();
  });

  it('submits form successfully', async () => {
    const user = userEvent.setup();
    const mockResponse = { ok: true };

    global.fetch.mockResolvedValueOnce(mockResponse);

    render(<Contact />);

    // Fill out the form
    await user.type(screen.getByLabelText(/full name/i), 'John Doe');
    await user.type(screen.getByLabelText(/email address/i), 'john@example.com');
    await user.type(screen.getByLabelText(/company\/organization/i), 'Test Company');
    await user.type(screen.getByLabelText(/message/i), 'This is a test message');

    const submitButton = screen.getByRole('button', { name: /send message/i });
    await user.click(submitButton);

    // Check that fetch was called with correct data
    expect(global.fetch).toHaveBeenCalledWith(
      'https://formspree.io/f/YOUR_FORM_ID_HERE',
      expect.objectContaining({
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          name: 'John Doe',
          email: 'john@example.com',
          company: 'Test Company',
          message: 'This is a test message',
          _subject: 'New Contact Form Message from John Doe',
          _replyto: 'john@example.com',
        }),
      })
    );

    // Wait for success message
    await waitFor(() => {
      expect(screen.getByText('Message sent successfully! We\'ll get back to you soon.')).toBeInTheDocument();
    });
  });

  it('handles form submission error', async () => {
    const user = userEvent.setup();
    const mockError = new Error('Network error');

    global.fetch.mockRejectedValueOnce(mockError);

    render(<Contact />);

    // Fill out the form
    await user.type(screen.getByLabelText(/full name/i), 'John Doe');
    await user.type(screen.getByLabelText(/email address/i), 'john@example.com');
    await user.type(screen.getByLabelText(/message/i), 'This is a test message');

    const submitButton = screen.getByRole('button', { name: /send message/i });
    await user.click(submitButton);

    // Wait for error message
    await waitFor(() => {
      expect(screen.getByText('Failed to send message. Please try again or contact us directly.')).toBeInTheDocument();
    });
  });

  it('shows loading state during submission', async () => {
    const user = userEvent.setup();

    // Mock a slow response
    global.fetch.mockImplementation(() => new Promise(resolve => setTimeout(() => resolve({ ok: true }), 100)));

    render(<Contact />);

    // Fill out the form
    await user.type(screen.getByLabelText(/full name/i), 'John Doe');
    await user.type(screen.getByLabelText(/email address/i), 'john@example.com');
    await user.type(screen.getByLabelText(/message/i), 'This is a test message');

    const submitButton = screen.getByRole('button', { name: /send message/i });
    await user.click(submitButton);

    // Check loading state
    expect(screen.getByText('Sending...')).toBeInTheDocument();
    expect(submitButton).toBeDisabled();

    // Wait for completion
    await waitFor(() => {
      expect(screen.getByText('Message sent successfully! We\'ll get back to you soon.')).toBeInTheDocument();
    });
  });

  it('resets form after successful submission', async () => {
    const user = userEvent.setup();
    global.fetch.mockResolvedValueOnce({ ok: true });

    render(<Contact />);

    const nameInput = screen.getByLabelText(/full name/i);
    const emailInput = screen.getByLabelText(/email address/i);
    const companyInput = screen.getByLabelText(/company\/organization/i);
    const messageInput = screen.getByLabelText(/message/i);

    // Fill out the form
    await user.type(nameInput, 'John Doe');
    await user.type(emailInput, 'john@example.com');
    await user.type(companyInput, 'Test Company');
    await user.type(messageInput, 'This is a test message');

    const submitButton = screen.getByRole('button', { name: /send message/i });
    await user.click(submitButton);

    // Wait for form reset
    await waitFor(() => {
      expect(nameInput.value).toBe('');
      expect(emailInput.value).toBe('');
      expect(companyInput.value).toBe('');
      expect(messageInput.value).toBe('');
    });
  });

  it('handles Formspree server error response', async () => {
    const user = userEvent.setup();
    global.fetch.mockResolvedValueOnce({ ok: false });

    render(<Contact />);

    // Fill out the form
    await user.type(screen.getByLabelText(/full name/i), 'John Doe');
    await user.type(screen.getByLabelText(/email address/i), 'john@example.com');
    await user.type(screen.getByLabelText(/message/i), 'This is a test message');

    const submitButton = screen.getByRole('button', { name: /send message/i });
    await user.click(submitButton);

    // Wait for error message
    await waitFor(() => {
      expect(screen.getByText('Failed to send message. Please try again or contact us directly.')).toBeInTheDocument();
    });
  });
});