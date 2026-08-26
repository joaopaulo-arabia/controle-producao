function Defeito({ defeito, onRegistrar }) {
  return (
    <div className="defeito">
      <div className="defeito-info">
        <span>{defeito.nome}</span>
        <strong>{defeito.quantidade}</strong>
      </div>

      <button onClick={() => onRegistrar(defeito.id)}>
        Registrar
      </button>
    </div>
  );
}

export default Defeito;
