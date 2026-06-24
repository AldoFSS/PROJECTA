import { useState } from "react"
import {
DragDropContext,
Droppable,
Draggable
} from "@hello-pangea/dnd"

function Kanban(){

const [columns,setColumns]=useState({

todo:{
name:"To Do",
items:[
{id:"1",content:"Diseñar Login"},
{id:"2",content:"Configurar Base de datos"}
]
},

progress:{
name:"In Progress",
items:[
{id:"3",content:"Crear Dashboard"}
]
},

done:{
name:"Done",
items:[
{id:"4",content:"Configurar React"}
]
}

})

const onDragEnd=(result)=>{

if(!result.destination) return

const source=columns[result.source.droppableId]
const destination=columns[result.destination.droppableId]

const sourceItems=[...source.items]
const destinationItems=[...destination.items]

const [removed]=sourceItems.splice(
result.source.index,
1
)

destinationItems.splice(
result.destination.index,
0,
removed
)

setColumns({

...columns,

[result.source.droppableId]:{
...source,
items:sourceItems
},

[result.destination.droppableId]:{
...destination,
items:destinationItems
}

})

}

return(

<div className="p-10 bg-gray-100 min-h-screen">

<h1 className="text-4xl font-bold">

Kanban Board

</h1>

<p className="text-gray-500 mb-8">

Organiza tareas por estado

</p>

<DragDropContext onDragEnd={onDragEnd}>

<div className="grid grid-cols-3 gap-6">

{Object.entries(columns).map(
([id,column])=>(

<Droppable
droppableId={id}
key={id}
>

{(provided)=>(

<div
ref={provided.innerRef}
{...provided.droppableProps}
className="bg-white rounded-2xl p-5 shadow-lg min-h-[500px]"
>

<h2 className="font-bold text-xl mb-5">

{column.name}

</h2>

{column.items.map(
(item,index)=>(

<Draggable
key={item.id}
draggableId={item.id}
index={index}
>

{(provided)=>(

<div
ref={provided.innerRef}
{...provided.draggableProps}
{...provided.dragHandleProps}
className="bg-[#2A9D8F] text-white p-4 rounded-xl mb-4"
>

{item.content}

</div>

)}

</Draggable>

)

)}

{provided.placeholder}

</div>

)}

</Droppable>

)

)}

</div>

</DragDropContext>

</div>

)

}

export default Kanban