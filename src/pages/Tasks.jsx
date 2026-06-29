import { useState } from "react"
import TaskForm from "../components/TaskForm"
import { useProject } from "../services/ProjectContext"

function Tasks() {
    const { tasks, addTask, projects } = useProject()

    const getProjectName = (projectId) => {
        const project = projects.find(p => p.id === projectId)
        return project ? project.name : "Sin proyecto"
    }

    return (
        <div className="p-10 bg-gray-100 min-h-screen">
            <h1 className="text-4xl font-bold">Tasks</h1>
            <p className="text-gray-500 mb-8">Gestión de tareas del proyecto</p>
            <div className="grid grid-cols-2 gap-6">
                <TaskForm addTask={addTask} projects={projects} />
                <div className="bg-white p-6 rounded-2xl shadow-lg">
                    <h2 className="text-xl font-bold mb-5">Lista de tareas</h2>
                    <div className="space-y-4">
                        {tasks.map(task => (
                            <div key={task.id} className="p-4 border rounded-xl">
                                <h3 className="font-bold">{task.name}</h3>
                                <p className="text-sm text-[#2A9D8F] font-semibold">
                                    Proyecto: {getProjectName(task.projectId)}
                                </p>
                                <p>Prioridad: {task.priority}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    )
}

export default Tasks