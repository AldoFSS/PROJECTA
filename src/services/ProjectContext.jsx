import { createContext,useContext,useState } from "react"

const ProjectContext=createContext()

export function ProjectProvider({children}){

const [tasks,setTasks]=useState([

{
id:1,
name:"Diseñar Dashboard",
priority:"High"
}

])

const [projects,setProjects]=useState([

{
id:1,
name:"Sistema Inventario",
tech:"React, MySQL",
manager:"Aldo",
status:"Active"
}

])

const addTask=(task)=>{

setTasks(prev=>[...prev,task])

}

const addProject=(project)=>{

setProjects(prev=>[...prev,project])

}

const progress=Math.max(
100-(tasks.length*2),
10
)

return(

<ProjectContext.Provider
value={{
tasks,
addTask,

projects,
addProject,

progress
}}
>

{children}

</ProjectContext.Provider>

)

}

export function useProject(){

return useContext(ProjectContext)

}