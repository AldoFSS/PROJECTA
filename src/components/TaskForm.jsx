import { useState } from "react"

function TaskForm({ addTask, projects }) {
    const [taskName, setTaskName] = useState("")
    const [priority, setPriority] = useState("Medium")
    const [projectId, setProjectId] = useState(projects?.[0]?.id || "")

    const selectedProject = projects?.find(p => p.id === Number(projectId))

    const handleSubmit = (e) => {
        e.preventDefault()
        if (taskName.trim() === "") return
        if (!projectId) return

        addTask({
            id: Date.now(),
            name: taskName,
            priority,
            projectId: Number(projectId),
            done: false
        })

        setTaskName("")
        setPriority("Medium")
    }

    return (
        <form onSubmit={handleSubmit} className="bg-white p-6 rounded-2xl shadow-lg">
            <h2 className="text-xl font-bold mb-5">Nueva tarea</h2>

            <input
                type="text"
                placeholder="Nombre de tarea"
                value={taskName}
                onChange={e => setTaskName(e.target.value)}
                className="w-full border p-3 rounded-xl mb-4"
            />

            <select
                value={projectId}
                onChange={e => setProjectId(e.target.value)}
                className="w-full border p-3 rounded-xl mb-1"
            >
                <option value="">Selecciona un proyecto</option>
                {projects?.map(project => (
                    <option key={project.id} value={project.id}>
                        {project.name}
                    </option>
                ))}
            </select>

            {selectedProject && (
                <p className="text-sm text-gray-500 mb-4 pl-1">
                    Asignado a: <span className="font-semibold text-[#2A9D8F]">{selectedProject.manager}</span>
                    {selectedProject.users?.length > 0 && (
                        <span className="text-gray-400"> · Equipo: {selectedProject.users.join(", ")}</span>
                    )}
                </p>
            )}

            {!selectedProject && <div className="mb-4" />}

            <select
                value={priority}
                onChange={e => setPriority(e.target.value)}
                className="w-full border p-3 rounded-xl mb-4"
            >
                <option>High</option>
                <option>Medium</option>
                <option>Low</option>
            </select>

            <button
                type="submit"
                className="bg-[#2A9D8F] text-white px-5 py-3 rounded-xl w-full"
            >
                Agregar tarea
            </button>
        </form>
    )
}

export default TaskForm