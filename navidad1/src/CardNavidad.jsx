function CardNavidad({ titulo, descripcion, imagen }) {
  return (
    <div className="card-propia">
      <img src={imagen} alt={titulo} />
      <div className="card-cuerpo">
        <h4>{titulo}</h4>
        <p>{descripcion}</p>
      </div>
    </div>
  );
}

export default CardNavidad;