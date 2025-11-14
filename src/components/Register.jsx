import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router';
import { AiOutlineUser, AiOutlineMail, AiOutlineLock } from 'react-icons/ai';
import { FaEye, FaRegEyeSlash } from 'react-icons/fa';
import { getAuth, createUserWithEmailAndPassword, updateProfile, sendEmailVerification } from "firebase/auth";
import { Bounce, toast } from 'react-toastify';
const Register = () => {
  const navigate=useNavigate()
  const [showPassword, setShowPassword] = useState(false);
const [formdata,setFormData]=useState({email:"",userName:"",password:""})
const auth = getAuth();
const handleSubmit=(e)=>{
e.preventDefault()
if(!formdata.email||!formdata.userName||!formdata.password) return alert('all field required')
  createUserWithEmailAndPassword(auth, formdata.email, formdata.password)
  .then((userCredential) => {
    // Signed up 
    console.log(userCredential)
    const user = userCredential.user;
    console.log(user)
    // ...
    updateProfile(auth.currentUser, {
  displayName: formdata.userName
}).then(() => {
  // Profile updated!
  // ...
  sendEmailVerification(auth.currentUser)
  .then(() => {
    // Email verification sent!
    // ...
    navigate('/login')
    console.log('email verification send')
          toast.info('🦄 OTP SEND to email address', {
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
  });
}).catch((error) => {
  // An error occurred
  // ...
  console.log(error)
});
  })
  .catch((error) => {
    const errorCode = error.code;
    const errorMessage = error.message;
    console.log(errorCode)
    console.log(errorMessage)
    // ..
    if(errorCode == 'auth/email-already-in-use'){
      toast.error('🦄 Email already exist', {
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
        <h2 className="text-2xl font-bold text-center mb-6">Create Account</h2>
        <form className="space-y-5" onSubmit={handleSubmit}>
          <div className="relative">
            <AiOutlineUser className="absolute left-3 top-3 text-gray-400" />
            <input onChange={(e)=>setFormData((prev)=>({...prev,userName:e.target.value}))}
              type="text"
              placeholder="Username"
              className="w-full pl-10 pr-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-green-400"
            />
          </div>

          <div className="relative">
            <AiOutlineMail className="absolute left-3 top-3 text-gray-400" />
            <input
              type="email"
              onChange={(e)=>setFormData((prev)=>({...prev,email:e.target.value}))}
              placeholder="Email"
              className="w-full pl-10 pr-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-green-400"
            />
          </div>

          <div className="relative">
            <AiOutlineLock className="absolute left-3 top-3 text-gray-400" />
            <input
            onChange={(e)=>setFormData((prev)=>({...prev,password:e.target.value}))}
              type={showPassword ? "text" : "password"}
              placeholder="Password"
              className="w-full pl-10 pr-10 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-green-400"
            />
            <span
              className="absolute right-3 top-3 cursor-pointer text-gray-400"
              onClick={() => setShowPassword(!showPassword)}
            >
              {showPassword ? <FaEye /> : <FaRegEyeSlash />}
            </span>
          </div>

          <button className="w-full bg-green-500 text-white py-2 rounded-lg hover:bg-green-600 transition">
            Register
          </button>
        </form>

        <p className="mt-4 text-center text-gray-500">
          Already have an account?{" "}
          <Link to="/login" className="text-green-500 font-semibold">
            Login
          </Link>
        </p>
      </div>
    </div>
  );
};

export default Register;
