'use client';

import { Grid, TextField, Button } from '@mui/material';
import { FC, useState, useEffect } from 'react';

const ProfileForm: FC = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    address: '',
  });
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchUsers = async () => {
      setLoading(true);
      try {
        const res = await fetch('https://jsonplaceholder.typicode.com/users/1');
        if (!res.ok) throw new Error('Failed to fetch users');
        const data = await res.json();
        setFormData({
          name: data.name || '',
          email: data.email || '',
          phone: data.phone || '',
          address: data.adress || '',
        });
      } catch (err: any) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };
    fetchUsers()
  }, []);

  const handleChange = () => {};

  const handleSubmit = () => {};

  if(error) return <p> error! </p>
  if(loading) return <p> loading...</p>

  return (
    <form onSubmit={handleSubmit} className="profile-form">
      <h1 className="profile-form-label">Profile Form</h1>
      <Grid container spacing={1}>
        <Grid size={12}>
          <TextField label="Name" value={formData.name} onChange={handleChange} fullWidth />
        </Grid>
        <Grid size={12}>
          <TextField label="Email" value={formData.email} type="email" onChange={handleChange} fullWidth />
        </Grid>
        <Grid size={12}>
          <TextField label="Phone" value={formData.phone} onChange={handleChange} fullWidth />
        </Grid>
        <Grid size={12}>
          <TextField label="Address" value={formData.address} onChange={handleChange} fullWidth />
        </Grid>
        <Grid size={12}>
          <Button type="submit" variant="contained" fullWidth>
            Save
          </Button>
        </Grid>
      </Grid>
    </form>
  );
};

export default ProfileForm;
