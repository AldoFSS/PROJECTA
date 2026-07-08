import { useState } from "react"
import { useProject } from "../services/ProjectContext"

function Knowledge() {
    const { projects, tasks } = useProject()
    const [documentation, setDocumentation] = useState("")
    const [loading, setLoading] = useState(false)

    // Estados para controlar la simulación de carga
    const [progress, setProgress] = useState(0)
    const [loadingMessage, setLoadingMessage] = useState("")

    // Mensajes interactivos que cambian según el avance de la barra
    const loadingSteps = [
        { percentage: 20, text: "Analizando base de datos local..." },
        { percentage: 45, text: "Detectando tecnologías y frameworks..." },
        { percentage: 70, text: "Evaluando riesgos y estado de tareas..." },
        { percentage: 90, text: "Estructurando arquitectura del sistema..." },
        { percentage: 100, text: "Renderizando documentación técnica..." }
    ]

    // Función que escribe el texto letra por letra (Efecto ChatGPT)
    const typeWriterEffect = (text) => {
        setDocumentation("") 
        let index = 0
        
        // Ajusta este valor (milisegundos) para que escriba más rápido o más lento
        const interval = setInterval(() => {
            if (index < text.length) {
                setDocumentation((prev) => prev + text.charAt(index))
                index++
            } else {
                clearInterval(interval)
            }
        }, 10) // 10ms por letra para que fluya rápido pero visible
    }

    const generateDocumentation = () => {
        setLoading(true)
        setDocumentation("")
        setProgress(0)
        setLoadingMessage("Iniciando análisis de IA...")

        // Procesamos las tecnologías del Context
        const tecnologias = [...new Set(
            projects.flatMap(p => p.tech.split(",").map(t => t.trim()))
        )].join(", ") || "React"

        // La plantilla de texto enriquecida con tus variables del estado
        const simulatedDocumentation = `#Documentación Técnica - Projecta

## 1. Resumen Ejecutivo
Projecta es una plataforma para la administración de proyectos de desarrollo de software que centraliza la gestión de proyectos, tareas, dependencias y documentación mediante herramientas apoyadas por Inteligencia Artificial.

## 2. Objetivo
Facilitar la planificación, seguimiento y organización de proyectos de software, permitiendo que los equipos colaboren de forma más eficiente.

## 3. Estado actual del sistema
• Total de proyectos: ${projects.length}
• Proyectos activos: ${projects.filter(p => p.status === "Active").length}
• Total de tareas: ${tasks.length}
• Tareas completadas: ${tasks.filter(t => t.done).length}
• Tareas pendientes: ${tasks.filter(t => !t.done).length}

## 4. Tecnologías detectadas
${tecnologias}

## 5. Proyectos registrados
${projects.length > 0
    ? projects.map((p, i) => `${i + 1}. ${p.name}\n   Responsable: ${p.manager}\n   Tecnologías: ${p.tech}\n   Estado: ${p.status}`).join("\n\n")
    : "No existen proyectos registrados."
}

## 6. Módulos implementados
• Dashboard: Muestra métricas generales del proyecto.
• Projects & Tasks: Administración de proyectos y prioridades.
• Kanban: Visualización del flujo de trabajo.

## 7. Análisis de Riesgos IA
${tasks.filter(t => t.priority === "High").length > 3
    ? "⚠ Alerta: Se detectó un número elevado de tareas de alta prioridad sin resolver."
    : "✔ No se detectan riesgos críticos en el flujo de trabajo actual."
}

Documento generado por IA
Fecha: ${new Date().toLocaleString()}
`

        // Simulación del progreso de la barra mediante un intervalo
        const progressInterval = setInterval(() => {
            setProgress((prevProgress) => {
                if (prevProgress >= 100) {
                    clearInterval(progressInterval)
                    
                    // Al terminar la carga, esperamos un instante y disparamos la escritura
                    setTimeout(() => {
                        setLoading(false)
                        typeWriterEffect(simulatedDocumentation)
                    }, 400)

                    return 100
                }

                const nextProgress = prevProgress + 2 // Incrementos de 2 en 2
                
                // Actualiza el texto de estado dinámicamente según el porcentaje actual
                const currentStep = loadingSteps.find(step => nextProgress <= step.percentage)
                if (currentStep) {
                    setLoadingMessage(currentStep.text)
                }

                return nextProgress
            })
        }, 50) // Velocidad de llenado de la barra (~2.5 segundos en total)
    }

    return (
        <div className="p-10 bg-gray-100 min-h-screen">
            <h1 className="text-4xl font-bold">Knowledge Center</h1>
            <p className="text-gray-500 mb-8">Documentación y onboarding</p>

            <div className="bg-white p-6 rounded-2xl shadow-lg">
                <div className="flex items-center justify-between mb-2">
                    <h2 className="font-bold text-xl">Documentación IA</h2>
                </div>
                <p className="text-gray-400 text-sm mb-4">
                    Genera documentación basada en los proyectos y tareas reales del sistema de forma simulada.
                </p>

                <button
                    onClick={generateDocumentation}
                    disabled={loading}
                    className={`px-5 py-3 rounded-xl text-white font-medium transition-all ${
                        loading ? "bg-gray-300 cursor-not-allowed animate-pulse" : "bg-[#264653] hover:bg-[#1a3340]"
                    }`}
                >
                    {loading ? "Analizando..." : "Generar documentación IA"}
                </button>

                {/* --- PANEL DE ESTADO Y BARRA DE PROGRESO --- */}
                {loading && (
                    <div className="mt-6 p-5 border border-purple-100 bg-purple-50/40 rounded-xl animate-fade-in">
                        <div className="flex justify-between text-sm mb-2">
                            <span className="font-medium text-purple-900 flex items-center gap-2">
                                <span className="h-2 w-2 rounded-full bg-purple-600 animate-ping"></span>
                                {loadingMessage}
                            </span>
                            <span className="font-bold text-purple-700">{progress}%</span>
                        </div>
                        {/* Track de la barra */}
                        <div className="w-full bg-gray-200 rounded-full h-3 overflow-hidden">
                            {/* Relleno Dinámico */}
                            <div 
                                className="bg-purple-600 h-3 rounded-full transition-all duration-100 ease-out"
                                style={{ width: `${progress}%` }}
                            ></div>
                        </div>
                    </div>
                )}

                {/* --- SECCIÓN DE ESCRITURA TIPO CHATGPT --- */}
                {documentation && (
                    <div className="mt-5 bg-gray-900 text-green-400 p-6 rounded-xl whitespace-pre-line font-mono text-xs md:text-sm leading-relaxed border border-gray-800 shadow-inner max-h-[500px] overflow-y-auto">
                        {documentation}
                        <span className="inline-block w-2 h-4 bg-green-400 ml-1 animate-pulse">|</span>
                    </div>
                )}

                {!documentation && !loading && (
                    <p className="text-gray-400 text-sm mt-4">
                        La documentación se generará instantáneamente simulando un entorno de IA conversacional.
                    </p>
                )}
            </div>
        </div>
    )
}

export default Knowledge