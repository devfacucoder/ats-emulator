
import { useContext, useState } from "react";
import { FaFilePdf } from "react-icons/fa6";
import { extractTextFromPdf } from '../../utils/pdfParser';
import { ctxViewTexto } from "../../context/viewTextoContext";

const isPdf = (file) =>
    file && (file.type === 'application/pdf' || file.name.toLowerCase().endsWith('.pdf'));

function FileLoads() {
    const [loading, setLoading] = useState(false);
    const [errorMsg, setErrorMsg] = useState('');
    const [isDragging, setIsDragging] = useState(false);
    const [, setStateViewTexto] = useContext(ctxViewTexto);

    const processFile = async (file) => {
        if (!file) return;

        if (!isPdf(file)) {
            setErrorMsg('Solo se admiten archivos PDF.');
            return;
        }

        setLoading(true);
        setErrorMsg('');

        try {
            const parsed = await extractTextFromPdf(file);
            setStateViewTexto((prev) => ({ ...prev, textoResult: parsed.rawText }));
        } catch (error) {
            console.error('Error leyendo el PDF:', error);
            setErrorMsg('No se pudo leer el archivo PDF.');
        } finally {
            setLoading(false);
        }
    };

    const handleFileChange = (e) => {
        processFile(e.target.files?.[0]);
        e.target.value = '';
    };

    const handleDragOver = (e) => {
        e.preventDefault();
        if (!loading) setIsDragging(true);
    };

    const handleDragLeave = (e) => {
        e.preventDefault();
        if (!e.currentTarget.contains(e.relatedTarget)) setIsDragging(false);
    };

    const handleDrop = (e) => {
        e.preventDefault();
        setIsDragging(false);
        if (loading) return;
        processFile(e.dataTransfer.files?.[0]);
    };

    return (
        <section className="w-full">
            <label
                htmlFor="idIpnFile"
                onDragOver={handleDragOver}
                onDragLeave={handleDragLeave}
                onDrop={handleDrop}
                className={`flex w-full cursor-pointer items-center justify-center gap-3 rounded-xl bg-[#4682A9] px-6 py-4 text-white shadow-sm transition hover:bg-[#3a6d8c] sm:flex-col sm:border-2 sm:border-dashed sm:bg-white sm:py-12 sm:text-[#274b63] sm:hover:bg-white ${isDragging ? 'sm:border-[#4682A9] sm:bg-[#91C8E4]/20' : 'sm:border-[#91C8E4]'} ${loading ? 'pointer-events-none opacity-60' : ''}`}
            >
                <FaFilePdf className="text-2xl sm:text-4xl" />

                <span className="font-medium sm:hidden">
                    {loading ? 'Cargando...' : 'Subir PDF'}
                </span>

                <span className="hidden text-center sm:block">
                    <span className="block text-lg font-semibold">
                        {loading ? 'Procesando archivo...' : 'Arrastra tu CV aquí'}
                    </span>
                    <span className="mt-1 block text-sm text-gray-500">
                        o haz clic para seleccionar un archivo PDF
                    </span>
                </span>
            </label>

            <input
                onChange={handleFileChange}
                className="hidden"
                type="file"
                id="idIpnFile"
                accept="application/pdf"
            />

            {errorMsg && <p className="mt-3 text-sm text-red-600">{errorMsg}</p>}
        </section>
    );
}

export default FileLoads;