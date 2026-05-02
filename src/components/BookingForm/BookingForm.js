"use client";
import { useState } from "react";

export default function BookingForm({ onAddAppointment }) {
  const [formData, setFormData] = useState({
    nombre: "",
    fecha: "",
    hora: "",
    servicio: "Consultoría"
  });

  // 1. Definimos las variables constantes
  const today = new Date().toISOString().split('T')[0];

  // 2. Definimos las funciones de manejo ANTES de usarlas
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    const hoy = new Date().toISOString().split('T')[0];

    if (formData.fecha < hoy) {
      alert("No puedes seleccionar una fecha que ya pasó.");
      return;
    }

    if (formData.nombre.trim().length < 3) {
      alert("Por favor, ingresa un nombre válido.");
      return;
    }

    onAddAppointment(formData);

    setFormData({
      nombre: "",
      fecha: "",
      hora: "",
      servicio: "Consultoría"
    });
    
    alert("¡Turno guardado con éxito!");
  };

  return (
    <section className="max-w-md mx-auto mt-10 p-6 bg-white rounded-lg shadow-xl border border-gray-200">
      <h3 className="text-2xl font-semibold mb-6 text-gray-800 text-center">Reservar Turno</h3>
      <form onSubmit={handleSubmit} className="space-y-4">
        
        <div>
          <label className="block text-sm font-medium text-gray-700">Nombre Completo</label>
          <input 
            type="text" 
            name="nombre"
            value={formData.nombre}
            onChange={handleChange}
            className="mt-1 block w-full p-2 border border-gray-300 rounded-md text-black" 
            required 
          />
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700">Fecha</label>
            <input 
              type="date" 
              name="fecha"
              min={today}
              value={formData.fecha}
              onChange={handleChange}
              className="mt-1 block w-full p-2 border border-gray-300 rounded-md text-black" 
              required 
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700">Hora</label>
            <input 
              type="time" 
              name="hora"
              value={formData.hora}
              onChange={handleChange}
              className="mt-1 block w-full p-2 border border-gray-300 rounded-md text-black" 
              required 
            />
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700">Servicio</label>
          <select 
            name="servicio"
            value={formData.servicio}
            onChange={handleChange}
            className="mt-1 block w-full p-2 border border-gray-300 rounded-md text-black"
          >
            <option>Consultoría</option>
            <option>Soporte Técnico</option>
            <option>Mantenimiento</option>
          </select>
        </div>

        <button type="submit" className="w-full bg-blue-600 text-white py-2 px-4 rounded-md hover:bg-blue-700 transition-colors font-bold">
          Confirmar Reserva
        </button>
      </form>
    </section>
  );
}