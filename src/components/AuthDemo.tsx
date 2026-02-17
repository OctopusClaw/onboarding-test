'use client';

import { useState } from 'react';

export default function AuthDemo() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [user, setUser] = useState<any>(null);
  const [message, setMessage] = useState('');

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    
    try {
      const response = await fetch('/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ username, password })
      });

      const data = await response.json();

      if (response.ok) {
        setIsLoggedIn(true);
        setUser(data.user);
        setMessage('Login successful! 🎉');
        setPassword('');
      } else {
        setMessage(`Login failed: ${data.error}`);
      }
    } catch (error) {
      setMessage('Network error during login');
    }
  };

  const handleLogout = async () => {
    try {
      await fetch('/api/auth/logout', { method: 'POST' });
      setIsLoggedIn(false);
      setUser(null);
      setUsername('');
      setMessage('Logged out successfully');
    } catch (error) {
      setMessage('Logout error');
    }
  };

  const testProtected = async () => {
    try {
      const response = await fetch('/api/protected');
      const data = await response.json();
      
      if (response.ok) {
        setMessage(`Protected data: ${JSON.stringify(data, null, 2)}`);
      } else {
        setMessage(`Access denied: ${data.error}`);
      }
    } catch (error) {
      setMessage('Error accessing protected resource');
    }
  };

  return (
    <div className="max-w-md mx-auto p-6 bg-white rounded-lg shadow-md">
      <h2 className="text-2xl font-bold mb-4 text-gray-800">JWT Auth Demo</h2>
      
      {!isLoggedIn ? (
        <form onSubmit={handleLogin} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700">Username</label>
            <input
              type="text"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md text-black"
              placeholder="Try: admin or user"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700">Password</label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md text-black"
              placeholder="secure_password_2024 or demo_password"
            />
          </div>
          <button
            type="submit"
            className="w-full bg-blue-600 text-white py-2 px-4 rounded-md hover:bg-blue-700"
          >
            Login
          </button>
        </form>
      ) : (
        <div className="space-y-4">
          <div className="p-3 bg-green-100 rounded-md">
            <p className="text-green-800">Welcome, {user?.username}!</p>
            <p className="text-sm text-green-600">Role: {user?.role}</p>
          </div>
          
          <div className="space-y-2">
            <button
              onClick={testProtected}
              className="w-full bg-green-600 text-white py-2 px-4 rounded-md hover:bg-green-700"
            >
              Test Protected Resource
            </button>
            
            <button
              onClick={handleLogout}
              className="w-full bg-red-600 text-white py-2 px-4 rounded-md hover:bg-red-700"
            >
              Logout
            </button>
          </div>
        </div>
      )}
      
      {message && (
        <div className="mt-4 p-3 bg-gray-100 rounded-md">
          <pre className="text-xs text-gray-800 whitespace-pre-wrap">{message}</pre>
        </div>
      )}
      
      <div className="mt-4 text-xs text-gray-500">
        <p>Test credentials:</p>
        <p>• admin / secure_password_2024</p>
        <p>• user / demo_password</p>
      </div>
    </div>
  );
}