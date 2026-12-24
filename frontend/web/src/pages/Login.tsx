import { WhatsAppIcon } from "../components/icons/WhatsAppIcon"
import { FloatingIcons } from "../components/ui/FloatingIcons"

export default function Login() {
    return(
        <section className="flex flex-col gap-5 min-h-dvh w-full mx-auto justify-center items-center">
            <FloatingIcons count={30}></FloatingIcons>
            <div className="w-full max-w-md bg-text-s/15 dark:bg-text-s/400 backdrop-blur-md border border-white/20 rounded-2xl p-8 shadow-xl">
                <div id="datos-sesion" className="flex flex-col gap-5 w-full items-center mb-9">
                <h1 className="text-text-p font-bold text-3xl">Iniciar Sesión</h1>
                <form>
                    {/* <label htmlFor="" className="text-text-p">Número de Celular</label> */}
                    {/* <br /> */}
                    <input type="text" name="" id="numero-celular" placeholder="Número de celular" className=" text-text-s mb-5 rounded-sm h-12 w-full p-4 bg-input mt-6 border border-text-s "/>

                    {/* <label htmlFor="" className="text-text-p">Contraseña</label>
                    <br /> */}
                    <input type="password" name="" id="password" placeholder="Contraseña" className="mb-5 rounded-sm h-12 w-full p-4 bg-input mt-2 text-text-s border border-text-s "/>

                    <div className="flex flex-row justify-between items-center w-full mb-5">
                        <label className="flex gap-2">
                            <input type="checkbox"/>
                            <span>Recordar Sesión</span>
                        </label>

                        <a href="#" className="text-text-p hover:text-borgona">Olvidé mi contraseña</a>
                    </div>

                    <button type="submit" className="w-85 p-4 bg-borgona-activo rounded-full cursor-pointer hover:bg-borgona flex items-center justify-center mx-auto">Ingresar</button>
                </form>
            </div>

            <div className="flex flex-col gap-10 w-full justify-center items-center mx-auto">
                <p>o Ingresa con WhatsApp</p>
                
                <div>
                    <button type="button" className="cursor-pointer flex flex-row gap-5 p-4 bg-ambar-principal rounded-full w-85 items-center justify-center">
                        Iniciar con WhatsApp 
                        <WhatsAppIcon className="h-8"></WhatsAppIcon>
                    </button>
                    
                </div>
                

            </div>
            </div>
            

        </section>
    )
}