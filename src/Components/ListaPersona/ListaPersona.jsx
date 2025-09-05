import React from "react";
import PersonaItem from "../PersonaItem/PersonaItem.jsx";

const ListaPersona = ({Lista}) => {
    return (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 p-2">
            {Lista.map((persona)=>{
                return <PersonaItem key={persona.id} name={persona.name} age={persona.age} description={persona.description}/>
            })}
        </div>
    )
};

export default ListaPersona;