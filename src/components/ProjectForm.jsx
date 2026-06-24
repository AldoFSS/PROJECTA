import { useState } from "react"

function ProjectForm({addProject}){

const [name,setName]=useState("")
const [tech,setTech]=useState("")
const [manager,setManager]=useState("")

const handleSubmit=(e)=>{

e.preventDefault()

if(!name || !tech || !manager) return

addProject({

id:Date.now(),
name,
tech,
manager,
status:"Active"

})

setName("")
setTech("")
setManager("")

}

return(

<form
onSubmit={handleSubmit}
className="bg-white p-6 rounded-2xl shadow-lg"
>

<h2 className="text-xl font-bold mb-5">

Nuevo Proyecto

</h2>

<input
type="text"
placeholder="Nombre del proyecto"
value={name}
onChange={(e)=>setName(e.target.value)}
className="w-full border p-3 rounded-xl mb-4"
/>

<input
type="text"
placeholder="Tecnologías"
value={tech}
onChange={(e)=>setTech(e.target.value)}
className="w-full border p-3 rounded-xl mb-4"
/>

<input
type="text"
placeholder="Responsable"
value={manager}
onChange={(e)=>setManager(e.target.value)}
className="w-full border p-3 rounded-xl mb-4"
/>

<button
className="bg-[#2A9D8F] text-white w-full py-3 rounded-xl"
>

Crear proyecto

</button>

</form>

)

}

export default ProjectForm