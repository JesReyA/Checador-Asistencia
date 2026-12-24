import { BackgroundWhatsAppIcon } from "../components/icons/BackgroundWhatsAppIcon"
import { NightModeIcon } from "../components/icons/NightModeIcon"
import { DayModeIcon } from "../components/icons/DayModeIcon"
import { UsersIcon } from "../components/icons/UsersIcon"
import { LocationIcon } from "../components/icons/LocationIcon"

export default function Checado(){
    return (
        <section className="flex flex-col h-dvh justify-center  w-[80%] mx-auto items-center py-5 ">
            <div id="tarjeta-perfil" className="h-[20dvh] w-full flex items-center justify-between px-4">
                <div className="flex items-center gap-5">
                    <UsersIcon className="h-10"/>
                    <div>
                        <p>Nombre de prueba</p>
                        <time className="text-text-s">Viernes, 10 de Mayo</time>
                    </div>
                </div>

                <div>
                    <button type="button" className="cursor-pointer">
                        <NightModeIcon className="h-10"/>
                    </button>
                </div>  
            </div>

            <div id="checado" className="flex flex-col h-[60dvh] w-full justify-center items-center mx-auto gap-20">
                <div className="flex flex-col gap-4">
                    <h1 className="text-5xl mx-auto items-center justify-center text-ambar-principal font-bold">Hora</h1>

                    <div className="flex items-center justify-center gap-1">
                        <LocationIcon className="h-5 fill-ambar-principal"/>
                        <p className="text-text-s">Ubicación</p>
                    </div>
                </div>

                <button type="button" className="bg-ambar-principal w-85 p-5 rounded-full cursor-pointer">Marcar entrada</button>
            </div>

            <div id="tarjeta-whatsapp" className="h-[20dvh] flex items-center gap-5 px-4 border-1 border-border rounded-2xl">
                <BackgroundWhatsAppIcon className="h-10"/>
                <div>
                    <h2>WhatsApp</h2>
                    <p className="text-text-s">Enviar "Entrada", "Salir a comer", "Regreso de comer" o "Salida"</p>
                </div>
                
            </div>
        </section>
    )
}