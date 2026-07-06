import { useState } from "react"
import { useProject } from "../services/ProjectContext"

function Knowledge() {
    const { projects, tasks } = useProject()
    const [documentation, setDocumentation] = useState("")
    const [loading, setLoading] = useState(false)

    const generateDocumentation = async () => {
        setLoading(true)
        setDocumentation("")

        const tecnologias = [...new Set(
            projects.flatMap(p => p.tech.split(",").map(t => t.trim()))
        )].join(", ") || "React"

        const prompt = `Eres un experto en documentación técnica de software. Genera documentación estructurada en español para este sistema de gestión de proyectos llamado "Projecta".

Datos reales del sistema:
- Total de proyectos: ${projects.length}
- Proyectos activos: ${projects.filter(p => p.status === "Active").length}
- Proyectos: ${projects.map(p => `${p.name} (${p.tech}, responsable: ${p.manager})`).join(" | ") || "ninguno"}
- Total de tareas: ${tasks.length}
- Tareas de alta prioridad: ${tasks.filter(t => t.priority === "High").length}
- Tareas completadas: ${tasks.filter(t => t.done).length}
- Tecnologías usadas: ${tecnologias}

Genera la documentación con exactamente estas secciones:
Objetivo:
[descripción del objetivo]

Tecnologías:
[stack técnico real]

Módulos:
Dashboard, Projects, Tasks, Kanban, Dependencies, Knowledge

Descripción:
[descripción funcional basada en los datos reales]

Arquitectura:
Frontend → API → Base de datos`

        try {
            const response = await fetch("https://api.anthropic.com/v1/messages", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                    model: "claude-sonnet-4-6",
                    max_tokens: 1000,
                    messages: [{ role: "user", content: prompt }]
                })
            })
            const data = await response.json()
            const texto = data.content?.map(c => c.text || "").join("") || "No se pudo generar la documentación."
            setDocumentation(texto)
        } catch {
            setDocumentation("Error al conectar con la IA. Intenta de nuevo.")
        } finally {
            setLoading(false)
        }
    }

    return (
        <div className="p-10 bg-gray-100 min-h-screen">
            <h1 className="text-4xl font-bold">Knowledge Center</h1>
            <p className="text-gray-500 mb-8">Documentación y onboarding</p>

            <div className="bg-white p-6 rounded-2xl shadow-lg">
                <h2 className="font-bold text-xl">Documentación IA</h2>
                <p className="text-gray-400 text-sm mt-1 mb-4">
                    Genera documentación basada en los proyectos y tareas reales del sistema.
                </p>

                <button
                    onClick={generateDocumentation}
                    disabled={loading}
                    className={`px-5 py-3 rounded-xl text-white mt-2 ${loading ? "bg-gray-300 cursor-not-allowed" : "bg-[#264653] hover:bg-[#1a3340]"}`}
                >
                    {loading ? "Generando..." : "Generar documentación IA"}
                </button>

                {documentation && (
                    <div className="mt-5 bg-gray-100 p-5 rounded-xl whitespace-pre-line text-sm leading-relaxed">
                        {documentation}
                    </div>
                )}

                {!documentation && !loading && (
                    <p className="text-gray-400 text-sm mt-4">
                        La documentación se generará con los datos reales de tus proyectos y tareas actuales.
                    </p>
                )}
            </div>
        </div>
    )
}

export default Knowledge