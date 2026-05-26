import { Link } from "react-router"

const Register = () => {
  return (
    <div>
    <div className="flex items-center justify-center min-h-screen">
       <div className="bg-white p-8 rounded-lg w-full max-w-md">
          <div className="text-center mb-8">
              <h1 className="text-3xl font-bold text-indigo-600">Create Account</h1>
              <p className="text-gray-600 mt-2">Join Us Today</p>
          </div>

       <form className="space-y-6" action="dashboard.html" method="GET">
      <div>
          {/* ✅ Fix 1: for → htmlFor */}
          <label htmlFor="name" className="block text-sm font-medium text-gray-700">Full Name</label>
          <div className="mt-1 relative rounded-md shadow-sm">
             <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <i className="fas fa-user text-gray-400"></i>
             </div>
             <input id="name" name="name" type="text" className="block w-full pl-10 pr-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-indigo-500 focus:border-indigo-500" placeholder="John Doe"/>
          </div>
      </div>

      <div>
          {/* ✅ Fix 1: for → htmlFor */}
          <label htmlFor="email" className="block text-sm font-medium text-gray-700">Email</label>
          <div className="mt-1 relative rounded-md shadow-sm">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <i className="fas fa-envelope text-gray-400"></i>
              </div>
              {/* ✅ Fix 3: added 'border' class */}
              <input id="email" name="email" type="email" className="block w-full pl-10 pr-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-indigo-500 focus:border-indigo-500" placeholder="john@example.com"/>
          </div>
      </div>

      <div>
          {/* ✅ Fix 1: for → htmlFor */}
          <label htmlFor="password" className="block text-sm font-medium text-gray-700">Password</label>
          <div className="mt-1 relative rounded-md shadow-sm">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <i className="fas fa-lock text-gray-400"></i>
              </div>
              {/* ✅ Fix 3: added 'border' class */}
              <input id="password" name="password" type="password" className="block w-full pl-10 pr-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-indigo-500 focus:border-indigo-500" placeholder="********"/>
          </div>
      </div>

      <div>
          {/* ✅ Fix 1: for → htmlFor */}
          <label htmlFor="confirm-password" className="block text-sm font-medium text-gray-700">Confirm Password</label>
          <div className="mt-1 relative rounded-md shadow-sm">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <i className="fas fa-lock text-gray-400"></i>
              </div>
              {/* ✅ Fix 2: type="confirm-password" → type="password" & Fix 3: added 'border' */}
              <input id="confirm-password" name="confirm-password" type="password" className="block w-full pl-10 pr-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-indigo-500 focus:border-indigo-500" placeholder="********"/>
          </div>
      </div>

    <div className="flex items-center">
         <input id="terms" name="terms" type="checkbox" className="h-4 w-4 text-indigo-600 focus:ring-indigo-500 border-gray-300 rounded"/>
         {/* ✅ Fix 1: for → htmlFor  |  Fix 4: added Privacy Policy text */}
         <label htmlFor="terms" className="ml-2 block text-sm text-gray-700">
              I agree to the <a href="#" className="text-indigo-600 hover:text-indigo-500">Terms</a> and <a href="#" className="text-indigo-600 hover:text-indigo-500">Privacy Policy</a>
         </label>
    </div>

     <div>
         {/* ✅ Fix 5: added button background and text color */}
         <button type="submit" className="w-full flex justify-center py-2 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500">
              Create Account
         </button>
     </div>
</form>

<div className="mt-6">
      <div className="relative">
          <div className="absolute inset-0 flex items-center">
             <div className="w-full border-t border-gray-300"></div>
          </div>
          <div className="relative flex justify-center text-sm">
              <span className="px-2 bg-white text-gray-500">Or Sign Up With</span>
          </div>
      </div>
</div>

<div className="mt-6 text-center">
  <p className="text-sm text-gray-600">
     Already have an Account?
    <Link to="/" className="font-medium text-indigo-600 hover:text-indigo-500"> Sign In</Link>
  </p>
</div>

       </div>
    </div>
    </div>
  )
}

export default Register