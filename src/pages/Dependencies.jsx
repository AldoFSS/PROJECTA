import ReactFlow from 'reactflow'
import 'reactflow/dist/style.css'

function Dependencies(){

const nodes=[

{
id:'1',
position:{x:250,y:50},
data:{label:'Database'}
},

{
id:'2',
position:{x:250,y:200},
data:{label:'API'}
},

{
id:'3',
position:{x:250,y:350},
data:{label:'Frontend'}
}

]

const edges=[

{
id:'e1-2',
source:'1',
target:'2',
animated:true
},

{
id:'e2-3',
source:'2',
target:'3',
animated:true
}

]

return(

<div className="p-10 bg-gray-100 min-h-screen">

<h1 className="text-4xl font-bold">

Dependencies

</h1>

<p className="text-gray-500 mb-6">

Visualiza relaciones y bloqueos entre módulos

</p>

<div className="bg-white h-[600px] rounded-2xl shadow-lg overflow-hidden">

<ReactFlow
nodes={nodes}
edges={edges}
fitView
/>

</div>

<div className="mt-6 bg-[#E76F51] p-5 rounded-xl text-white">

<h3 className="font-bold">

⚠ Riesgo detectado

</h3>

<p>

API retrasada → Frontend podría verse afectado

</p>

</div>

</div>

)

}

export default Dependencies