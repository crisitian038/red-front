import { useState } from "react";
import Bachilleratos from "./bachillerato/Bachilleratos";
import Bachillerato286Inscripciones from "./Bachillerato286Inscripciones/Bachillerato286Inscripciones";
import Inscripciones from "./Inscripciones/Inscripciones";
import InglesInscripciones from "./InglesInscripciones/InglesInscripciones";
import CarrerasEjecutivasInscripciones from "./CarrerasEjecutivasInscripciones/CarrerasEjecutivasInscripciones";

export default function OfertaEducativaAdmin() {
    const [activeSubTab, setActiveSubTab] = useState("bachilleratos");

    const tabs = [
        { id: "bachilleratos", label: "Bachilleratos", icon: "fas fa-graduation-cap" },
        { id: "bachillerato286", label: "Bachillerato 286", icon: "fas fa-book-open" },
        { id: "inscripciones", label: "Inscripciones por experiencia", icon: "fas fa-pencil-alt" },
        { id: "ingles", label: "Inscripciones Inglés", icon: "fas fa-language" },
        { id: "carreras-exec", label: "Inscripciones Carreras Ejecutivas", icon: "fas fa-briefcase" },
    ];

    return (
        <div>
            {/* Tabs secundarias */}
            <div style={{
                display: "flex",
                gap: "10px",
                flexWrap: "wrap",
                marginBottom: "30px",
                borderBottom: "1px solid rgba(212,175,55,0.2)",
                paddingBottom: "10px",
            }}>
                {tabs.map((tab) => (
                    <button
                        key={tab.id}
                        onClick={() => setActiveSubTab(tab.id)}
                        style={{
                            background: activeSubTab === tab.id ? "#D4AF37" : "white",
                            color: activeSubTab === tab.id ? "#5A0C28" : "#5A0C28",
                            border: activeSubTab === tab.id ? "none" : "1px solid #e0e0e0",
                            padding: "10px 22px",
                            borderRadius: "40px",
                            fontWeight: 600,
                            fontSize: "0.9rem",
                            display: "flex",
                            alignItems: "center",
                            gap: "8px",
                            cursor: "pointer",
                            transition: "all 0.2s",
                            boxShadow: activeSubTab === tab.id ? "0 4px 12px rgba(212,175,55,0.3)" : "none",
                        }}
                        onMouseEnter={(e) => {
                            if (activeSubTab !== tab.id) {
                                e.currentTarget.style.background = "#f5f5f5";
                                e.currentTarget.style.borderColor = "#D4AF37";
                            }
                        }}
                        onMouseLeave={(e) => {
                            if (activeSubTab !== tab.id) {
                                e.currentTarget.style.background = "white";
                                e.currentTarget.style.borderColor = "#e0e0e0";
                            }
                        }}
                    >
                        <i className={tab.icon} style={{ fontSize: "1rem" }}></i>
                        {tab.label}
                    </button>
                ))}
            </div>

            {activeSubTab === "bachilleratos" && <Bachilleratos />}
            {activeSubTab === "bachillerato286" && <Bachillerato286Inscripciones />}
            {activeSubTab === "inscripciones" && <Inscripciones />}
            {activeSubTab === "ingles" && <InglesInscripciones />}
            {activeSubTab === "carreras-exec" && <CarrerasEjecutivasInscripciones />}
        </div>
    );
}