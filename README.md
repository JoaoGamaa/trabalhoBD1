# LOC004 Front-end

Front-end em HTML, CSS e JavaScript para o trabalho de Banco de Dados I usando o banco `loc004`.

O sistema cobre:

- Incluir, alterar e excluir filmes.
- Incluir fita e alterar a situacao da fita.
- Registrar locacao e devolucao.

## Como abrir

Abra o arquivo `index.html` no navegador. Se a API Python nao estiver rodando, a interface usa dados de exemplo.

## API esperada

Configure a URL pelo botao de plug no topo. Padrao: `http://localhost:8080`.

Endpoints usados pelo front:

- `GET /api/clientes`
- `GET /api/generos`
- `GET /api/cores`
- `GET /api/filmes`
- `POST /api/filmes`
- `PUT /api/filmes/{cod_filme}`
- `DELETE /api/filmes/{cod_filme}`
- `GET /api/fitas`
- `POST /api/fitas`
- `PATCH /api/fitas/{cod_fita}/situacao`
- `GET /api/locacoes`
- `POST /api/locacoes`
- `PATCH /api/locacoes/{cod_locacao}/devolucao`

Os nomes dos campos seguem o banco PostgreSQL: `cod_filme`, `nom_filme`, `cod_cor`, `cod_genero`, `cod_fita`, `sit_fita`, `dat_aquisicao`, `cod_locacao`, `cod_cliente`, `dat_locacao`, `dat_prevista_devolucao`, `dat_devolucao` e `val_locacao`.

## Backend

O backend Python esta em `backend-python`.

Leia:

```text
backend-python\README.md
```

Ele explica como restaurar o dump PostgreSQL, instalar as dependencias Python e rodar a API em `http://localhost:8080`.
