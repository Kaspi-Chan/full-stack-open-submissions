import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { TextField, Button } from '@mui/material'

const Login = ({ handleLogin, user }) => {
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const navigate = useNavigate()

  const handleSubmit = async (event) => {
    event.preventDefault()

    try {
      await handleLogin(username, password)
      setUsername('')
      setPassword('')
      navigate('/')
    }  catch {
      // handleLogin already shows the error message
    }
  }

  if (user === null) {
    return (
      <div>
        <h2>Log in to application</h2>
        <form role='form' onSubmit={handleSubmit}>
          <div>
            <TextField
              variant="standard"
              label="username"
              value={username}
              onChange={({ target }) => setUsername(target.value)}
            />
          </div>
          <div style={{ marginTop: 5 }}>
            <TextField
              variant="standard"
              label="password"
              type='password'
              value={password}
              onChange={({ target }) => setPassword(target.value)}
            />
          </div>
          <Button type='submit' variant="contained" style={{ marginTop: 10 }}>login</Button>
        </form>
      </div>
    )
  }
}

export default Login