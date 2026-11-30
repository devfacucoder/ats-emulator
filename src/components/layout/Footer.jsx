import { FaGithub, FaInstagram, FaLinkedinIn } from "react-icons/fa6";

const enlaces = [
    {
        nombre: 'LinkedIn',
        href: '#',
        icono: FaLinkedinIn,
        hover: 'hover:bg-[#0A66C2]',
    },
    {
        nombre: '@facu_webs',
        href: 'https://www.instagram.com/facu_webs?jplx=MTJoMXd1MDU0b2s2Zw%3D%3D',
        icono: FaInstagram,
        hover: 'hover:bg-[#E4405F]',
    },
    {
        nombre: 'Mi github',
        href: 'https://github.com/devfacucoder',
        icono: FaGithub,
        hover: 'hover:bg-[#24292F]',
    },
    {
        nombre: 'Repo del proyecto',
        href: 'https://github.com/devfacucoder/ats-emulator',
        icono: FaGithub,
        hover: 'hover:bg-[#24292F]',
    },
];

function Footer() {
    return (
        <footer className="w-full bg-[#274b63] px-6 py-10 text-white">
            <div className="mx-auto flex max-w-6xl flex-col items-center gap-6 sm:flex-row sm:justify-between">
                <div className="text-center sm:text-left">
                    <p className="text-lg font-bold">Tu Nombre</p>
                    <p className="mt-1 text-sm text-white/70">
                        Simulador ATS para optimizar tu currículum.
                    </p>
                </div>

                <div className="flex flex-wrap items-center justify-center gap-3">
                    {enlaces.map(({ nombre, href, icono: Icono, hover }) => (
                        <a
                            key={nombre}
                            href={href}
                            target="_blank"
                            rel="noreferrer"
                            aria-label={nombre}
                            title={nombre}
                            className={`flex items-center gap-2 rounded-lg bg-white/10 px-3 py-2 text-sm font-medium text-white transition ${hover}`}
                        >
                            <Icono className="text-lg" />
                            <span>{nombre}</span>
                        </a>
                    ))}
                </div>
            </div>

            <div className="mx-auto mt-8 max-w-6xl border-t border-white/10 pt-4 text-center text-xs text-white/50">
                © {new Date().getFullYear()} Tu Nombre. Todos los derechos reservados.
            </div>
        </footer>
    );
}

export default Footer;
