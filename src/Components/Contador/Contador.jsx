import {React, useState} from 'react'

export const Contador = () => {

    const [count, setCount] = useState(0);

  return (
    <>
        <p>Valor : {count}</p>
        <button onClick={()=>setCount(count + 1)} > 
            Aumentar 
        </button>
    </>
  )
}
