import '@testing-library/jest-dom';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import ProfileForm from '../../components/ProfileForm';

describe('ProfileForm', () => {
  beforeEach(() => {
    global.fetch = jest.fn(() =>
      Promise.resolve({
        json: () => Promise.resolve({ name: '', email: '', phone: '', address: '' }),
      } as any)
    );
  });

  it('renders all fields with initial data', async () => {
    render(<ProfileForm />);

    const nameInput = await screen.findByLabelText(/name/i);
    const emailInput = await screen.findByLabelText(/email/i);
    const phoneInput = await screen.findByLabelText(/phone/i);
    const addressInput = await screen.findByLabelText(/address/i);

    expect(nameInput).toBeInTheDocument();
    expect(emailInput).toBeInTheDocument();
    expect(phoneInput).toBeInTheDocument();
    expect(addressInput).toBeInTheDocument();
  });

  it('allows editing fields', async () => {
    render(<ProfileForm />);
    const nameInput = await screen.findByLabelText(/name/i);
    fireEvent.change(nameInput, { target: { value: 'Jane Doe' } });
    expect(nameInput).toHaveValue('Jane Doe');
  });
});