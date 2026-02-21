import { render, screen, fireEvent } from '@testing-library/react';
import LoginForm from '.';

test('renders sign in page', () => {
  render(<LoginForm />);
  const signInText = screen.getByText("Sign in");
  expect(signInText).toBeInTheDocument();
});

// Add more unit test here
test('shows error for invalid email', () => {
  render(<LoginForm />);

  fireEvent.change(screen.getByLabelText(/email address/i), {
    target: { value: 'invalidemail' },
  });
  fireEvent.change(screen.getByLabelText(/password/i), {
    target: { value: 'Valid123!' },
  });
  fireEvent.click(screen.getByRole('button', { name: /sign in/i }));

  expect(screen.getByText(/invalid email/i)).toBeInTheDocument();
});

test('shows error for invalid password', () => {
  render(<LoginForm />);

  fireEvent.change(screen.getByLabelText(/email address/i), {
    target: { value: 'test@example.com' },
  });
  fireEvent.change(screen.getByLabelText(/password/i), {
    target: { value: '123' },
  });
  fireEvent.click(screen.getByRole('button', { name: /sign in/i }));

  expect(screen.getByText(/min 8 char/i)).toBeInTheDocument();
});

test('shows success for valid inputs', async () => {
  render(<LoginForm />);

  fireEvent.change(screen.getByLabelText(/email address/i), {
    target: { value: 'test@example.com' },
  });
  fireEvent.change(screen.getByLabelText(/password/i), {
    target: { value: 'Valid123!' },
  });
  fireEvent.click(screen.getByRole('button', { name: /sign in/i }));

  expect(await screen.findByText(/login successful/i)).toBeInTheDocument();
});