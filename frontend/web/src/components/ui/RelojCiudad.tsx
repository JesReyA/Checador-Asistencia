import { useState, useEffect } from "react";

interface RelojCiudadProps {
    ciudad: string
    zonaHoraria: string
}

export function RelojCiudad ({zonaHoraria}: RelojCiudadProps){
    const [hora, setHora] = useState<string>('');

    useEffect(() => {
        const actualizarHora = () =>{
            const ahora = new Date()
            const formato = new Intl.DateTimeFormat('es-MX', {
                timeZone: zonaHoraria,
                hour: '2-digit',
                minute: '2-digit',
                second: '2-digit',
                hour12: true,
            }).format(ahora)

            setHora(formato)
        }

        actualizarHora()
        const intervalo = setInterval(actualizarHora, 1000)

        return () => clearInterval(intervalo)

    }, [zonaHoraria])
    
    return(
        <div>
            <strong>{hora}</strong>
        </div>
    )
}