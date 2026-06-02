import { Button, TextField } from '@mui/material'
import React from 'react'

const Signup = () => {
  return (
    <div align="center">
      <h2>Signup</h2>

      <TextField label="Name" variant="outlined" /><br /><br />

      <TextField label="Age" variant="outlined" /><br /><br />

      <TextField label="City" variant="outlined" /><br /><br />

      <TextField
        label="Password"
        type="password"
        variant="outlined"
      /><br /><br />

      <Button variant="contained">
        Signup
      </Button>
    </div>
  )
}

export default Signup