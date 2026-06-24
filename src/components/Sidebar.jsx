import { 
Home,
FolderKanban,
CheckSquare,
GitBranch,
BookOpen,
Settings
} from "lucide-react"

import { Link } from "react-router-dom"

function Sidebar(){

const menu=[

{
name:"Dashboard",
icon:<Home size={20}/>,
path:"/"
},

{
name:"Projects",
icon:<FolderKanban size={20}/>,
path:"/projects"
},

{
name:"Tasks",
icon:<CheckSquare size={20}/>,
path:"/tasks"
},
{
name:"Kanban",
icon:<CheckSquare size={20}/>,
path:"/kanban"
},
{
name:"Dependencies",
icon:<GitBranch size={20}/>,
path:"/dependencies"
},

{
name:"Knowledge",
icon:<BookOpen size={20}/>,
path:"/knowledge"
}

]

return(

<div className="w-64 h-screen bg-[var(--dark)] text-white p-6 fixed">

<h1 className="text-2xl font-bold text-[var(--secondary)] mb-10">

Projecta

</h1>

<div className="space-y-3">

{
menu.map((item,index)=>(

<Link
key={index}
to={item.path}
className="flex items-center gap-3 p-3 rounded-xl hover:bg-[var(--primary)] transition"
>

{item.icon}

<span>

{item.name}

</span>

</Link>

))
}

</div>

<div className="absolute bottom-10">

<button className="flex items-center gap-3 p-3 rounded-xl hover:bg-[var(--primary)]">

<Settings size={20}/>

Settings

</button>

</div>

</div>

)

}

export default Sidebar