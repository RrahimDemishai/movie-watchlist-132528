import { useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

function LoginPage() {
    const { login } = useAuth()
    const navigate = useNavigate()

    function handleLogin() {
        login('Student')
        navigate('/movies')
    }

    return (
        <div className="flex flex-col items-center justify-center mt-20">
            <h1 className="text-3xl font-bold mb-6">Login</h1>
            <button
                onClick={handleLogin}
                className="bg-blue-600 text-white px-6 py-2 rounded hover:bg-blue-700"
            >
                Login
            </button>
        </div>
    )
}

export default LoginPage