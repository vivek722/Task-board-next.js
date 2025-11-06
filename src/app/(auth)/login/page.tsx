'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { login, createSession,register } from '../../Services/auth-service';
import { LoginRequest } from '../../../types/next-auth';
import { toast } from 'sonner';
import { useAuth } from '../../../context/AuthContext'; 
export default function LoginPage() {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const router = useRouter();
  const { login: loginGlobal } = useAuth();
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
     
      const userData = await login({ username, password });
      
     // await createSession(userData , userData);

      localStorage.setItem('Token',JSON.stringify(userData));
      loginGlobal({ token: userData.token });
      
      router.push('/Deshboard');
      toast.success("Login Sucessfully")
    } catch (err: any) {
      setError(err.message || 'Login failed');
    } finally {
      setLoading(false);
    }
  };
  const  handlesignup=() =>{
    router.push('/register')
  };
  return (
    <div style={{ maxWidth: '400px', margin: '100px auto' }}>
      <h1>Login</h1>
      {error && <p style={{ color: 'red' }}>{error}</p>}
      <form onSubmit={handleSubmit}>
        <input
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          placeholder="Username"
          required
          style={{ width: '100%', padding: '8px', margin: '8px 0' }}
        />
        <input
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          placeholder="Password"
          required
          style={{ width: '100%', padding: '8px', margin: '8px 0' }}
        />
        <button
          type="submit"
          disabled={loading}
          className="w-full py-2.5 px-4 bg-blue-600 text-white border-none"
        >
          {loading ? 'Logging in...' : 'Login'}
        </button>

        <button
        type="button"                
        onClick={handlesignup}       
        className="w-full py-2.5 px-4 mt-2 bg-gray-600 text-white"
      >
        Sign Up
      </button>
      
      </form>
    </div>
  );
}