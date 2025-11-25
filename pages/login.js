import { useState } from 'react';
import { useRouter } from 'next/router';
import Head from 'next/head';
import { motion } from 'framer-motion';

export default function Login() {
  const router = useRouter();
  const [formData, setFormData] = useState({ email: '' });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleLogin = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      const res = await fetch('/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData)
      });

      const data = await res.json();

      if (res.ok) {
        // Store token
        localStorage.setItem('token', data.token);
        localStorage.setItem('mentor', JSON.stringify(data.mentor));
        
        // Redirect to dashboard
        router.push('/dashboard');
      } else {
        setError(data.message || 'Login failed');
      }
    } catch (err) {
      setError('Network error. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <Head>
        <title>Login - Nextute</title>
      </Head>

      <div className="min-h-screen flex items-center justify-center p-4 bg-background relative">
        <div className="absolute inset-0 bg-black/40 backdrop-blur-sm -z-10" />
        
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="relative w-full max-w-md bg-white rounded-3xl shadow-2xl hover:shadow-glow-lg transition-shadow duration-300 p-8"
        >
          <div className="text-center mb-8">
            <h1 className="text-4xl font-bold logo-text mb-2">
              Mentor Login
            </h1>
            <p className="text-gray-600">Access your dashboard</p>
          </div>

          {error && (
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              className="mb-4 p-4 bg-red-50 border border-red-200 text-red-700 rounded-2xl"
            >
              {error}
            </motion.div>
          )}

          <form onSubmit={handleLogin} className="space-y-4">
            <div>
              <input
                type="email"
                placeholder="Enter your registered email"
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                required
                className="w-full px-4 py-3 border-2 border-gray-200 rounded-2xl focus:border-nextute-teal focus:outline-none focus:shadow-glow transition-all duration-200"
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full py-3 btn-nextute text-white rounded-2xl font-semibold hover:shadow-glow-lg hover:scale-[1.02] transition-all disabled:opacity-50"
            >
              {loading ? 'Logging in...' : 'Login'}
            </button>
          </form>

          <div className="mt-6 text-center">
            <p className="text-gray-600">
              Don't have an account?{' '}
              <a href="/" className="text-nextute-teal font-semibold hover:underline">
                Register here
              </a>
            </p>
          </div>
        </motion.div>
      </div>
    </>
  );
}
