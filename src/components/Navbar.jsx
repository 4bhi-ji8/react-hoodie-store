function Navbar(){
    return (
        <nav className="fixed top-0 left-0 w-full flex justify-between items-center p-5 bg-white shadow-lg ">
        <div className="text-2xl font-bold text-green-600">
            B-Hoodie
        </div>
        <ul className="flex space-x-6">
            <li className="hover:text-green-600 cursor-pointer transition">Home</li>
            <li className="hover:text-green-600 cursor-pointer transition">About</li>
            <li className="hover:text-green-600 cursor-pointer transition">Contact</li>
            <li className="hover:text-green-600 cursor-pointer transition">Cart</li>
        </ul>
        
       </nav> 
    )
}

export default Navbar;