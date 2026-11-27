export default function CampoTexto({
  rotulo,
  name,
  valor,
  aoMudar,
  tipo = 'text',
  placeholder = '',
  passo,
  minimo,
  maximo,
  maxCaracteres,
  multilinha = false,
}) {
  return (
    <label className="campo">
      <span>{rotulo}</span>
      {multilinha ? (
        <textarea
          name={name}
          rows="3"
          value={valor}
          onChange={aoMudar}
          placeholder={placeholder}
          maxLength={maxCaracteres}
        />
      ) : (
        <input
          type={tipo}
          name={name}
          value={valor}
          onChange={aoMudar}
          placeholder={placeholder}
          step={passo}
          min={minimo}
          max={maximo}
          maxLength={maxCaracteres}
        />
      )}
    </label>
  );
}