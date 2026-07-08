import { useState } from "react"
import { useProject } from "../services/ProjectContext"

const GEMINI_KEY = import.meta.env.VITE_GEMINI_KEY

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

        const prompt = `Eres un experto en documentación técnica. Genera documentación estructurada en español para el sistema "Projecta".

Datos reales:
- Total proyectos: ${projects.length}
- Proyectos activos: ${projects.filter(p => p.status === "Active").length}
- Proyectos: ${projects.map(p => `${p.name} (${p.tech}, responsable: ${p.manager})`).join(" | ") || "ninguno"}
- Total tareas: ${tasks.length}
- Tareas completadas: ${tasks.filter(t => t.done).length}
- Tareas alta prioridad: ${tasks.filter(t => t.priority === "High").length}
- Tecnologías: ${tecnologias}

Genera exactamente con estas secciones:
Objetivo:
Tecnologías:
Módulos:
Descripción:
Arquitectura:`

        try {
            const response = await fetch(
                `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key=${GEMINI_KEY}`,
                {
                    method: "POST",
                    headers: { "Content-Type": "application/json" },
                    body: JSON.stringify({
                        contents: [{ parts: [{ text: prompt }] }]
                    })
                }
            )
            const data = await response.json()
            const texto = data.candidates?.[0]?.content?.parts?.[0]?.text || "No se pudo generar."
            setDocumentation(texto)
        } catch {
            setDocumentation("Error al conectar con Gemini. Verifica tu API key en el archivo .env")
        } finally {
            setLoading(false)
        }
    }

    return (
        <div className="p-10 bg-gray-100 min-h-screen">
            <h1 className="text-4xl font-bold">Knowledge Center</h1>
            <p className="text-gray-500 mb-8">Documentación y onboarding</p>

            <div className="bg-white p-6 rounded-2xl shadow-lg">
                <div className="flex items-center justify-between mb-2">
                    <h2 className="font-bold text-xl">Documentación IA</h2>
                    <span className="text-xs text-gray-400">Powered by Google Gemini</span>
                </div>
                <p className="text-gray-400 text-sm mb-4">
                    Genera documentación basada en los proyectos y tareas reales del sistema.
                </p>

                <button
                    onClick={generateDocumentation}
                    disabled={loading}
                    className={`px-5 py-3 rounded-xl text-white ${loading ? "bg-gray-300 cursor-not-allowed" : "bg-[#264653] hover:bg-[#1a3340]"}`}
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