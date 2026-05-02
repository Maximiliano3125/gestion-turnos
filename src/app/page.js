"use client";
import { useState, useEffect } from "react";
import BookingForm from "@/components/BookingForm/BookingForm";
import AppointmentList from "@/components/AppointmentList/AppointmentList";

export default function Home() {
  const [appointments, setAppointments] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");

  useEffect(() => {
    const saved = localStorage.getItem("turnos-utn");
    if (saved) setAppointments(JSON.parse(saved));
  }, []);

  useEffect(() => {
    localStorage.setItem("turnos-utn", JSON.stringify(appointments));
  }, [appointments]);
  
  const addAppointment = (newAppo) => {
    // Al agregar, aseguramos que tenga estado inicial Pendiente
    const updatedAppointments = [...appointments, { ...newAppo, status: "Pendiente" }];
    setAppointments(updatedAppointments);
  };

  const deleteAppointment = (indexToDelete) => {
    const updatedAppointments = appointments.filter((_, index) => index !== indexToDelete);
    setAppointments(updatedAppointments);
  };

  const toggleStatus = (indexToChange) => {
    const updated = appointments.map((appo, index) => {
      if (index === indexToChange) {
        const nextStatus = 
          appo.status === "Pendiente" ? "Completado" : 
          appo.status === "Completado" ? "Ausente" : "Pendiente";
        
        return { ...appo, status: nextStatus };
      }
      return appo;
    });
    setAppointments(updated);
  };

  // Filtrado
  const filteredAppointments = appointments.filter((appo) =>
    appo.nombre?.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    //slate-100 para un fondo más técnico
    <main className="min-h-screen bg-slate-100">
      
      {/* Encabezado Simplificado y Profesional */}
      <header className="bg-slate-900 border-b border-slate-700 p-5 shadow-lg">
        <div className="max-w-6xl mx-auto flex justify-between items-center">
          <div className="flex gap-2 items-center">
            <span className="text-3xl">🗓️</span>
            <h1 className="text-2xl font-extrabold text-white tracking-tighter">
              Admin<span className="text-blue-400">Turnos</span>
            </h1>
          </div>
          <span className="text-xs font-bold bg-blue-900 text-blue-200 px-4 py-1.5 rounded-full uppercase tracking-wider">
            UTN FRGP - Panel de Gestión
          </span>
        </div>
      </header>
      
      <div className="max-w-6xl mx-auto px-4 py-10">
        {/* Layout Adaptable (Stack en móvil, Columnas en LG) */}
        <div className="grid lg:grid-cols-[380px,1fr] gap-10 items-start">
          
          {/* Columna Izquierda: Formulario (Sticky) */}
          <div className="lg:sticky lg:top-8 bg-white p-6 rounded-2xl shadow-xl border border-slate-200">
            <h2 className="text-xl font-bold text-slate-800 mb-6 flex items-center">
              <span className="bg-blue-600 w-1.5 h-6 rounded-full mr-3"></span>
              Nueva Reserva
            </h2>
            <BookingForm onAddAppointment={addAppointment} />
          </div>

          {/* Columna Derecha: Lista y Buscador */}
          <div className="space-y-6">
            
            {/* Sección de Agenda */}
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
              <h2 className="text-xl font-bold text-slate-800 flex items-center">
                <span className="bg-blue-600 w-1.5 h-6 rounded-full mr-3"></span>
                Agenda de Turnos ({appointments.length})
              </h2>
              
              {/* Contador de Estados (Nivel UTN Pro) */}
              <div className="flex gap-2 text-xs font-semibold">
                <span className="bg-blue-100 text-blue-700 px-3 py-1 rounded-full">
                  Pendientes: {appointments.filter(a => a.status !== "Completado" && a.status !== "Ausente").length}
                </span>
                <span className="bg-green-100 text-green-700 px-3 py-1 rounded-full">
                  Completados: {appointments.filter(a => a.status === "Completado").length}
                </span>
              </div>
            </div>

            {/* Barra de Búsqueda Mejorada */}
            <div className="relative">
              <span className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400">🔍</span>
              <input 
                type="text"
                placeholder="Buscar por nombre de paciente..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full p-4 pl-12 border border-slate-300 rounded-xl shadow-inner focus:ring-2 focus:ring-blue-500 text-slate-800 bg-white"
              />
            </div>

            {/* Lista de Turnos */}
            <AppointmentList 
              appointments={filteredAppointments} 
              onDeleteAppointment={deleteAppointment} 
              onToggleStatus={toggleStatus}
            />
          </div>

        </div>
      </div>
    </main>
  );
}