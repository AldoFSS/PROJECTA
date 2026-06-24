import { useProject } from "../services/ProjectContext"
import ProjectForm from "../components/ProjectForm"

function Projects(){

const {projects,addProject}=useProject()

return(

<div className="p-10 bg-gray-100 min-h-screen">

<h1 className="text-4xl font-bold">

Projects

</h1>

<p className="text-gray-500 mb-8">

Gestión de proyectos

</p>

<div className="grid grid-cols-2 gap-6">

<ProjectForm addProject={addProject}/>

<div
className="bg-white p-6 rounded-2xl shadow-lg"
>

<h2 className="text-xl font-bold mb-5">

Lista de proyectos

</h2>

<div className="space-y-4">

{

projects.map(project=>(

<div
key={project.id}
className="border p-4 rounded-xl"
>

<h3 className="font-bold text-lg">

{project.name}

</h3>

<p>

💻 {project.tech}

</p>

<p>

👤 {project.manager}

</p>

<p className="text-[#2A9D8F]">

● {project.status}

</p>

</div>

))

}

</div>

</div>

</div>

</div>

)

}

export default Projects