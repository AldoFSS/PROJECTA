import { useState } from "react"

function TaskForm({addTask}) {

const [taskName,setTaskName]=useState("")
const [priority,setPriority]=useState("Medium")

const handleSubmit=(e)=>{

e.preventDefault()

if(taskName.trim()==="") return

addTask({

id:Date.now(),
name:taskName,
priority

})

setTaskName("")
setPriority("Medium")

}

return(

<form
onSubmit={handleSubmit}
className="bg-white p-6 rounded-2xl shadow-lg"
>

<h2 className="text-xl font-bold mb-5">

Nueva tarea

</h2>

<input
type="text"
placeholder="Nombre de tarea"
value={taskName}
onChange={(e)=>setTaskName(e.target.value)}
className="w-full border p-3 rounded-xl mb-4"
/>

<select
value={priority}
onChange={(e)=>setPriority(e.target.value)}
className="w-full border p-3 rounded-xl mb-4"
>

<option>High</option>
<option>Medium</option>
<option>Low</option>

</select>

<button
className="bg-[#2A9D8F] text-white px-5 py-3 rounded-xl w-full"
>

Agregar tarea

</button>

</form>

)

}

export default TaskForm