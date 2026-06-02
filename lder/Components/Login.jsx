import { Button, TextField } from '@mui/material'
import React from 'react'

const Login = () => {
  return (
    <div>
        <h3>Login</h3>
        <TextField label="email" variant="outlined" /><br /><br />
        
              <TextField label="Passwoard" variant="outlined" /><br /><br />
        
             <Button variant="contained">Login</Button>
           
     </div>
    
  )
}

export default Login