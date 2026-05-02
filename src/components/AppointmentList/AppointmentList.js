export default function AppointmentList({ appointments, onDeleteAppointment, onToggleStatus }) {

  const getStatusStyles = (status) => {
    switch (status) {
      case "Completado": return "bg-green-100 text-green-700 border-green-500";
      case "Ausente": return "bg-orange-100 text-orange-700 border-orange-500";
      default: return "bg-blue-100 text-blue-700 border-blue-500";
    }
  };

  return (
    <div className="max-w-md mx-auto mt-4 pb-10">
      {appointments.length === 0 ? (
        <p className="text-gray-500 italic text-center p-4 bg-gray-100 rounded-lg">No hay turnos.</p>
      ) : (
        <ul className="space-y-3">
          {appointments.map((appo, index) => (
            <li 
              key={index} 
              className={`p-4 bg-white border-l-4 shadow-md rounded-r-lg flex justify-between items-center transition-all ${getStatusStyles(appo.status)}`}
            >
              <div className="flex-1">
                <div className="flex justify-between items-start mb-1">
                  <p className="font-bold text-slate-800 text-lg uppercase">{appo.nombre}</p>
                  <div className="text-right text-xs font-semibold text-gray-500">
                    <p>{appo.fecha}</p>
                    <p>{appo.hora} hs</p>
                  </div>
                </div>
                
                <div className="flex gap-2 items-center">
                  <span className="text-xs font-bold px-2 py-0.5 rounded border border-current uppercase">
                    {appo.status || "Pendiente"}
                  </span>
                  <p className="text-sm font-medium opacity-70">| {appo.servicio}</p>
                </div>
              </div>

              <div className="flex flex-col gap-2 ml-4">
                <button 
                  onClick={() => onToggleStatus(index)}
                  className="bg-white border border-gray-300 p-1.5 rounded shadow-sm hover:bg-gray-50 text-gray-600"
                  title="Cambiar estado"
                >
                  🔄
                </button>
                <button 
                  onClick={() => onDeleteAppointment(index)}
                  className="bg-red-50 text-red-500 p-1.5 rounded hover:bg-red-500 hover:text-white transition-colors"
                >
                  🗑️
                </button>
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}