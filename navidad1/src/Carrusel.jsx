function Carrusel() {
  return (
    <div className="pagina">
      <h2>Postales Navideñas</h2>
      <div id="carruselNavidad" className="carousel slide" data-bs-ride="carousel">
        <div className="carousel-inner">
          <div className="carousel-item active">
            <img
              src="https://images.unsplash.com/photo-1513297887119-d46091b24bfa?w=800"
              className="d-block w-100"
              alt="Luces"
            />
          </div>
          <div className="carousel-item">
            <img
              src="https://images.unsplash.com/photo-1482517967863-00e15c9b44be?w=800"
              className="d-block w-100"
              alt="Regalos"
            />
          </div>
          <div className="carousel-item">
            <img
              src="https://images.unsplash.com/photo-1576919228236-a097c32a5cd4?w=800"
              className="d-block w-100"
              alt="Adornos"
            />
          </div>
        </div>
        <button className="carousel-control-prev" type="button" data-bs-target="#carruselNavidad" data-bs-slide="prev">
          <span className="carousel-control-prev-icon"></span>
        </button>
        <button className="carousel-control-next" type="button" data-bs-target="#carruselNavidad" data-bs-slide="next">
          <span className="carousel-control-next-icon"></span>
        </button>
      </div>
    </div>
  );
}

export default Carrusel;