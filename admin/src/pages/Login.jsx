import React from 'react'
import {assets} from '../assets/assets_admin/assets.js'
import { useState } from 'react'
import { useContext } from 'react'
import { AdminContext } from '../context/AdminContext.jsx'
import axios from 'axios'
import { toast } from 'react-toastify'

const Login = () => {

    const [state,setState] = useState('Admin')

    const {setAToken,backendUrl} = useContext(AdminContext)

    const [email,setEmail] = useState('')
    const [password,setPassword] = useState('')

    const onSubmitHandler = async (e) => {
        e.preventDefault()
        
        try {
            if(state === 'Admin'){

                const {data} = await axios.post(backendUrl + '/api/admin/login',{email,password})
                
                if(data.success){
                    localStorage.setItem('aToken',data.token)
                    setAToken(data.token)
                }else{
                    toast.error(data.message || "Login failed")
                }

            }else{

            }
        } catch (error) {
            const message = error.response?.data?.message || "Invalid credentials"
            toast.error(message)
        }
    }
    
  return (
    <form onSubmit={onSubmitHandler} className='min-h-[80vh] flex items-center'> 
        <div className='flex flex-col gap-3 m-auto items-start p-8 min-w-[340px] sm:min-w-96 border rounded-xl text-[#5E5E5E] text-sm shadow-lg'>
            <p className='text-2xl font-semibold m-auto'><span className='text-primary'> {state} </span> Login</p>
            <div className='w-full'>
                <p>Email</p>
                <input onChange={(e) => setEmail(e.target.value)} value={email} className='border border-[#dadada] rounded w-full p-2 mt-1' type="email" required />
            </div>
            <div className='w-full'>
                <p>Password</p>
                <input onChange={(e) => setPassword(e.target.value)} value={password} className='border border-[#dadada] rounded w-full p-2 mt-1' type="password" required />
            </div>
            <button className='bg-primary text-white w-full py-2 rounded-md text-base'>Login</button>
            {
                state === 'Admin'
                ? <p className='mt-2'>Doctor Login? <span onClick={()=>setState('Doctor')} className='text-primary cursor-pointer underline'>Click here</span></p>
                : <p className='mt-2'>Admin Login? <span onClick={()=>setState('Admin')} className='text-primary cursor-pointer underline'>Click here</span></p>
            }
        </div>
    </form>
  )
}

export default Login