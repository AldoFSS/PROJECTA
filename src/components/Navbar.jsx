import { Search,Bell,UserCircle } from "lucide-react"

function Navbar(){
    return(
    <div className="bg-white h-20 shadow-md flex justify-between items-center px-8">
        <div className="relative">
            <Search size={18} className="absolute left-3 top-4 text-gray-500" />
            <input type="text" placeholder="Buscar..." className="bg-gray-100 pl-10 pr-4 py-3 rounded-xl outline-none w-80" />
        </div>
        <div className="flex items-center gap-6">
            <div className="relative">
                <Bell size={22} className="cursor-pointer" />
                <span className="absolute -top-2 -right-2 bg-[#E76F51] text-white text-xs w-5 h-5 rounded-full flex items-center justify-center" > 3</span>
            </div>
            <div className="flex items-center gap-2">
                <UserCircle size={35}/>
                <div>
                    <h3 className="font-bold"> Aldo </h3>
                    <p className="text-sm text-gray-500"> Developer </p>

</div>

</div>

</div>

</div>

)

}

export default Navbar