'use client';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { register } from '../../Services/auth-service';
import { User } from 'next-auth';
import {toast} from 'sonner'
export default function registrationPage() {
    const [Username,setUsername ]=useState('');
    const [Password,setPassword ]=useState('');
    const [Email,setEmail ]=useState('');
    const [ProfileImage,setProfilePic ]=useState<File | null>(null);
    const [Role,setRole ]=useState<Role>('USER')
    const [error,setError ]=useState('');
    const [loading,setLoading ]=useState(false);
    const router = useRouter();
    type Role = 'ADMIN' | 'USER' | 'MANAGER';
    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setError('');
        setLoading(true);
        try{
            const formData = new FormData();
            formData.append('Username', Username);
            formData.append('Email', Email);
            formData.append('Password', Password);
            formData.append('Role', Role);
            if (ProfileImage) {
              formData.append('ProfileImage', ProfileImage);
            }
            var NewUser =  await register(formData)
            toast.success("Login Sucessfully")
        if(NewUser != null)
        {
            router.push('/login')
        }
        }catch (err: any) {
            setError(err.message || 'Registration failed');
        } finally {
            setLoading(false);
        }
    };
    const handleSignIn =()=>{
        router.push('/login')
    }
    return (
            <div style={{maxWidth:'400px',margin:'100px auto '}}>
                <h1>Login</h1>
                {error &&<p style={{color:'red'}}>{error}</p>}
                <form onSubmit={handleSubmit}>
                <input type='text' placeholder='Enter UserName' onChange={(e)=>setUsername(e.target.value)}  style={{ width: '100%', padding: '8px', margin: '8px 0' }}>
                </input>
                <input type='password' placeholder='Enter password' onChange={(e)=>setPassword(e.target.value)}  style={{ width: '100%', padding: '8px', margin: '8px 0' }}>
                </input>
                <input type='email' placeholder='Enter UserName' onChange={(e)=>setEmail(e.target.value)}  style={{ width: '100%', padding: '8px', margin: '8px 0' }}>
                </input>
                <input type='file' placeholder='Select ProfilePic' onChange={(e)=>setProfilePic(e.target.files?.[0] || null)}  style={{ width: '100%', padding: '8px', margin: '8px 0' }}>
                </input>
                <select onChange={(e)=>setRole(e.target.value as Role)} style={{ width: '100%', padding: '8px', margin: '8px 0' }}>
                    <option value="Admin" selected>Admin</option>
                    <option value="User" selected>User</option>
                    <option value="Manager" selected>Manager</option>
                </select>
                <button type='submit'  disabled={loading} className="w-full py-2.5 px-4 bg-blue-600 text-white border-none">{loading ? 'Logging in...' : 'Register'}</button>
                <br></br>
                <button type='button' onClick={handleSignIn}   className="w-full py-2.5 px-4 mt-2 bg-gray-600 text-white">Sign in </button>
                </form>

            </div>
    );
}
