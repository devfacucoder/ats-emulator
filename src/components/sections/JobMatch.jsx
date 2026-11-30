import { useContext, useState } from "react";
import { FaWandMagicSparkles, FaTrashCan, FaCircleCheck, FaCircleXmark } from "react-icons/fa6";
import { ctxViewTexto } from "../../context/viewTextoContext";
import { compareCvWithJob } from "../../utils/matcher";

function JobMatch() {
    const [stateViewTexto] = useContext(ctxViewTexto);
    const textoCv = stateViewTexto?.textoResult ?? '';

    const [textoAnuncio, setTextoAnuncio] = useState('');
    const [resultado, setResultado] = useState(null);
    const [errorMsg, setErrorMsg] = useState('');

    const handleComparar = () => {
        if (!textoCv.trim()) {
            setErrorMsg('Primero carga o escribe el texto de tu CV.');
            setResultado(null);
            return;
        }

        if (!textoAnuncio.trim()) {
            setErrorMsg('Pega el texto del anuncio de trabajo para comparar.');
            setResultado(null);
            return;
        }

        setErrorMsg('');
        setResultado(compareCvWithJob(textoCv, textoAnuncio));
    };

    const handleLimpiar = () => {
        setTextoAnuncio('');
        setResultado(null);
        setErrorMsg('');
    };

    const score = resultado?.keywordScore ?? 0;
    const scoreColor =
        score >= 70 ? 'text-emerald-600' : score >= 40 ? 'text-amber-500' : 'text-red-500';
    const scoreRing =
        score >= 70 ? 'border-emerald-500' : score >= 40 ? 'border-amber-400' : 'border-red-400';

    const coincidencias = resultado
        ? [...resultado.exactMatches, ...resultado.fuzzyMatches.map((m) => m.jobTerm)]
        : [];

    return (
        <section className="w-full px-6 pb-16">
            <div className="mx-auto max-w-4xl">
                <div className="mb-3">
                    <h3 className="text-lg font-semibold text-[#274b63]">
                        Comparar con el anuncio de trabajo
                    </h3>
                    <p className="text-sm text-gray-600">
                        Pega la oferta y descubre tu puntuación ATS junto con las palabras clave que te faltan.
                    </p>
                </div>

                <textarea
                    className="min-h-48 w-full resize-y rounded-xl border border-[#91C8E4] bg-white p-4 text-sm leading-relaxed text-gray-800 shadow-sm outline-none transition placeholder:text-gray-400 focus:border-[#4682A9] focus:ring-2 focus:ring-[#4682A9]/30"
                    placeholder="Pega aquí el texto del anuncio de trabajo (requisitos, responsabilidades, tecnologías...)..."
                    value={textoAnuncio}
                    onChange={(e) => setTextoAnuncio(e.target.value)}
                    spellCheck={false}
                />

                <div className="mt-3 flex flex-wrap items-center gap-3">
                    <button
                        type="button"
                        onClick={handleComparar}
                        className="flex items-center gap-2 rounded-lg bg-[#4682A9] px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-[#3a6d8c]"
                    >
                        <FaWandMagicSparkles />
                        Comparar con mi CV
                    </button>

                    {(textoAnuncio || resultado) && (
                        <button
                            type="button"
                            onClick={handleLimpiar}
                            className="flex items-center gap-1.5 rounded-lg bg-white px-3 py-1.5 text-xs font-medium text-red-600 shadow-sm transition hover:bg-red-50"
                        >
                            <FaTrashCan />
                            Limpiar
                        </button>
                    )}
                </div>

                {errorMsg && <p className="mt-3 text-sm text-red-600">{errorMsg}</p>}

                {resultado && (
                    <div className="mt-6 rounded-2xl border border-[#91C8E4]/60 bg-white p-6 shadow-sm">
                        <div className="flex flex-col items-center gap-6 sm:flex-row sm:items-center">
                            <div
                                className={`flex h-28 w-28 shrink-0 flex-col items-center justify-center rounded-full border-8 ${scoreRing}`}
                            >
                                <span className={`text-3xl font-bold ${scoreColor}`}>{score}</span>
                                <span className="text-xs text-gray-500">de 100</span>
                            </div>

                            <div className="text-center sm:text-left">
                                <h4 className="text-lg font-semibold text-[#274b63]">
                                    Puntuación de coincidencia
                                </h4>
                                <p className="mt-1 text-sm text-gray-600">
                                    Coinciden <strong>{coincidencias.length}</strong> de{' '}
                                    <strong>{resultado.totalJobKeywords}</strong> palabras clave del anuncio.
                                </p>
                                <p className="mt-1 text-xs text-gray-500">
                                    Las coincidencias exactas valen más que las aproximadas.
                                </p>
                            </div>
                        </div>

                        <div className="mt-6 grid gap-5 sm:grid-cols-2">
                            <div>
                                <h5 className="flex items-center gap-2 text-sm font-semibold text-emerald-700">
                                    <FaCircleCheck />
                                    Palabras que coinciden
                                </h5>
                                <div className="mt-2 flex flex-wrap gap-2">
                                    {coincidencias.length > 0 ? (
                                        coincidencias.map((palabra) => (
                                            <span
                                                key={palabra}
                                                className="rounded-full bg-emerald-50 px-3 py-1 text-xs font-medium text-emerald-700"
                                            >
                                                {palabra}
                                            </span>
                                        ))
                                    ) : (
                                        <span className="text-xs text-gray-500">
                                            Ninguna coincidencia todavía.
                                        </span>
                                    )}
                                </div>
                            </div>

                            <div>
                                <h5 className="flex items-center gap-2 text-sm font-semibold text-red-600">
                                    <FaCircleXmark />
                                    Palabras que te faltan
                                </h5>
                                <div className="mt-2 flex flex-wrap gap-2">
                                    {resultado.missingKeywords.length > 0 ? (
                                        resultado.missingKeywords.map((palabra) => (
                                            <span
                                                key={palabra}
                                                className="rounded-full bg-red-50 px-3 py-1 text-xs font-medium text-red-600"
                                            >
                                                {palabra}
                                            </span>
                                        ))
                                    ) : (
                                        <span className="text-xs text-gray-500">
                                            ¡Tu CV incluye todas las palabras clave!
                                        </span>
                                    )}
                                </div>
                            </div>
                        </div>
                    </div>
                )}
            </div>
        </section>
    );
}

export default JobMatch;
