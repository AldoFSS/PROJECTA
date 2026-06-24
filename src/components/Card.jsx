function Card({title,value,color}){

return(

<div
className={`${color} p-6 rounded-2xl shadow-lg text-white`}
>

<h3 className="text-lg opacity-80">

{title}

</h3>

<h1 className="text-3xl font-bold mt-2">

{value}

</h1>

</div>

)

}

export default Card