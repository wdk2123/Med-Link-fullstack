'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card } from '@/components/ui/card';
import { authAPI } from '@/lib/api';
import { useAuth } from '@/lib/auth-store';
import { AlertCircle, Eye, EyeOff } from 'lucide-react';

export default function Login() {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const router = useRouter();
  const setAuth = useAuth((state) => state.setAuth);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!username.trim() || !password.trim()) {
      setError('Please enter both username and password.');
      return;
    }

    setError('');
    setLoading(true);

    try {
      const response = await authAPI.login(username.trim(), password.trim());
      const { token, role, username: returnedUsername } = response?.data ?? {};

      if (!token || !role) {
        throw new Error('Authentication response was incomplete.');
      }

      setAuth(token, returnedUsername || username.trim(), role as 'user' | 'pharmacist' | 'admin');

      if (role === 'user') {
        router.push('/patient');
      } else if (role === 'pharmacist') {
        router.push('/pharmacist');
      } else if (role === 'admin') {
        router.push('/admin');
      }
    } catch (err: any) {
      const message = err?.response?.data?.message || err?.message || 'Login failed. Please try again.';
      setError(message);
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-white flex items-center justify-center p-4">
      {/* Left side - Branding and features */}
      <div className="hidden lg:flex flex-col justify-center w-1/2 pr-12">
        <div className="mb-12">
          <div className="flex items-center gap-3 mb-4">
            <img 
              src="/medlink-logo.png" 
              alt="Med-Link Logo" 
              width={50}
              height={50}
              className="rounded-lg"
            />
            <h1 className="text-4xl font-bold text-gray-900">Med-Link</h1>
          </div>
          <p className="text-xl text-gray-600 font-medium">Find & Reserve Medicines</p>
          <p className="text-gray-500 mt-2">Connect with pharmacies near you instantly</p>
        </div>

        <div className="space-y-6">
          <div className="flex gap-4">
            <div className="w-1 bg-blue-500 rounded-full"></div>
            <div>
              <h3 className="font-semibold text-gray-900 mb-1">Fast Medicine Search</h3>
              <p className="text-gray-600 text-sm">Search for medicines across all nearby pharmacies</p>
            </div>
          </div>
          <div className="flex gap-4">
            <div className="w-1 bg-green-500 rounded-full"></div>
            <div>
              <h3 className="font-semibold text-gray-900 mb-1">Easy Reservations</h3>
              <p className="text-gray-600 text-sm">Reserve your medicines and get confirmation instantly</p>
            </div>
          </div>
          <div className="flex gap-4">
            <div className="w-1 bg-blue-500 rounded-full"></div>
            <div>
              <h3 className="font-semibold text-gray-900 mb-1">Pharmacy Management</h3>
              <p className="text-gray-600 text-sm">Manage your pharmacy inventory efficiently</p>
            </div>
          </div>
        </div>
      </div>

      {/* Right side - Login form */}
      <div className="w-full lg:w-1/2 max-w-sm">
        <Card className="border-0 shadow-2xl bg-white">
          <div className="p-8 sm:p-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-2">Welcome Back</h2>
            <p className="text-gray-600 mb-8">Sign in to your Med-Link account</p>

            <form onSubmit={handleLogin} className="space-y-5">
              {error && (
                <div className="flex items-center gap-3 p-4 bg-red-50 border border-red-200 rounded-xl">
                  <AlertCircle size={18} className="text-red-600 flex-shrink-0" />
                  <span className="text-sm text-red-700">{error}</span>
                </div>
              )}

              <div>
                <label className="block text-sm font-semibold text-gray-900 mb-3">
                  Username
                </label>
                <Input
                  type="text"
                  placeholder="Enter your username"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  disabled={loading}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white text-gray-900 placeholder-gray-400"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-900 mb-3">
                  Password
                </label>
                <div className="relative">
                  <Input
                    type={showPassword ? 'text' : 'password'}
                    placeholder="Enter your password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    disabled={loading}
                    className="w-full px-4 py-3 pr-12 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white text-gray-900 placeholder-gray-400"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 hover:text-gray-700 transition-colors"
                    disabled={loading}
                  >
                    {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
                  </button>
                </div>
              </div>

              <Button
                type="submit"
                disabled={loading || !username || !password}
                className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 px-4 rounded-lg transition-colors duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {loading ? (
                  <span className="flex items-center justify-center gap-2">
                    <svg className="w-4 h-4 animate-spin" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                    </svg>
                    Logging in...
                  </span>
                ) : (
                  'Login'
                )}
              </Button>
            </form>

            <div className="mt-8 text-center">
              <p className="text-gray-600">
                Don&apos;t have an account?{' '}
                <button
                  onClick={() => router.push('/register')}
                  className="text-blue-600 hover:text-blue-700 font-semibold transition-colors"
                >
                  Register here
                </button>
              </p>
            </div>

            <div className="mt-8 pt-8 border-t border-gray-200">
              <p className="text-xs text-gray-500 text-center">Demo credentials: Use any username/password to test</p>
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
}
