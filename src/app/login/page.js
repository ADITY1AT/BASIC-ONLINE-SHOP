'use client';

import { useState } from 'react';
import { useDispatch } from 'react-redux';
import { useRouter } from 'next/navigation';
import axios from 'axios';
import { Loader2, LogIn, Info } from 'lucide-react';
import toast from 'react-hot-toast';
import { loginStart, loginSuccess, loginFailure } from '@/store/authSlice';

export default function LoginPage() {
    const [username, setUsername] = useState('johnd');
    const [password, setPassword] = useState('m38rmF$');
    const [loading, setLoading] = useState(false);

    const dispatch = useDispatch();
    const router = useRouter();

    const handleLogin = async (e) => {
        e.preventDefault();
        if (!username || !password) {
            toast.error('Please enter both username and password');
            return;
        }

        setLoading(true);
        dispatch(loginStart());

        try {
            const response = await axios.post('/api/users/login', {
                username, // Fallback supported by our backend
                password,
            });

            const token = response.data.token;

            // Setup successful auth
            dispatch(loginSuccess({
                user: { username },
                token,
            }));

            localStorage.setItem('jwtToken', token);

            toast.success('Successfully logged in!');
            router.push('/shop'); // Redirect to shop page

        } catch (error) {
            dispatch(loginFailure());
            toast.error(error.response?.data?.message || 'Invalid credentials');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="flex items-center justify-center min-h-[calc(100vh-4rem)] px-4">
            <div className="w-full max-w-md bg-zinc-900 border border-zinc-800 rounded-2xl shadow-xl overflow-hidden">
                <div className="p-8">
                    <div className="text-center mb-8">
                        <h1 className="text-3xl font-bold text-white mb-2">Welcome Back</h1>
                        <p className="text-zinc-400">Sign in to your TechStore account</p>
                    </div>

                    <form onSubmit={handleLogin} className="space-y-6">
                        <div>
                            <label className="block text-sm font-medium text-zinc-300 mb-2" htmlFor="username">
                                Username
                            </label>
                            <input
                                id="username"
                                type="text"
                                value={username}
                                onChange={(e) => setUsername(e.target.value)}
                                className="w-full px-4 py-3 bg-zinc-950 border border-zinc-800 rounded-lg text-white placeholder-zinc-500 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all"
                                placeholder="Enter your username"
                            />
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-zinc-300 mb-2" htmlFor="password">
                                Password
                            </label>
                            <input
                                id="password"
                                type="password"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                className="w-full px-4 py-3 bg-zinc-950 border border-zinc-800 rounded-lg text-white placeholder-zinc-500 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all"
                                placeholder="Enter your password"
                            />
                        </div>

                        <button
                            type="submit"
                            disabled={loading}
                            className="w-full bg-indigo-600 hover:bg-indigo-500 text-white font-medium py-3 rounded-lg flex items-center justify-center gap-2 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                        >
                            {loading ? (
                                <>
                                    <Loader2 className="w-5 h-5 animate-spin" />
                                    Signing in...
                                </>
                            ) : (
                                <>
                                    <LogIn className="w-5 h-5" />
                                    Sign In
                                </>
                            )}
                        </button>
                    </form>
                </div>

                <div className="bg-zinc-950 px-8 py-6 border-t border-zinc-800">
                    <div className="flex items-start gap-3 text-sm text-zinc-400">
                        <Info className="w-5 h-5 text-indigo-400 shrink-0 mt-0.5" />
                        <div>
                            <p className="font-medium text-zinc-300 mb-1">Test Credentials</p>
                            <p>Username: <code className="text-indigo-400 bg-indigo-400/10 px-1.5 py-0.5 rounded">johnd</code></p>
                            <p>Password: <code className="text-indigo-400 bg-indigo-400/10 px-1.5 py-0.5 rounded">m38rmF$</code></p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
