import { ArrowUpRight } from "lucide-react"

function StatCard({
icon:Icon,
title,
value,
subtitle,
color
}){

return(

<div className="bg-white rounded-3xl p-6 shadow-sm border">

<div className="flex justify-between">

<div>

<div className={`${color}
w-14 h-14 rounded-full
flex items-center justify-center`}>

<Icon size={28}/>

</div>

</div>

<ArrowUpRight
className="text-green-600"
/>

</div>

<h3 className="mt-4 text-gray-500">

{title}

</h3>

<h1 className="text-4xl font-bold">

{value}

</h1>

<p className="text-sm text-gray-400">

{subtitle}

</p>

</div>

)

}

export default StatCard