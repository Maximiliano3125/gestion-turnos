export default function Navbar(){
    return (
        <nav className="flex justify-between items-center p-6blue-600 text-white shadow-md">
            <h2 className="text-xl font-bold">Gestion de Turnos</h2>
            <div className="space-x-4">
                <button className="hover:underline">Inicio</button>
                <button className="hover:underline">Mis Turnos</button>
            </div>
        </nav>
    )
}