import { useState, useEffect } from "react"

function TaskForm({ addTask, projects }) {
    const [taskName, setTaskName] = useState("")
    const [priority, setPriority] = useState("Medium")
    const [projectId, setProjectId] = useState(projects?.[0]?.id || "")
    const [assignedUser, setAssignedUser] = useState("")

    const selectedProject = projects?.find(p => p.id === Number(projectId))
    const projectUsers = selectedProject?.users || []

    // Sincronizar el usuario asignado predeterminado cuando cambia el proyecto seleccionado
    useEffect(() => {
        if (selectedProject) {
            setAssignedUser(projectUsers[0] || selectedProject.manager || "Sin asignar")
        } else {
            setAssignedUser("")
        }
    }, [projectId, projects])

    const handleSubmit = (e) => {
        e.preventDefault()
        if (!taskName.trim() || !projectId) return
        
        addTask({
            id: Date.now(),
            name: taskName,
            priority,
            projectId: Number(projectId),
            done: false,
            assignedUser: assignedUser || (selectedProject ? selectedProject.manager : "Sin asignar")
        })

        // Limpiar formulario conservando el proyecto actual
        setTaskName("")
        setPriority("Medium")
    }

    return (
        <form onSubmit={handleSubmit} className="bg-white dark:bg-gray-800 p-6 rounded-2xl shadow-lg h-fit">
            <h2 className="text-xl font-bold mb-5 dark:text-white">Nueva tarea</h2>

            <input
                type="text"
                placeholder="Nombre de tarea"
                value={taskName}
                onChange={e => setTaskName(e.target.value)}
                className="w-full border dark:border-gray-600 dark:bg-gray-700 dark:text-white p-3 rounded-xl mb-4 focus:outline-none focus:ring-2 focus:ring-[#2A9D8F]"
            />

            <label className="text-xs text-gray-500 dark:text-gray-400 mb-1 block pl-1">Proyecto</label>
            <select
                value={projectId}
                onChange={e => setProjectId(e.target.value)}
                className="w-full border dark:border-gray-600 dark:bg-gray-700 dark:text-white p-3 rounded-xl mb-4 focus:outline-none focus:ring-2 focus:ring-[#2A9D8F]"
            >
                <option value="">Selecciona un proyecto</option>
                {projects?.map(p => (
                    <option key={p.id} value={p.id}>{p.name}</option>
                ))}
            </select>

            {projectUsers.length > 0 && (
                <>
                    <label className="text-xs text-gray-500 dark:text-gray-400 mb-1 block pl-1">Asignar a</label>
                    <select
                        value={assignedUser}
                        onChange={e => setAssignedUser(e.target.value)}
                        className="w-full border dark:border-gray-600 dark:bg-gray-700 dark:text-white p-3 rounded-xl mb-4 focus:outline-none focus:ring-2 focus:ring-[#2A9D8F]"
                    >
                        <option value="">Sin asignar</option>
                        {projectUsers.map(user => (
                            <option key={user} value={user}>{user}</option>
                        ))}
                    </select>
                </>
            )}

            <label className="text-xs text-gray-500 dark:text-gray-400 mb-1 block pl-1">Prioridad</label>
            <select
                value={priority}
                onChange={e => setPriority(e.target.value)}
                className="w-full border dark:border-gray-600 dark:bg-gray-700 dark:text-white p-3 rounded-xl mb-4 focus:outline-none focus:ring-2 focus:ring-[#2A9D8F]"
            >
                <option value="High">High</option>
                <option value="Medium">Medium</option>
                <option value="Low">Low</option>
            </select>

            <button type="submit" className="bg-[#2A9D8F] text-white py-3 rounded-xl w-full font-medium hover:bg-[#21867a] transition-colors">
                Agregar tarea
            </button>
        </form>
    )
}

export default TaskForm