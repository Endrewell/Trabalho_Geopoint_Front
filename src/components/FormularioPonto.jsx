import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import CampoTexto from './CampoTexto.jsx';
import Botao from './Botao.jsx';
import Mensagem from './Mensagem.jsx';

const PONTO_VAZIO = { name: '', description: '', latitude: '', longitude: '' };

export default function FormularioPonto({
  pontoInicial,
  aoEnviar,
  salvando = false,
  textoBotao = 'Salvar',
}) {
  const [form, setForm] = useState(PONTO_VAZIO);
  const [erroValidacao, setErroValidacao] = useState('');

  useEffect(() => {
    if (pontoInicial) {
      setForm({
        name: pontoInicial.name || '',
        description: pontoInicial.description || '',
        latitude: pontoInicial.latitude ?? '',
        longitude: pontoInicial.longitude ?? '',
      });
    } else {
      setForm(PONTO_VAZIO);
    }
    setErroValidacao('');
  }, [pontoInicial]);

  function handleChange(e) {
    const { name, value } = e.target;
    setForm((anterior) => ({ ...anterior, [name]: value }));
  }

  function handleSubmit(e) {
    e.preventDefault();
    setErroValidacao('');

    if (!form.name.trim()) {
      setErroValidacao('Informe o nome do ponto.');
      return;
    }
    if (form.name.trim().length > 100) {
      setErroValidacao('O nome deve ter no máximo 100 caracteres.');
      return;
    }
    if (form.description.trim().length > 255) {
      setErroValidacao('A descrição deve ter no máximo 255 caracteres.');
      return;
    }

    const latNum = Number(form.latitude);
    if (form.latitude === '' || Number.isNaN(latNum) || latNum < -90 || latNum > 90) {
      setErroValidacao('Informe uma latitude válida entre -90 e 90.');
      return;
    }

    const lonNum = Number(form.longitude);
    if (form.longitude === '' || Number.isNaN(lonNum) || lonNum < -180 || lonNum > 180) {
      setErroValidacao('Informe uma longitude válida entre -180 e 180.');
      return;
    }

    aoEnviar({
      name: form.name.trim(),
      description: form.description.trim() || null,
      latitude: latNum,
      longitude: lonNum,
    });
  }

  return (
    <form className="formulario" onSubmit={handleSubmit} noValidate>
      <Mensagem tipo="erro" texto={erroValidacao} />

      <CampoTexto
        rotulo="Nome *"
        name="name"
        valor={form.name}
        aoMudar={handleChange}
        placeholder="Ex: Praça Central"
        maxCaracteres={100}
      />

      <CampoTexto
        rotulo="Descrição"
        name="description"
        valor={form.description}
        aoMudar={handleChange}
        placeholder="Descrição opcional (máx. 255 caracteres)"
        maxCaracteres={255}
        multilinha
      />

      <div className="linha">
        <CampoTexto
          rotulo="Latitude * (-90 a 90)"
          name="latitude"
          tipo="number"
          passo="any"
          valor={form.latitude}
          aoMudar={handleChange}
          placeholder="90"
        />

        <CampoTexto
          rotulo="Longitude * (-180 a 180)"
          name="longitude"
          tipo="number"
          passo="any"
          valor={form.longitude}
          aoMudar={handleChange}
          placeholder="-180"
        />
      </div>

      <div className="acoes">
        <Botao tipo="submit" variante="primario" desabilitado={salvando}>
          {salvando ? 'Salvando...' : textoBotao}
        </Botao>
        <Link to="/pontos" className="botao secundario">
          Cancelar
        </Link>
      </div>
    </form>
  );
}