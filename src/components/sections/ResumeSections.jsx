import { useContext } from "react";
import {
    FaLayerGroup,
    FaEnvelope,
    FaPhone,
    FaLink,
    FaTriangleExclamation,
} from "react-icons/fa6";
import { ctxViewTexto } from "../../context/viewTextoContext";
import { segmentResume } from "../../utils/segmenter";

const SECTION_LABELS = {
    encabezado: 'Encabezado y contacto',
    perfil: 'Perfil profesional',
    experiencia: 'Experiencia',
    educacion: 'Educación',
    habilidades: 'Habilidades',
    proyectos: 'Proyectos',
    idiomas: 'Idiomas',
};

const SECTION_ORDER = [
    'encabezado',
    'perfil',
    'experiencia',
    'educacion',
    'habilidades',
    'proyectos',
    'idiomas',
];

function ResumeSections() {
    const [stateViewTexto] = useContext(ctxViewTexto);
    const texto = stateViewTexto?.textoResult ?? '';
    const hayTexto = texto.trim().length > 0;

    if (!hayTexto) return null;

    const { sections, contact, warnings } = segmentResume(texto);

    const seccionesConContenido = SECTION_ORDER.filter(
        (key) => sections[key] && sections[key].trim().length > 0
    );

    const contacto = [
        contact.email && { icon: FaEnvelope, valor: contact.email },
        contact.phone && { icon: FaPhone, valor: contact.phone },
        ...contact.links.map((link) => ({ icon: FaLink, valor: link })),
    ].filter(Boolean);

    return (
        <section className="w-full px-6 pb-10">
            <div className="mx-auto max-w-4xl">
                <div className="mb-3 flex flex-wrap items-end justify-between gap-3">
                    <div>
                        <h3 className="flex items-center gap-2 text-lg font-semibold text-[#274b63]">
                            <FaLayerGroup />
                            Secciones detectadas en tu CV
                        </h3>
                        <p className="text-sm text-gray-600">
                            Esto es lo que un ATS reconoce al dividir tu currículum en bloques.
                        </p>
                    </div>

                    <span className="rounded-full bg-white px-3 py-1 text-xs font-medium text-[#274b63] shadow-sm">
                        {seccionesConContenido.length} secciones
                    </span>
                </div>

                {contacto.length > 0 && (
                    <div className="mb-4 flex max-w-full flex-wrap gap-2">
                        {contacto.map(({ icon: Icon, valor }) => (
                            <span
                                key={valor}
                                className="flex max-w-full items-center gap-1.5 rounded-full bg-white px-3 py-1 text-xs font-medium text-[#274b63] shadow-sm"
                            >
                                <Icon className="shrink-0 text-[#4682A9]" />
                                <span className="truncate">{valor}</span>
                            </span>
                        ))}
                    </div>
                )}

                {seccionesConContenido.length > 0 ? (
                    <div className="grid gap-4 sm:grid-cols-2">
                        {seccionesConContenido.map((key) => (
                            <article
                                key={key}
                                className="min-w-0 overflow-hidden rounded-xl border border-[#91C8E4] bg-white p-4 shadow-sm"
                            >
                                <h4 className="mb-2 text-sm font-semibold uppercase tracking-wide text-[#4682A9]">
                                    {SECTION_LABELS[key]}
                                </h4>
                                <p className="whitespace-pre-line text-sm leading-relaxed text-gray-700 [overflow-wrap:anywhere]">
                                    {sections[key]}
                                </p>
                            </article>
                        ))}
                    </div>
                ) : (
                    <p className="rounded-xl border border-[#91C8E4] bg-white p-4 text-sm text-gray-600 shadow-sm">
                        No se detectaron secciones claras. Intenta usar títulos estándar como
                        "Experiencia", "Educación" o "Habilidades".
                    </p>
                )}

                {warnings.length > 0 && (
                    <div className="mt-4 rounded-xl border border-amber-300 bg-amber-50 p-4">
                        <h4 className="flex items-center gap-2 text-sm font-semibold text-amber-700">
                            <FaTriangleExclamation />
                            Aspectos a mejorar para el ATS
                        </h4>
                        <ul className="mt-2 list-disc space-y-1 pl-5 text-sm text-amber-800">
                            {warnings.map((warning) => (
                                <li key={warning}>{warning}</li>
                            ))}
                        </ul>
                    </div>
                )}
            </div>
        </section>
    );
}

export default ResumeSections;
