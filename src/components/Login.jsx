import React, { useState } from 'react';
import { Link } from 'react-router';
import { AiOutlineMail, AiOutlineLock } from 'react-icons/ai';
import { FaEye, FaRegEyeSlash } from 'react-icons/fa';
import { getAuth, signInWithEmailAndPassword } from "firebase/auth";
import { Bounce, toast } from 'react-toastify';


const Login = () => {
  const [showPassword, setShowPassword] = useState(false);
const [formdata,setFormData]=useState({email:"",password:""})
const auth = getAuth();
const handleSubmit=(e)=>{
e.preventDefault()
   if(!formdata.email||!formdata.password) return alert('all field required')   
    signInWithEmailAndPassword(auth, formdata.email, formdata.password)
  .then((userCredential) => {
    // Signed in 
    console.log(userCredential)
    const user = userCredential.user;
    // ...
        toast.success('🦄 Sucessfully logged in', {
position: "top-right",
autoClose: 5000,
hideProgressBar: false,
closeOnClick: false,
pauseOnHover: true,
draggable: true,
progress: undefined,
theme: "light",
transition: Bounce,
});
formdata.email='';
formdata.password='';
    console.log(user)
  })
  .catch((error) => {
    
    const errorCode = error.code;
    console.log(errorCode)
    const errorMessage = error.message;
    console.log(errorMessage)
    if(errorCode){
        toast.error('🦄 Something went wrong', {
position: "top-right",
autoClose: 5000,
hideProgressBar: false,
closeOnClick: false,
pauseOnHover: true,
draggable: true,
progress: undefined,
theme: "light",
transition: Bounce,
});
    }
  });                                                                                                                                                                                                                        
}
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">
      <div className="bg-white p-10 rounded-2xl shadow-lg w-full max-w-md">
        <h2 className="text-2xl font-bold text-center mb-6">Login</h2>
        <form className="space-y-5" onSubmit={handleSubmit}>
          <div className="relative">
            <AiOutlineMail className="absolute left-3 top-3 text-gray-400" />
            <input onChange={(e)=>setFormData((prev)=>({...prev,email:e.target.value}))}
              type="email"
              placeholder="Email"
              className="w-full pl-10 pr-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400"
            />
          </div>

          <div className="relative">
            <AiOutlineLock className="absolute left-3 top-3 text-gray-400" />
            <input
             onChange={(e)=>setFormData((prev)=>({...prev,password:e.target.value}))}
              type={showPassword ? "text" : "password"}
              placeholder="Password"
              className="w-full pl-10 pr-10 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400"
            />
            <span
              className="absolute right-3 top-3 cursor-pointer text-gray-400"
              onClick={() => setShowPassword(!showPassword)}
            >
              {showPassword ? <FaEye /> : <FaRegEyeSlash />}
            </span>
          </div>

          <button className="w-full bg-blue-500 text-white py-2 rounded-lg hover:bg-blue-600 transition">
            Login
          </button>
        </form>

        <p className="mt-4 text-center text-gray-500">
          Don't have an account?{" "}
          <Link to="/" className="text-blue-500 font-semibold">
            Register
          </Link>
        </p>
      </div>
    </div>
  );
};

export default Login;

