import { useState } from "react"
import { useProject } from "../services/ProjectContext"

function ProjectTable({ projects }) {
    const { toggleProjectStatus, deleteProject, updateProject } = useProject()
    const [editingId, setEditingId] = useState(null)
    const [editForm, setEditForm] = useState({})

    const startEdit = (project) => {
        setEditingId(project.id)
        setEditForm({
            name: project.name,
            tech: project.tech,
            manager: project.manager,
            users: project.users?.join(", ") || ""
        })
    }

    const saveEdit = (project) => {
        updateProject({
            ...project,
            name: editForm.name,
            tech: editForm.tech,
            manager: editForm.manager,
            users: editForm.users.split(",").map(u => u.trim()).filter(u => u)
        })
        setEditingId(null)
    }

    const handleDelete = (id, name) => {
        if (window.confirm(`¿Eliminar el proyecto "${name}"? También se eliminarán sus tareas.`)) {
            deleteProject(id)
        }
    }

    return (
        <div className="bg-white rounded-3xl p-6 shadow-sm border">
            <div className="flex justify-between mb-6">
                <h2 className="text-2xl font-bold">Proyectos recientes</h2>
                <button className="text-[#2A9D8F]">Ver todos</button>
            </div>

            <table className="w-full text-sm">
                <thead>
                    <tr className="border-b text-gray-500 text-left">
                        <th className="py-3 pr-4">Proyecto</th>
                        <th className="pr-4">Tecnologías</th>
                        <th className="pr-4">Responsable</th>
                        <th className="pr-4">Usuarios</th>
                        <th className="pr-4">Estado</th>
                        <th>Acciones</th>
                    </tr>
                </thead>
                <tbody>
                    {projects.map(project => (
                        editingId === project.id ? (
                            <tr key={project.id} className="border-b bg-gray-50">
                                <td className="py-3 pr-2">
                                    <input
                                        value={editForm.name}
                                        onChange={e => setEditForm({ ...editForm, name: e.target.value })}
                                        className="w-full border rounded-lg p-1 text-sm"
                                    />
                                </td>
                                <td className="pr-2">
                                    <input
                                        value={editForm.tech}
                                        onChange={e => setEditForm({ ...editForm, tech: e.target.value })}
                                        className="w-full border rounded-lg p-1 text-sm"
                                    />
                                </td>
                                <td className="pr-2">
                                    <input
                                        value={editForm.manager}
                                        onChange={e => setEditForm({ ...editForm, manager: e.target.value })}
                                        className="w-full border rounded-lg p-1 text-sm"
                                    />
                                </td>
                                <td className="pr-2">
                                    <input
                                        value={editForm.users}
                                        onChange={e => setEditForm({ ...editForm, users: e.target.value })}
                                        className="w-full border rounded-lg p-1 text-sm"
                                        placeholder="separados por coma"
                                    />
                                </td>
                                <td className="pr-2">
                                    <span className={`px-2 py-1 rounded-full text-xs ${project.status === "Active" ? "bg-green-100 text-green-700" : "bg-gray-100 text-gray-600"}`}>
                                        {project.status}
                                    </span>
                                </td>
                                <td>
                                    <div className="flex gap-1">
                                        <button
                                            onClick={() => saveEdit(project)}
                                            className="bg-[#2A9D8F] text-white px-2 py-1 rounded-lg text-xs"
                                        >
                                            Guardar
                                        </button>
                                        <button
                                            onClick={() => setEditingId(null)}
                                            className="bg-gray-200 text-gray-700 px-2 py-1 rounded-lg text-xs"
                                        >
                                            Cancelar
                                        </button>
                                    </div>
                                </td>
                            </tr>
                        ) : (
                            <tr key={project.id} className="border-b hover:bg-gray-50">
                                <td className="py-4 pr-4 font-semibold">{project.name}</td>
                                <td className="pr-4">{project.tech}</td>
                                <td className="pr-4">{project.manager}</td>
                                <td className="pr-4 text-gray-500">
                                    {project.users?.join(", ") || "-"}
                                </td>
                                <td className="pr-4">
                                    <button
                                        onClick={() => toggleProjectStatus(project.id)}
                                        className={`px-3 py-1 rounded-full text-xs font-medium transition-all ${
                                            project.status === "Active"
                                                ? "bg-green-100 text-green-700 hover:bg-green-200"
                                                : "bg-gray-100 text-gray-600 hover:bg-gray-200"
                                        }`}
                                        title={project.status === "Active" ? "Clic para desactivar" : "Clic para activar"}
                                    >
                                        {project.status === "Active" ? "● Active" : "○ Inactive"}
                                    </button>
                                </td>
                                <td>
                                    <div className="flex gap-1">
                                        <button
                                            onClick={() => startEdit(project)}
                                            className="text-blue-500 hover:text-blue-700 px-2 py-1 rounded text-xs border border-blue-200 hover:bg-blue-50"
                                        >
                                            Editar
                                        </button>
                                        <button
                                            onClick={() => handleDelete(project.id, project.name)}
                                            className="text-red-500 hover:text-red-700 px-2 py-1 rounded text-xs border border-red-200 hover:bg-red-50"
                                        >
                                            Eliminar
                                        </button>
                                    </div>
                                </td>
                            </tr>
                        )
                    ))}
                </tbody>
            </table>

            {projects.length === 0 && (
                <p className="text-center text-gray-400 py-8">No hay proyectos todavía.</p>
            )}
        </div>
    )
}

export default ProjectTable