'use client';

import { useState, type ChangeEvent, type FormEvent } from 'react';

/**
 * LoginForm provides the UI and logic for user authentication,
 * styled to match the provided design image.
 */
export default function LoginForm() {
  const [email, setEmail] = useState<string>('');
  const [password, setPassword] = useState<string>('');
  const [emailError, setEmailError] = useState<string>('');
  const [passwordError, setPasswordError] = useState<string>('');

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    setEmailError('');
    setPasswordError('');

    let isValid = true;
    if (!email) {
      setEmailError('UMak Email address is required.');
      isValid = false;
    }
    if (!password) {
      setPasswordError('Password is required.');
      isValid = false;
    }
    if (!isValid) return;

    // Mock authentication
    console.log('Logging in with:', { email, password });

    // Redirect to dashboard using standard web APIs
    window.location.href = '/dashboard';
  };

  return (
    <div className="min-h-screen bg-teal-500 flex flex-col font-sans">
      {/* Header Section */}
      <header className="w-full p-6 sm:p-8">
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          <h1 className="text-white text-2xl font-bold">CGCS</h1>
          <nav className="hidden sm:flex items-center space-x-8">
            <a href="#" className="text-white hover:underline">
              Home
            </a>
            <a href="#" className="text-white hover:underline">
              About Us
            </a>
            <a href="#" className="text-white hover:underline">
              Page 3
            </a>
          </nav>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-grow flex items-center justify-center p-4">
        <form
          onSubmit={handleSubmit}
          className="bg-white rounded-3xl shadow-2xl p-8 sm:p-12 w-full max-w-md"
          noValidate
        >
          <h2 className="text-3xl font-bold text-slate-800 mb-2">Log in to your account</h2>
          <p className="text-gray-500 mb-8">
            Enter your credentials to view all insights
          </p>

          <div className="space-y-6">
            <div>
              <label htmlFor="email" className="block text-teal-600 text-sm font-bold mb-2">
                UMak Email address
              </label>
              <input
                id="email"
                type="email"
                value={email}
                onChange={(e: ChangeEvent<HTMLInputElement>) => setEmail(e.target.value)}
                placeholder="Enter your email address"
                className={`w-full px-4 py-3 bg-slate-100 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-500 text-gray-700 placeholder-gray-400 border ${
                  emailError ? 'border-red-500' : 'border-transparent'
                }`}
              />
              {emailError && <p className="mt-1 text-sm text-red-500">{emailError}</p>}
            </div>

            <div>
              <label htmlFor="password" className="block text-teal-600 text-sm font-bold mb-2">
                Password
              </label>
              <input
                id="password"
                type="password"
                value={password}
                onChange={(e: ChangeEvent<HTMLInputElement>) => setPassword(e.target.value)}
                placeholder="Enter your password"
                className={`w-full px-4 py-3 bg-slate-100 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-500 text-gray-700 placeholder-gray-400 border ${
                  passwordError ? 'border-red-500' : 'border-transparent'
                }`}
              />
              {passwordError && <p className="mt-1 text-sm text-red-500">{passwordError}</p>}
            </div>

            <button
              type="submit"
              className="w-full bg-slate-800 hover:bg-slate-900 text-white font-bold py-4 px-4 rounded-full transition-colors duration-300 mt-4"
            >
              Log In
            </button>
          </div>
        </form>
      </main>
    </div>
  );
}

