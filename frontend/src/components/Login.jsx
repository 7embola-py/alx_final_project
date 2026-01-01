import { useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

const Login = () => {
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');
    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            const res = await axios.post('http://127.0.0.1:8000/api/auth/login/', {
                username,
                password
            });
            localStorage.setItem('token', res.data.token);
            navigate('/');
        } catch (err) {
            console.error(err);
            if (err.response && err.response.data) {
                let errorMsg = 'Login failed:\n';
                const data = err.response.data;
                
                if (typeof data === 'object') {
                    Object.keys(data).forEach(key => {
                        errorMsg += `${key}: ${data[key]}\n`;
                    });
                } else {
                    errorMsg += JSON.stringify(data);
                }
                alert(errorMsg);
            } else {
                alert('Login failed. Please check your connection.');
            }
        }
    };

    return (
        <div className="flex justify-center items-center h-screen">
            <form onSubmit={handleSubmit} className="bg-gray-800 p-8 rounded shadow-md w-96">
                <h2 className="text-2xl mb-4 text-center">Login</h2>
                <div className="mb-4">
                    <label className="block mb-2">Username</label>
                    <input
                        type="text"
                        value={username}
                        onChange={(e) => setUsername(e.target.value)}
                        className="w-full p-2 rounded bg-gray-700 border border-gray-600 focus:outline-none focus:border-green-500"
                    />
                </div>
                <div className="mb-6">
                    <label className="block mb-2">Password</label>
                    <input
                        type="password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        className="w-full p-2 rounded bg-gray-700 border border-gray-600 focus:outline-none focus:border-green-500"
                    />
                </div>
                <button type="submit" className="w-full bg-green-500 py-2 rounded hover:bg-green-600">Login</button>
            </form>
        </div>
    );
};

export default Login;
