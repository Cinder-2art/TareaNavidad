import { Outlet } from "react-router-dom";
import "./Principal.css";
function Principal(){
    return(
        <div className="contendor">
            <header className="titulo">
                <h1>Espiritu Navideño</h1>
                <p>La Magia de la Navidad</p>

            </header>
            <div className="seccion-menu">
                <a href="/">Inicio</a>
                <a href="/carrusel">Carrusel</a>
                <a href="/galeria">Galería</a>
                <a href="/deseos">Lista de Deseos</a>
                <a href="/tradiciones">Tradiciones</a>
            </div>
            <div className="contenido">
                <Outlet/>
            </div>
            <div className="redes">
                <div>
                    <h5 className="tituloredes">Redes Sociales</h5>
                    <p className="textosecundario">Síguenos para más contenido navideño:</p>
                    <div className="listaredes">
                        <a href="https://facebook.com" target="_blank" rel="noreferrer" className="boton-red">
                            Facebook Navidad
                        </a>
                        <a href="https://instagram.com" target="_blank" rel="noreferrer" className="boton-red">
                            Instagram Santa
                        </a>
                        <a href="https://youtube.com" target="_blank" rel="noreferrer" className="boton-red">
                            YouTube Villancicos
                        </a>
                    </div>
                </div>
            </div>
            <div className="footer">
                <p>
                    Desarrollado por: <strong>Nehemias Marcelo Mollinedo Villazante</strong> - 2026
                </p>
            </div>
        </div>
    );
}
export default Principal;
