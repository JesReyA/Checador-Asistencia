import { useCallback, useState } from "react";

export interface Ubicacion{
    latitud: number
    longitud: number
    precicionMetros: number
    timestamp: number
}

export function useUbicacion(){
    const [ubicacion, setUbicacion] = useState<Ubicacion | null>(null)
    const [error, setError] = useState<string | null>(null)
    const [cargando, setCargando] = useState(false)

    const obtenerUbicacion = useCallback(() => {
        if(!("geolocation" in navigator)){
            setError("Este navegador no soporta geolocalización.")
            return
        }

        setCargando(true)
        setError(null)

        navigator.geolocation.getCurrentPosition(
            (pos)=>{
                setUbicacion({
                    latitud: pos.coords.latitude,
                    longitud: pos.coords.longitude,
                    precicionMetros: pos.coords.accuracy,
                    timestamp: pos.timestamp,
                })
                setCargando(false)
            },
            (err)=>{
                setError(err.message || "No se pudo obtener la ubicacion")
                setCargando(false)
            },
            {
                enableHighAccuracy: true,
                timeout: 10000,
                maximumAge: 0
            }
        )
    }, [])
    return{ubicacion, error, cargando, obtenerUbicacion}
}