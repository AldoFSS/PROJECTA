import { useState } from "react"

function Knowledge(){

const [documentation,setDocumentation]=useState("")

const generateDocumentation=()=>{

const generated=`

Objetivo:
Administrar productos y usuarios.

Tecnologías:
React, MySQL, GitHub

Módulos:
Usuarios, Inventario, Ventas

Descripción:
El sistema permite gestionar procesos del proyecto y centralizar información técnica.

Arquitectura:
Frontend → API → Base de datos

`

setDocumentation(generated)

}

const technologies=[
"React",
"MySQL",
"GitHub",
"Spring Boot"
]

const modules=[
"Usuarios",
"Inventario",
"Ventas",
"Reportes"
]

const onboarding=[
"Conocer proyecto",
"Arquitectura",
"Explorar módulos",
"Levantar proyecto",
"Primera tarea"
]

return(

<div className="p-10 bg-gray-100 min-h-screen">

<h1 className="text-4xl font-bold">

Knowledge Center

</h1>

<p className="text-gray-500 mb-8">

Documentación y onboarding

</p>

<div className="bg-white p-6 rounded-2xl shadow-lg">

<h2 className="font-bold text-xl">

Documentación IA

</h2>

<button
onClick={generateDocumentation}
className="bg-[#264653] text-white px-5 py-3 rounded-xl mt-4"
>

Generar documentación IA

</button>

{
documentation && (

<div className="mt-5 bg-gray-100 p-5 rounded-xl whitespace-pre-line">

{documentation}

</div>

)

}

</div>

</div>

)

}

export default Knowledge