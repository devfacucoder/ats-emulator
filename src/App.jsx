import { useState } from 'react';
import "./App.css"

//sections
import FileLoads from './components/sections/FilesLoads';
import ViewTexto from './components/sections/ViewTexto';
import ResumeSections from './components/sections/ResumeSections';
import JobMatch from './components/sections/JobMatch';
import Footer from './components/layout/Footer';
import { ctxViewTexto } from './context/viewTextoContext';

const pasos = [
  {
    titulo: '¿Qué son los filtros ATS?',
    texto: 'Un ATS (Applicant Tracking System) es el software que usan las empresas para recibir y filtrar currículums antes de que los vea un reclutador.',
  },
  {
    titulo: '¿Cómo funcionan?',
    texto: 'El sistema analiza el texto de tu CV, detecta las palabras clave del puesto y descarta o prioriza candidaturas según la coincidencia.',
  },
  {
    titulo: 'Tipos de filtros',
    texto: 'Hay filtros por palabras clave, formato, experiencia, educación y datos de contacto. Un formato limpio evita que te descarten automáticamente.',
  },
  {
    titulo: '¿Qué hace este simulador?',
    texto: 'Extrae el texto de tu PDF y lo compara con la oferta para mostrarte qué palabras clave coinciden y cuáles te faltan.',
  },
];

export function App() {
  const [stateViewTexto, setStateViewTexto] = useState({ textoResult: "" })

  return (
    <ctxViewTexto.Provider value={[stateViewTexto, setStateViewTexto]}>

      <div>
        <main className='flex flex-col gap-4'>

          <section className='relative flex min-h-[60vh] w-full flex-col items-center justify-center overflow-hidden bg-linear-to-br from-[#91C8E4] via-[#4682A9] to-[#274b63] px-6 py-20 text-center text-white'>
            <div className='pointer-events-none absolute -left-24 -top-24 h-72 w-72 rounded-full bg-white/10 blur-3xl' />
            <div className='pointer-events-none absolute -bottom-24 -right-24 h-72 w-72 rounded-full bg-[#FFFBDE]/20 blur-3xl' />

            <span className='relative mb-4 rounded-full border border-white/30 bg-white/10 px-4 py-1 text-xs font-semibold uppercase tracking-widest'>
              ATS Simulator
            </span>
            <h2 className='relative max-w-3xl text-4xl font-bold leading-tight sm:text-5xl'>
              Ats Simulator Web
            </h2>
            <p className='relative mt-4 max-w-2xl text-base text-white/90 sm:text-lg'>
              Simulador de los filtros ATS para comparar tu CV con anuncios de puestos de trabajo.
            </p>
          </section>

          <section className='w-full px-6 py-16'>
            <div className='mx-auto max-w-6xl'>
              <div className='mb-10 text-center'>
                <h3 className='text-3xl font-bold text-[#274b63] sm:text-4xl'>¿Cómo funciona el simulador?</h3>
                <p className='mx-auto mt-3 max-w-2xl text-gray-600'>
                  Entiende qué evalúa un ATS y cómo usamos esos filtros para mejorar tu currículum.
                </p>
              </div>

              <div className='grid gap-6 sm:grid-cols-2 lg:grid-cols-4'>
                {pasos.map((paso, index) => (
                  <div
                    key={paso.titulo}
                    className='rounded-2xl border border-[#91C8E4]/60 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-lg'
                  >
                    <span className='flex h-10 w-10 items-center justify-center rounded-full bg-[#4682A9] text-sm font-bold text-white'>
                      {index + 1}
                    </span>
                    <h4 className='mt-4 text-lg font-semibold text-[#274b63]'>{paso.titulo}</h4>
                    <p className='mt-2 text-sm leading-relaxed text-gray-600'>{paso.texto}</p>
                  </div>
                ))}
              </div>
            </div>
          </section>
          <div className='bg-[#91C8E4]'>

            <FileLoads />

            <ViewTexto />

            <ResumeSections />

            <JobMatch />
          </div>
        </main>

        <Footer />
      </div>
    </ctxViewTexto.Provider>
  );
}

export default App;