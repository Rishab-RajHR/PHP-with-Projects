
const Profile = () => {
  return (
    <div>
       {/* Sidebar */}
<div className="bg-indigo-700 text-white w-64 fixed h-full px-4 py-8">
         <div className="flex items-center space-x-2 px-4 mb-10">
            <i className="fas fa-rocket text-2xl"></i>
            <span className="text-xl font-bold">Dashboard</span>
</div>

<nav>
    <div className="space-y-2">
        <a href="dashboard.html" className="flex items-center space-x-3 px-4 py-3 rounded-lg bg-indigo-800">
          <i className="fas fa-user"></i>
          <span>Profile</span>
        </a>
        <a href="index.html" className="flex items-center space-x-3 px-4 py-3 rounded-lg hover:bg-indigo-800">
           <i className="fas fa-sign-out-alt"></i>
           <span className="">Logout</span>
        </a>
    </div>
</nav>

<div className="absolute bottom-0 left-0 right-0 p-4">
    <div className="flex items-center space-x-3 px-4 py-3 rounded-lg bg-indigo-800">
        <div className="w-8 h-8 rounded-full bg-indigo-500 flex items-center justify-center">
            <i className="fas fa-user text-sm"></i>
        </div>
        <div>
            <p className="text-sm font-medium">John Doe</p>
            <p className="text-xs text-indigo-200">john@example.com</p>
        </div>
    </div>
</div>
</div>


{/* Main Content */}


    </div>
  )
}

export default Profile