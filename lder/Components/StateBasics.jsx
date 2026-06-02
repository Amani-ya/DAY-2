import { Button, TextField } from '@mui/material'
import React, { useState } from 'react'

const StateBasics = () => {

  const [name, setName] = useState("Amaniiii")
  const [inputName, setInputName] = useState("")

  const inputHandler = (e) => {
    setInputName(e.target.value)
  }

  const submitHandler = () => {
    setName(inputName)
  }

  return (
    <div>
      <h1>Welcome {name}</h1>

      <TextField
        label="Enter your name"
        onChange={inputHandler}
      />

      <br /><br />

      <Button
        variant='contained'
        onClick={submitHandler}
      >
        Add Name
      </Button>
    </div>
  )
}

export default StateBasics