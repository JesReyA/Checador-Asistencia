import { BackgroundWhatsAppIcon } from "../components/icons/BackgroundWhatsAppIcon"
import { NightModeIcon } from "../components/icons/NightModeIcon"
import { DayModeIcon } from "../components/icons/DayModeIcon"
import { UsersIcon } from "../components/icons/UsersIcon"

export default function Checado(){
    return (
        <section>
            <div id="tarjeta-perfil">
                <div>
                    <UsersIcon className="h-10"/>
                    <div>
                        <p>Nombre de prueba</p>
                        <time>Viernes, 85 de Mayo</time>
                    </div>
                </div>

                <button type="button">
                    <NightModeIcon className="h-10 "/>
                </button>
            </div>

            <div id="checado">
                <h1>Hora</h1>
                <p>Ubicación</p>

                <button type="button">Marcar entrada</button>
            </div>

            <div id="tarjeta-whatsapp">
                <BackgroundWhatsAppIcon className="h-10"/>
                <div>
                    <h2>WhatsApp</h2>
                    <p>Enviar "Entrada", "Salir a comer", "Regreso de comer" o "Salida"</p>
                </div>
                
            </div>
        </section>
    )
}