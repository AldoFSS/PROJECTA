import { useState } from "react"
import { useProject } from "../services/ProjectContext"

function ProjectForm({ addProject }) {

    const { canAddProject } = useProject()

    const [name, setName] = useState("")
    const [tech, setTech] = useState("")
    const [manager, setManager] = useState("")
    const [usersInput, setUsersInput] = useState("")

    const handleSubmit = (e) => {
        e.preventDefault()

        if (!name || !tech || !manager) return
        if (!canAddProject) return

        const users = usersInput
            .split(",")
            .map(u => u.trim())
            .filter(u => u !== "")

        addProject({
            id: Date.now(),
            name,
            tech,
            manager,
            users,
            status: "Active"
        })

        setName("")
        setTech("")
        setManager("")
        setUsersInput("")
    }

    return (
        <form
            onSubmit={handleSubmit}
            className="bg-white p-6 rounded-2xl shadow-lg"
        >
            <h2 className="text-xl font-bold mb-5">
                Nuevo Proyecto
            </h2>

            {!canAddProject && (
                <div className="bg-red-100 text-red-700 p-3 rounded-xl mb-4 text-sm">
                    Llegaste al límite de proyectos activos. Cambia el estado de uno existente para poder crear otro.
                </div>
            )}

            <input
                type="text"
                placeholder="Nombre del proyecto"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full border p-3 rounded-xl mb-4"
            />

            <input
                type="text"
                placeholder="Tecnologías"
                value={tech}
                onChange={(e) => setTech(e.target.value)}
                className="w-full border p-3 rounded-xl mb-4"
            />

            <input
                type="text"
                placeholder="Responsable"
                value={manager}
                onChange={(e) => setManager(e.target.value)}
                className="w-full border p-3 rounded-xl mb-4"
            />

            <input
                type="text"
                placeholder="Usuarios (separados por coma)"
                value={usersInput}
                onChange={(e) => setUsersInput(e.target.value)}
                className="w-full border p-3 rounded-xl mb-4"
            />

            <button
                type="submit"
                disabled={!canAddProject}
                className={`w-full py-3 rounded-xl text-white ${canAddProject ? "bg-[#2A9D8F]" : "bg-gray-300 cursor-not-allowed"}`}
            >
                Crear proyecto
            </button>
        </form>
    )
}

export default ProjectForm