import CardNavidad from "./CardNavidad";

function Inicio() {
  return (
    <div className="pagina">
      <h2>DEMOS LA BIENVENIDA A LA NAVIDAD</h2>
      <p>Explora las tradiciones y preparativos para esta temporada.</p>

      <div className="contenedor-cards">
        <CardNavidad
          titulo="El Árbol Navideño"
          descripcion="Símbolo de reunión familiar durante diciembre."
          imagen="https://images.unsplash.com/photo-1543589077-47d81606c1bf?w=500"
        />
        <CardNavidad
          titulo="Cena de Nochebuena"
          descripcion="Platos tradicionales, galletas de jengibre y chocolate. CENAS EN FAMILIA."
          imagen="https://images.unsplash.com/photo-1512389142860-9c449e58a543?w=500"
        />
      </div>
    </div>
  );
}

export default Inicio;