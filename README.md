# GeoPoint Frontend — Trabalho G2

CRUD de Pontos Geográficos que consome a GeoPoint API.

## Aluno(s)

**NOME DO ALUNO:** Endrewell Vinicius Favaretto

**Disciplina:** Frontend 

## Tecnologia escolhida

React com Vite e React Router (opção B do enunciado).

- React 18+ com hooks (`useState`, `useEffect`)
- React Router DOM (`BrowserRouter`, `Routes`, `Route`, `NavLink`, `Link`, `useParams`, `useNavigate`)
- CSS puro, seguindo a paleta monocromática do protótipo do Figma

## API utilizada

URL base: `http://localhost:8080/api/points`

A URL está definida em um único lugar: `src/services/api.js` (constante `API_BASE_URL`). Para usar outro ambiente, altere somente essa constante.

| Método | Endpoint | Operação |
|--------|----------|----------|
| POST | `/api/points` | Cadastrar ponto |
| GET | `/api/points` | Listar pontos |
| GET | `/api/points/{id}` | Consultar ponto |
| PUT | `/api/points/{id}` | Atualizar ponto |
| DELETE | `/api/points/{id}` | Excluir ponto |

## Como rodar o projeto

Pré-requisitos: Node.js 18 ou superior e a GeoPoint API rodando em `http://localhost:8080`.

```bash
git clone URL_DO_REPOSITORIO
cd NOME_DA_PASTA
npm install
npm run dev
```

Depois, abra o endereço mostrado no terminal (normalmente `http://localhost:5173`).

## Rotas

| Rota | Tela | Operações |
|------|------|-----------|
| `/pontos` | Listagem | GET lista, filtro, excluir |
| `/pontos/novo` | Cadastro | POST |
| `/pontos/:id` | Detalhe | GET por id, excluir |
| `/pontos/:id/editar` | Edição | GET por id + PUT |
| `*` | Não encontrado | Mensagem e link para a lista |

A rota `/` redireciona para `/pontos`.

## Estrutura do projeto

```
src/
├── components/
│   ├── Botao.jsx
│   ├── CampoTexto.jsx
│   ├── FiltroPontos.jsx
│   ├── FormularioPonto.jsx
│   ├── LinhaPonto.jsx
│   ├── Mensagem.jsx
│   ├── Navbar.jsx
│   └── TabelaPontos.jsx
├── pages/
│   ├── DetalhePonto.jsx
│   ├── FormPonto.jsx
│   ├── ListaPontos.jsx
│   └── NaoEncontrado.jsx
├── services/
│   └── api.js
├── App.jsx
├── index.css
└── main.jsx
```

## Funcionalidades

- Listagem em tabela com nome, descrição, latitude, longitude e ações (Ver, Editar, Excluir)
- Filtro por nome e descrição, sem diferenciar maiúsculas de minúsculas, feito no frontend
- Estados de "Carregando...", erro da API e "Nenhum ponto encontrado"
- Formulário único para cadastro e edição, com validação:
  - nome obrigatório, com até 100 caracteres
  - descrição com até 255 caracteres
  - latitude entre -90 e 90
  - longitude entre -180 e 180
- Tela de detalhe com todos os campos
- Exclusão com confirmação, atualizando a lista sem recarregar a página
- Botão de salvar desabilitado durante a requisição
- Layout responsivo para notebook e celular

## Prints das telas

### Listagem

![Listagem](prints/listagem.png)

### Filtro

![Filtro](prints/filtro.png)

### Cadastro

![Cadastro](prints/cadastro.png)

### Detalhe

![Detalhe](prints/detalhe.png)

### Edição

![Edição](prints/edicao.png)