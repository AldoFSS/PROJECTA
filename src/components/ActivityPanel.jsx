import {
CheckCircle,
User,
FileText,
AlertTriangle
} from "lucide-react"

function ActivityPanel(){

const activities=[

{
icon:CheckCircle,
text:'Se completó la tarea "Corrección login"',
time:"Hace 1 hora",
bg:"bg-green-100"
},

{
icon:User,
text:'Asignaste "Diseño API" a Ana',
time:"Hace 3 horas",
bg:"bg-orange-100"
},

{
icon:FileText,
text:"Se actualizó la documentación",
time:"Hace 5 horas",
bg:"bg-yellow-100"
},

{
icon:AlertTriangle,
text:"Nueva dependencia crítica detectada",
time:"Hace 7 horas",
bg:"bg-red-100"
}

]

return(

<div className="bg-white rounded-3xl p-6 shadow-sm border h-full">

<div className="flex justify-between mb-6">

<h2 className="text-2xl font-bold">

Actividad reciente

</h2>

<button className="text-[#2A9D8F]">

Ver todo

</button>

</div>

<div className="space-y-5">

{
activities.map((activity,index)=>{

const Icon=activity.icon

return(

<div
key={index}
className="flex gap-4 items-start"
>

<div
className={`${activity.bg}
w-12 h-12 rounded-full
flex items-center justify-center`}
>

<Icon size={20}/>

</div>

<div>

<p className="font-medium">

{activity.text}

</p>

<p className="text-sm text-gray-400">

{activity.time}

</p>

</div>

</div>

)

})
}

</div>

</div>

)

}

export default ActivityPanel