import React from "react";

const PersonaItem = (props) => {
    return (
        <div className="p-5 bg-gradient-to-br from-white to-gray-50 rounded-xl shadow-sm hover:shadow-lg transition-all duration-300 border border-gray-200">
            <h2 className="text-xl font-semibold text-gray-800 mb-2">Nombre: {props.name}</h2>
            <p className="text-gray-600 mb-1">Edad: {props.age}</p>
            <p className="text-gray-500 text-sm">Descripción: {props.description}</p>
        </div>
    );
}

export default PersonaItem;