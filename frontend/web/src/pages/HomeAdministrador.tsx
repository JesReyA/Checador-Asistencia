import { LocationIcon } from "../components/icons/LocationIcon"
import { RelojCiudad } from "../components/ui/RelojCiudad"
import { UsersIcon } from "../components/icons/UsersIcon"
import { ClockIcon } from "../components/icons/ClockIcon"
import { WhatsAppIcon } from "../components/icons/WhatsAppIcon"
import { FloatingIcons } from "../components/ui/FloatingIcons"

export function HomeAdministrador(){
    return(
        <section className="flex flex-col h-dvh justify-center  w-[80%] mx-auto items-center py-5 gap-10">
            <FloatingIcons count={30}></FloatingIcons>
            <div className="grid w-[90%] mx-auto items-center">
                <div id="checado" className="flex flex-col h-full w-full justify-center items-center mx-auto gap-20">
                    <div className="flex flex-col gap-4">
                        <h1 className=" md:text-7xl text-4xl mx-auto items-center justify-center text-ambar-principal font-bold"> <RelojCiudad ciudad="Ciudad de México" zonaHoraria="America/Mexico_City"/></h1>
                
                        <div className="flex items-center justify-center gap-1">
                            <LocationIcon className="h-5 fill-ambar-principal"/>
                            <p className="text-text-s">Ubicacion</p>
                        </div>
                    </div>
                        <button type="button" className="bg-ambar-principal md:w-[30%] p-5 rounded-full cursor-pointer w-[90%] ">Marcar entrada</button>
                </div>
            </div>

            <div id="paneles-informativos" className="grid w-[90%] gap-5 md:grid-cols-3 grid-cols-1 grid-rows-3 mx-auto items-center">
                <div id="activos" className="flex gap-8 rounded-2xl border border-border/20 p-5 items-center h-25 bg-text-s/15 dark:bg-text-s/400 backdrop-blur-md shadow-xl">
                    <UsersIcon className="h-8"></UsersIcon>
                    <div>
                        <p className="text-text-p font-bold">Activos</p>
                        <p className="text-text-s">15</p>
                    </div>
                </div>
                <div id="solicitudes-horas-extras" className="flex gap-8 rounded-2xl border border-border items-center p-5 h-25 bg-text-s/15 dark:bg-text-s/400 backdrop-blur-md shadow-xl">
                    <ClockIcon className="h-8"></ClockIcon>
                    <div>
                        <p className="text-text-p font-bold">Solicitudes Horas Extras</p>
                        <p className="text-text-s">15</p>
                    </div>
                </div>

                <div id="whatsapp-or-web" className="rounded-2xl border border-border grid grid-cols-2 p-5 h-25 bg-text-s/15 dark:bg-text-s/400 backdrop-blur-md shadow-xl">
                    <div id="web" className="flex gap-8 items-center">
                        <ClockIcon className="h-8"></ClockIcon>
                        <div>
                            <p className="text-text-p font-bold">Web</p>
                            <p className="text-text-s">15</p>
                        </div>
                    </div>

                    <div id="whatsapp" className="flex gap-8 items-center">
                        <WhatsAppIcon className="h-8"></WhatsAppIcon>
                        <div>
                            <p className="text-text-p font-bold">WhatsApp</p>
                            <p className="text-text-s">15</p>
                        </div>
                    </div>
                </div>
            </div>

            <div id="registros-hoy">

            </div>
        </section>
    )
}