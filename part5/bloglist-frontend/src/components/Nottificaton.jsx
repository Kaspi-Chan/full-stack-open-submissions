import { Alert } from '@mui/material'
import CheckIcon from '@mui/icons-material/Check'
import '../index.css'

const Nottificaton = ({ message, isError }) => {
  if (message === null) return null

  return (
    <Alert
      severity={`${isError === true ? 'error' : 'success'}`}
      style={{ marginTop: 10, marginBottom: 10 }}>
      {message}
    </Alert>

  )
}

export default Nottificaton