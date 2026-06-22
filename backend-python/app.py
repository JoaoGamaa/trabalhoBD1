import os
from contextlib import contextmanager
from datetime import date, datetime
from decimal import Decimal
from urllib.parse import quote_plus

import psycopg2
from flask import Flask, Response, jsonify, request
from psycopg2.extras import RealDictCursor
from werkzeug.exceptions import HTTPException


app = Flask(__name__)


def getenv(key, fallback):
    value = os.getenv(key)
    return fallback if value is None or value.strip() == "" else value


PORT = int(getenv("PORT", "8080"))


def database_url():
    explicit_url = os.getenv("DATABASE_URL")
    if explicit_url:
        return explicit_url

    java_url = os.getenv("DB_URL")
    if java_url and java_url.startswith("jdbc:postgresql://"):
        host_and_database = java_url.replace("jdbc:postgresql://", "", 1)
        user = quote_plus(getenv("DB_USER", "postgres"))
        password = quote_plus(getenv("DB_PASSWORD", "postgres"))
        return f"postgresql://{user}:{password}@{host_and_database}"

    host = getenv("DB_HOST", "localhost")
    db_port = getenv("DB_PORT", "5432")
    name = getenv("DB_NAME", "loc004")
    user = quote_plus(getenv("DB_USER", "postgres"))
    password = quote_plus(getenv("DB_PASSWORD", "postgres"))
    return f"postgresql://{user}:{password}@{host}:{db_port}/{name}"


@contextmanager
def connect():
    connection = psycopg2.connect(database_url())
    try:
        yield connection
        connection.commit()
    except Exception:
        connection.rollback()
        raise
    finally:
        connection.close()


@app.after_request
def add_cors(response):
    response.headers["Access-Control-Allow-Origin"] = "*"
    response.headers["Access-Control-Allow-Methods"] = "GET,POST,PUT,PATCH,DELETE,OPTIONS"
    response.headers["Access-Control-Allow-Headers"] = "Content-Type"
    return response


@app.route("/api", methods=["OPTIONS"])
@app.route("/api/<path:_path>", methods=["OPTIONS"])
def handle_options(_path=None):
    return Response(status=204)


@app.get("/")
def api_home():
    return jsonify(
        {
            "mensagem": "LOC004 API Python esta rodando",
            "url_base_do_front": "http://localhost:8080",
            "exemplo": "http://localhost:8080/api/filmes",
        }
    )


@app.get("/api")
def api_index():
    return jsonify(
        {
            "endpoints": [
                "GET /api/clientes",
                "GET /api/generos",
                "GET /api/cores",
                "GET /api/filmes",
                "POST /api/filmes",
                "PUT /api/filmes/{cod_filme}",
                "DELETE /api/filmes/{cod_filme}",
                "GET /api/fitas",
                "POST /api/fitas",
                "PATCH /api/fitas/{cod_fita}/situacao",
                "GET /api/locacoes",
                "POST /api/locacoes",
                "PATCH /api/locacoes/{cod_locacao}/devolucao",
            ]
        }
    )


@app.errorhandler(404)
def handle_not_found(_error):
    return jsonify({"erro": "Endpoint nao encontrado"}), 404


@app.errorhandler(ValueError)
def handle_bad_request(error):
    return jsonify({"erro": str(error)}), 400


@app.errorhandler(psycopg2.Error)
def handle_database_error(error):
    status = 409 if getattr(error, "pgcode", None) == "23503" else 500
    return jsonify({"erro": str(error)}), status


@app.errorhandler(Exception)
def handle_unexpected_error(error):
    if isinstance(error, HTTPException):
        return error
    return jsonify({"erro": f"Erro interno: {error}"}), 500


def serialize(value):
    if isinstance(value, Decimal):
        return float(value)
    if isinstance(value, datetime):
        return value.isoformat()
    if isinstance(value, date):
        return value.isoformat()
    return value


def serialize_row(row):
    return {key: serialize(value) for key, value in dict(row).items()}


def query(sql, params=None):
    with connect() as connection:
        with connection.cursor(cursor_factory=RealDictCursor) as cursor:
            cursor.execute(sql, params or ())
            return [serialize_row(row) for row in cursor.fetchall()]


def json_body():
    body = request.get_json(silent=True)
    if body is None:
        return {}
    if not isinstance(body, dict):
        raise ValueError("JSON invalido")
    return body


def required_string(body, key):
    value = body.get(key)
    if value is None or str(value).strip() == "":
        raise ValueError(f"Campo obrigatorio: {key}")
    return str(value)


def required_int(body, key):
    value = body.get(key)
    if value is None:
        raise ValueError(f"Campo obrigatorio: {key}")
    return int(value)


def optional_int(body, key):
    value = body.get(key)
    return None if value in (None, "") else int(value)


def required_decimal(body, key):
    value = body.get(key)
    if value is None:
        raise ValueError(f"Campo obrigatorio: {key}")
    return Decimal(str(value))


def required_date(body, key):
    return date.fromisoformat(required_string(body, key))


def required_datetime(body, key):
    return datetime.fromisoformat(required_string(body, key))


def insert_with_optional_id(cursor, table, id_column, fields, values, provided_id):
    if provided_id is None:
        columns = ", ".join(fields)
        placeholders = ", ".join(["%s"] * len(fields))
        sql = f"INSERT INTO {table} ({columns}) VALUES ({placeholders}) RETURNING {id_column}"
        cursor.execute(sql, values)
    else:
        columns = ", ".join([id_column] + fields)
        placeholders = ", ".join(["%s"] * (len(fields) + 1))
        sql = f"INSERT INTO {table} ({columns}) VALUES ({placeholders}) RETURNING {id_column}"
        cursor.execute(sql, [provided_id] + values)

    return cursor.fetchone()[0]


@app.get("/api/clientes")
def listar_clientes():
    sql = """
        SELECT cod_cliente, nom_cliente, cid_cliente, uf_cliente
        FROM cliente
        ORDER BY nom_cliente
        LIMIT 200
    """
    return jsonify(query(sql))


@app.get("/api/generos")
def listar_generos():
    return jsonify(query("SELECT cod_genero, nom_genero FROM genero ORDER BY nom_genero"))


@app.get("/api/cores")
def listar_cores():
    return jsonify(query("SELECT cod_cor, nom_cor, val_fita FROM cor ORDER BY nom_cor"))


@app.get("/api/filmes")
def listar_filmes():
    sql = """
        SELECT cod_filme, nom_filme, cod_cor, cod_genero
        FROM filme
        ORDER BY cod_filme DESC
        LIMIT 400
    """
    return jsonify(query(sql))


@app.post("/api/filmes")
def criar_filme():
    body = json_body()

    with connect() as connection:
        with connection.cursor() as cursor:
            body["cod_filme"] = insert_with_optional_id(
                cursor,
                "filme",
                "cod_filme",
                ["nom_filme", "cod_cor", "cod_genero"],
                [
                    required_string(body, "nom_filme"),
                    required_string(body, "cod_cor"),
                    required_int(body, "cod_genero"),
                ],
                optional_int(body, "cod_filme"),
            )

    return jsonify(body), 201


@app.put("/api/filmes/<int:filme_id>")
def atualizar_filme(filme_id):
    body = json_body()
    sql = """
        UPDATE filme
        SET nom_filme = %s, cod_cor = %s, cod_genero = %s
        WHERE cod_filme = %s
    """

    with connect() as connection:
        with connection.cursor() as cursor:
            cursor.execute(
                sql,
                (
                    required_string(body, "nom_filme"),
                    required_string(body, "cod_cor"),
                    required_int(body, "cod_genero"),
                    filme_id,
                ),
            )
            if cursor.rowcount == 0:
                raise ValueError("Filme nao encontrado")

    body["cod_filme"] = filme_id
    return jsonify(body)


@app.delete("/api/filmes/<int:filme_id>")
def excluir_filme(filme_id):
    with connect() as connection:
        with connection.cursor() as cursor:
            cursor.execute("DELETE FROM filme WHERE cod_filme = %s", (filme_id,))
            if cursor.rowcount == 0:
                raise ValueError("Filme nao encontrado")

    return Response(status=204)


@app.get("/api/fitas")
def listar_fitas():
    sql = """
        SELECT cod_fita, cod_filme, sit_fita, dat_aquisicao
        FROM fita
        ORDER BY cod_fita DESC
        LIMIT 400
    """
    return jsonify(query(sql))


@app.post("/api/fitas")
def criar_fita():
    body = json_body()

    with connect() as connection:
        with connection.cursor() as cursor:
            body["cod_fita"] = insert_with_optional_id(
                cursor,
                "fita",
                "cod_fita",
                ["cod_filme", "sit_fita", "dat_aquisicao"],
                [
                    required_int(body, "cod_filme"),
                    required_int(body, "sit_fita"),
                    required_date(body, "dat_aquisicao"),
                ],
                optional_int(body, "cod_fita"),
            )

    return jsonify(body), 201


@app.patch("/api/fitas/<int:fita_id>/situacao")
def atualizar_situacao_fita(fita_id):
    body = json_body()
    situacao = required_int(body, "sit_fita")

    with connect() as connection:
        with connection.cursor() as cursor:
            cursor.execute("UPDATE fita SET sit_fita = %s WHERE cod_fita = %s", (situacao, fita_id))
            if cursor.rowcount == 0:
                raise ValueError("Fita nao encontrada")

    return jsonify({"cod_fita": fita_id, "sit_fita": situacao})


@app.get("/api/locacoes")
def listar_locacoes():
    sql = """
        SELECT cod_locacao, cod_cliente, cod_fita, dat_locacao,
               dat_prevista_devolucao, dat_devolucao, val_locacao
        FROM locacao
        ORDER BY cod_locacao DESC
        LIMIT 200
    """
    return jsonify(query(sql))


@app.post("/api/locacoes")
def criar_locacao():
    body = json_body()

    with connect() as connection:
        with connection.cursor() as cursor:
            body["cod_locacao"] = insert_with_optional_id(
                cursor,
                "locacao",
                "cod_locacao",
                [
                    "cod_cliente",
                    "cod_fita",
                    "dat_locacao",
                    "dat_prevista_devolucao",
                    "dat_devolucao",
                    "val_locacao",
                ],
                [
                    required_int(body, "cod_cliente"),
                    required_int(body, "cod_fita"),
                    required_datetime(body, "dat_locacao"),
                    required_datetime(body, "dat_prevista_devolucao"),
                    None,
                    required_decimal(body, "val_locacao"),
                ],
                optional_int(body, "cod_locacao"),
            )
            body["dat_devolucao"] = None

            cursor.execute("UPDATE fita SET sit_fita = 2 WHERE cod_fita = %s", (required_int(body, "cod_fita"),))

    return jsonify(body), 201


@app.patch("/api/locacoes/<int:locacao_id>/devolucao")
def devolver_locacao(locacao_id):
    body = json_body()
    devolucao = required_datetime(body, "dat_devolucao")

    with connect() as connection:
        with connection.cursor() as cursor:
            cursor.execute("SELECT cod_fita FROM locacao WHERE cod_locacao = %s", (locacao_id,))
            row = cursor.fetchone()
            if row is None:
                raise ValueError("Locacao nao encontrada")

            fita_id = row[0]
            cursor.execute(
                "UPDATE locacao SET dat_devolucao = %s WHERE cod_locacao = %s",
                (devolucao, locacao_id),
            )
            cursor.execute("UPDATE fita SET sit_fita = 1 WHERE cod_fita = %s", (fita_id,))

    return jsonify(
        {
            "cod_locacao": locacao_id,
            "cod_fita": fita_id,
            "dat_devolucao": body.get("dat_devolucao"),
        }
    )


if __name__ == "__main__":
    print(f"LOC004 API Python rodando em http://localhost:{PORT}")
    print(f"Banco: {database_url()}")
    app.run(host="0.0.0.0", port=PORT)
