export default function Login() {
    return(
        <section className="min-h-dvh min-w-full">
            <div id="datos-sesion">
                <h1>Iniciar Sesión</h1>
                <form>
                    <label htmlFor="">Número de Celular</label>
                    <input type="text" name="" id="numero-celular" placeholder="Número de celular"/>

                    <label htmlFor="">Contraseña</label>
                    <input type="password" name="" id="password" placeholder="Contraseña"/>
                    
                    <div>
                        <label>
                            <input type="checkbox"/>
                            <span>Recordar Sesión</span>
                        </label>

                        <a href="#">Olvidé mi contraseña</a>
                    </div>

                    <button type="submit">Ingresar</button>
                </form>
            </div>

            <div>
                <p>o Ingresa con WhatsApp</p>

                <button type="button">Iniciar con WhatsApp</button>
            </div>

        </section>
    )
}