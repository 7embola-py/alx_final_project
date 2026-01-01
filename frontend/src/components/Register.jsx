import { useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

const Register = () => {
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');
    const [email, setEmail] = useState('');
    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            await axios.post('http://127.0.0.1:8000/api/auth/register/', {
                username,
                email,
                password
            });
            alert('Registration successful! Please login.');
            navigate('/login');
        } catch (err) {
            console.error(err);
            if (err.response && err.response.data) {
                // Format Django validation errors
                let errorMsg = 'Registration failed:\n';
                const data = err.response.data;
                
                // If data is an object like { username: ["error1"], password: ["error2"] }
                if (typeof data === 'object') {
                    Object.keys(data).forEach(key => {
                        errorMsg += `${key}: ${data[key]}\n`;
                    });
                } else {
                    errorMsg += JSON.stringify(data);
                }
                alert(errorMsg);
            } else {
                alert('Registration failed. Please check your connection.');
            }
        }
    };

    return (
        <div className="flex justify-center items-center h-screen">
            <form onSubmit={handleSubmit} className="bg-gray-800 p-8 rounded shadow-md w-96">
                <h2 className="text-2xl mb-4 text-center">Register</h2>
                <div className="mb-4">
                    <label className="block mb-2">Username</label>
                    <input
                        type="text"
                        value={username}
                        onChange={(e) => setUsername(e.target.value)}
                        className="w-full p-2 rounded bg-gray-700 border border-gray-600 focus:outline-none focus:border-green-500"
                    />
                </div>
                <div className="mb-4">
                    <label className="block mb-2">Email</label>
                    <input
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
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
                <button type="submit" className="w-full bg-green-500 py-2 rounded hover:bg-green-600">Register</button>
            </form>
        </div>
    );
};

export default Register;
