import { useContext } from "react";
import { FaTrashCan } from "react-icons/fa6";
import { ctxViewTexto } from "../../context/viewTextoContext";

function ViewTexto() {
    const [stateViewTexto, setStateViewTexto] = useContext(ctxViewTexto);
    const texto = stateViewTexto?.textoResult ?? '';

    const caracteres = texto.length;
    const palabras = texto.trim() ? texto.trim().split(/\s+/).length : 0;
    const hayTexto = texto.trim().length > 0;

    const handleChange = (e) => {
        setStateViewTexto((prev) => ({ ...prev, textoResult: e.target.value }));
    };

    const handleClear = () => {
        setStateViewTexto((prev) => ({ ...prev, textoResult: '' }));
    };

    return (
        <section className="w-full px-6 py-10">
            <div className="mx-auto max-w-4xl">
                <div className="mb-3 flex flex-wrap items-end justify-between gap-3">
                    <div>
                        <h3 className="text-lg font-semibold text-[#274b63]">
                            Texto extraído de tu CV
                        </h3>
                        <p className="text-sm text-gray-600">
                            Revisa y edita el contenido que se usará para comparar con la oferta.
                        </p>
                    </div>

                    <div className="flex items-center gap-3">
                        <span className="rounded-full bg-white px-3 py-1 text-xs font-medium text-[#274b63] shadow-sm">
                            {palabras} palabras · {caracteres} caracteres
                        </span>
                        {hayTexto && (
                            <button
                                type="button"
                                onClick={handleClear}
                                className="flex items-center gap-1.5 rounded-lg bg-white px-3 py-1.5 text-xs font-medium text-red-600 shadow-sm transition hover:bg-red-50"
                            >
                                <FaTrashCan />
                                Limpiar
                            </button>
                        )}
                    </div>
                </div>

                <textarea
                    className="min-h-64 w-full resize-y rounded-xl border border-[#91C8E4] bg-white p-4 text-sm leading-relaxed text-gray-800 shadow-sm outline-none transition placeholder:text-gray-400 focus:border-[#4682A9] focus:ring-2 focus:ring-[#4682A9]/30"
                    placeholder="Sube un PDF para extraer el texto de tu currículum, o escríbelo aquí directamente..."
                    value={texto}
                    onChange={handleChange}
                    spellCheck={false}
                />

                {!hayTexto && (
                    <p className="mt-2 text-xs text-[#274b63]/70">
                        Aún no hay texto. Carga tu CV en PDF para comenzar.
                    </p>
                )}
            </div>
        </section>
    );
}

export default ViewTexto;
