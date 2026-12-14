import { useState } from 'react'
import { FaUserCircle } from 'react-icons/fa'
import { useNavigate } from 'react-router-dom'
import { loginAPI } from '../services/allAPIServices'

function Auth() {
  const navigate = useNavigate()
  const [userEmail,setUserEmail] = useState("")
  const [password,setPassword] = useState("")

  //login function   
  const handleLogin = async(e)=>{
    e.preventDefault()
       try {
        if(!userEmail || !password){
            return alert("Enter all the credentials!!")
        }
        const result = await loginAPI({userEmail,password})
        sessionStorage.setItem("token",result.data.token)
        sessionStorage.setItem("user",result.data.user)
        navigate("/home")
       } catch (error) {
         alert(`${error}`)
       }
  }

  return (
    <>
        <div className='bg-teal-500 flex items-center justify-center min-h-screen'>
        <div className='bg-white rounded-3xl w-[90%] max-w-md min-h-96'>
           <div className='flex flex-col items-center p-5'>
              <h1 className='text-5xl text-teal-700'><FaUserCircle /></h1>
              <h1 className='text-3xl py-2 font-semibold'><em>Welcome Back!!</em></h1>
              {/* form */}
              <form onSubmit={handleLogin} className='flex flex-col w-[90%] max-w-md'>
                <label className='py-3 cursor-pointer' htmlFor="email">UserName</label>
                <input value={userEmail} onChange={(e)=>setUserEmail(e.target.value)} id='email' className='rounded-2xl p-2 border-2 border-teal-700' type="email" placeholder='Enter the email'/>
                <label className='py-3 cursor-pointer' htmlFor="password">Password</label>
                <input value={password} onChange={(e)=>setPassword(e.target.value)} id='password' className='rounded-2xl p-2 border-2 border-teal-700' type="password" placeholder='Enter the password' />
                <div className='flex justify-center items-center'>
                    <button type="submit" className='rounded-3xl w-1/2 p-2 my-8 bg-teal-700 hover:bg-teal-800 text-white cursor-pointer'>Login</button>
                </div>
              </form>
           </div>
        </div>
        </div>
    </>
  )
}

export default Auth
