import { useState } from 'react'
import { useNavigate } from 'react-router-dom'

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
            <label>
              username
              <input
                type='text'
                value={username}
                onInput={({ target }) => setUsername(target.value)} />
            </label>
          </div>
          <div>
            <label>
              password
              <input
                type='password'
                value={password}
                onInput={({ target }) => setPassword(target.value)} />
            </label>
          </div>
          <button type='submit'>login</button>
        </form>
      </div>
    )
  }
}

export default Login