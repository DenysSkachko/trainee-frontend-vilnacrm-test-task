'use client';

import { FormErrors, UserData } from '@/types/form.types';
import { Grid, TextField, Button } from '@mui/material';
import { FC, useState, useEffect } from 'react';

const ProfileForm: FC = () => {
  const [formData, setFormData] = useState<UserData>({
    name: '',
    email: '',
    phone: '',
    address: '',
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [loading, setLoading] = useState<boolean>(true);
  const [isSubmitting, setIsSubmitting] = useState<boolean>(false);
  const [message, setMessage] = useState<{ type: 'success' | 'error'; text: string } | null>(null);

  useEffect(() => {
    const fetchUsers = async () => {
      setLoading(true);
      try {
        const res = await fetch('https://jsonplaceholder.typicode.com/users/1');
        if (!res.ok) throw new Error('Failed to fetch users');
        const data = await res.json();
        console.log('data', data);
        setFormData({
          name: data.name || '',
          email: data.email || '',
          phone: data.phone || '',
          address: data.address.street || '',
        });
      } catch (err: any) {
        setMessage({ type: 'error', text: 'Error fetching user data. Please try again later.' });
      } finally {
        setLoading(false);
      }
    };
    fetchUsers();
  }, []);

  const validation = () => {
    const newErrors: FormErrors = {};
    if (!formData.name.trim()) newErrors.name = 'Name is required';
    if (!formData.email.trim()) newErrors.email = 'Email is required';
    else if (!/\S+@\S+\.\S+/.test(formData.email)) newErrors.email = 'Invalid email format';
    if (formData.phone && !/^\+?[\d\s-]{7,15}$/.test(formData.phone))
      newErrors.phone = 'Invalid phone number format';

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    setErrors((prev) => ({ ...prev, [name]: undefined }));
    setMessage(null);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validation()) return;
    setIsSubmitting(true);
    setMessage(null);
    try {
      const res = await fetch('https://jsonplaceholder.typicode.com/users/1', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });

      if (!res.ok) throw new Error('Failed to update user');
      setMessage({ type: 'success', text: 'Profile updated successfully!' });
    } catch (err: any) {
      setMessage({ type: 'error', text: 'Error updating profile. Please try again.' });
    } finally {
      setIsSubmitting(false);
    }
  };

  if (loading) return <p> loading...</p>;

  return (
    <form onSubmit={handleSubmit} className="profile-form">
      <h1 className="profile-form-label">Profile Form</h1>
      <Grid container spacing={1}>
        <Grid size={12}>
          <TextField
            label="Name"
            name="name"
            value={formData.name}
            onChange={handleChange}
            error={!!errors.name}
            helperText={errors.name}
            fullWidth
            required
          />
        </Grid>
        <Grid size={12}>
          <TextField
            label="Email"
            name="email"
            value={formData.email}
            type="email"
            onChange={handleChange}
              error={!!errors.email}
            helperText={errors.email}
            fullWidth
            required
          />
        </Grid>
        <Grid size={12}>
          <TextField
            label="Phone"
            name="phone"
            value={formData.phone}
            onChange={handleChange}
              error={!!errors.phone}
            helperText={errors.phone || 'Optional'}
            fullWidth
          />
        </Grid>
        <Grid size={12}>
          <TextField
            label="Address"
            name="address"
            value={formData.address}
            onChange={handleChange}
            helperText="Optional"
            fullWidth
          />
        </Grid>
        <Grid size={12}>
          <Button type="submit" variant="contained" fullWidth disabled={isSubmitting}>
            Save
          </Button>
        </Grid>
      </Grid>
      {message && (
        <p className={`${message.type === 'error' ? 'message-error' : 'message-success'}`}>
          {message.text}
        </p>
      )}
    </form>
  );
};

export default ProfileForm;
