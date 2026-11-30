import { useState } from "react";

function Deseos() {
  const [deseo, setDeseo] = useState("");
  const [lista, setLista] = useState(["Chocolates", "Suéter navideño"]);
  const [galletas, setGalletas] = useState(0);

  function agregar(e) {
    e.preventDefault();
    if (deseo === "") return;
    setLista([...lista, deseo]);
    setDeseo("");
  }

  return (
    <div className="pagina">
      <h2>Lista de Deseos</h2>

      <form onSubmit={agregar} className="form-deseos">
        <input
          type="text"
          value={deseo}
          onChange={(e) => setDeseo(e.target.value)}
          placeholder="Escribe un deseo..."
        />
        <button type="submit">Agregar</button>
      </form>

      <ul className="lista-deseos">
        {lista.map((item, index) => (
          <li key={index}>{item}</li>
        ))}
      </ul>

      <div className="contador-caja">
        <p>Galletas para Santa: {galletas}</p>
        <button onClick={() => setGalletas(galletas + 1)}>Sumar Galleta+1🍪</button>
        <button onClick={() => setGalletas(0)}>Reiniciar</button>
      </div>
    </div>
  );
}

export default Deseos;