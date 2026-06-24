function AlertCard({type,title,message}){

const colors={

danger:"bg-[#E76F51]",
warning:"bg-[#F4A261]",
success:"bg-[#2A9D8F]"

}

return(

<div className={`${colors[type]} p-5 rounded-2xl text-white shadow-lg`}>

<h3 className="font-bold text-lg">

{title}

</h3>

<p className="mt-2">

{message}

</p>

</div>

)

}

export default AlertCard