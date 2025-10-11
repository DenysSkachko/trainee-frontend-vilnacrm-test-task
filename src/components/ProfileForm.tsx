'use client'

import { Grid, TextField, Button } from '@mui/material';
import { FC, useState } from 'react';

const ProfileForm:FC = () => {
const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    address: '',
  })
const [errors, setErrors] = useState({});
const [loading, setLoading] = useState(true);


const handleChange = () => {

}

const handleSubmit = () => {

}
  return (
    <form onSubmit={handleSubmit} className='profile-form'>
        <h1 className="profile-form-label">Profile Form</h1>
        <Grid container spacing={1}>
            <Grid size={12}>
                <TextField label="Name" value="name" onChange={handleChange} fullWidth/>
            </Grid>
            <Grid size={12}>
                <TextField label="Email" value="email" type="email" onChange={handleChange} fullWidth/>
            </Grid>
            <Grid size={12}>
                <TextField label="Phone" value="phone" onChange={handleChange} fullWidth/>
            </Grid>
            <Grid size={12}>
                <TextField label="Address" value="address" onChange={handleChange} fullWidth/>
            </Grid>
            <Grid size={12}>
                <Button type='submit' variant='contained' fullWidth>
                    Save
                </Button>
            </Grid>
        </Grid>
    </form>
  )
}

export default ProfileForm