import { useState } from "react"

export default function NavAdminstrador(){
    const [abierto, setAbierto] = useState(false)
    return(
        <nav className="md:sticky md:top-0 md:shrink-0 md:h-dvh md:left-0">
            <ul>
                <li><a href="#">Inicio</a></li>
                <li><a href="#">Checados</a></li>
                    <ul>
                        <li><a href="#">Registros</a></li>
                        <li><a href="#">Horas Extras</a></li>
                    </ul>
                <li><a href="#">Trabajadores</a></li>
                <li><a href="#">Reportes</a></li>
            </ul>
        </nav>
    )
    
}