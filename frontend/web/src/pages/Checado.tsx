import { BackgroundWhatsAppIcon } from "../components/icons/BackgroundWhatsAppIcon"
import { NightModeIcon } from "../components/icons/NightModeIcon"
import { DayModeIcon } from "../components/icons/DayModeIcon"
import { UsersIcon } from "../components/icons/UsersIcon"
import { LocationIcon } from "../components/icons/LocationIcon"
import { FloatingIcons } from "../components/ui/FloatingIcons"
import { RelojCiudad } from "../components/ui/RelojCiudad"
import { useUbicacion } from "../components/ui/useUbicacion"

export default function Checado(){
    const {ubicacion, error, cargando, obtenerUbicacion} = useUbicacion()
    return (
        <section className="flex flex-col h-dvh justify-center  w-[80%] mx-auto items-center py-5 ">
            <FloatingIcons count={30}></FloatingIcons>
            <div id="tarjeta-perfil" className="h-[20dvh] w-full flex items-center justify-between px-4">
                <div className="flex items-center md:gap-6 gap-4">
                    <UsersIcon className="h-10"/>
                    <div className="text-sm font-bold">
                        <p>Nombre de prueba</p>
                        <time className="text-text-s">Viernes, 10 de Mayo</time>
                    </div>
                </div>

                <div>
                    <button type="button" className="cursor-pointer">
                        <NightModeIcon className="h-7"/>
                    </button>
                </div>  
            </div>

            <div id="checado" className="flex flex-col h-[60dvh] w-full justify-center items-center mx-auto gap-20">
                <div className="flex flex-col gap-4">
                    <h1 className=" md:text-7xl text-4xl mx-auto items-center justify-center text-ambar-principal font-bold"> <RelojCiudad ciudad="Ciudad de México" zonaHoraria="America/Mexico_City"/></h1>

                    <div className="flex items-center justify-center gap-1">
                        <LocationIcon className="h-5 fill-ambar-principal"/>
                        <p className="text-text-s">Ubicacion</p>
                    </div>
                </div>

                <button type="button" className="bg-ambar-principal md:w-[30%] p-5 rounded-full cursor-pointer w-[90%] ">Marcar entrada</button>
            </div>

            <div id="tarjeta-whatsapp" className="h-[20dvh] flex items-center gap-5 px-4 border border-border/20 rounded-2xl bg-text-s/15 dark:bg-text-s/400 backdrop-blur-md shadow-xl ">
                <BackgroundWhatsAppIcon className="h-12"/>
                <div>
                    <h2 className="font-bold">WhatsApp</h2>
                    <p className="text-text-s">Enviar "Entrada", "Salir a comer", "Regreso de comer" o "Salida"</p>
                </div>
                
            </div>
        </section>
    )
}