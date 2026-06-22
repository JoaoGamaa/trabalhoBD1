const API_STORAGE_KEY = "loc004-api-url";

const tapeStatuses = [
  { value: 1, label: "Disponivel", className: "available" },
  { value: 2, label: "Locada", className: "rented" },
  { value: 3, label: "Manutencao", className: "maintenance" },
];

const state = {
  apiBaseUrl: normalizeApiBaseUrl(localStorage.getItem(API_STORAGE_KEY) || "http://localhost:8080"),
  apiOnline: false,
  dataMode: "sample",
  lastLoadError: "",
  activeView: "dashboard",
  search: "",
  data: {
    clientes: [],
    generos: [],
    cores: [],
    filmes: [],
    fitas: [],
    locacoes: [],
  },
};

const seedData = {
  clientes: [
    { cod_cliente: 101, nom_cliente: "Ana Clara Souza", cid_cliente: "Colatina", uf_cliente: "ES" },
    { cod_cliente: 102, nom_cliente: "Bruno Almeida", cid_cliente: "Linhares", uf_cliente: "ES" },
    { cod_cliente: 103, nom_cliente: "Carla Martins", cid_cliente: "Vitoria", uf_cliente: "ES" },
    { cod_cliente: 104, nom_cliente: "Daniel Rocha", cid_cliente: "Baixo Guandu", uf_cliente: "ES" },
    { cod_cliente: 105, nom_cliente: "Elisa Barbosa", cid_cliente: "Colatina", uf_cliente: "ES" },
    { cod_cliente: 106, nom_cliente: "Felipe Duarte", cid_cliente: "Linhares", uf_cliente: "ES" },
    { cod_cliente: 107, nom_cliente: "Gabriela Nunes", cid_cliente: "Vitoria", uf_cliente: "ES" },
    { cod_cliente: 108, nom_cliente: "Helena Prado", cid_cliente: "Serra", uf_cliente: "ES" },
  ],
  generos: [
    { cod_genero: 1, nom_genero: "Acao" },
    { cod_genero: 2, nom_genero: "Comedia" },
    { cod_genero: 3, nom_genero: "Drama" },
    { cod_genero: 4, nom_genero: "Romance" },
    { cod_genero: 5, nom_genero: "Ficcao" },
    { cod_genero: 6, nom_genero: "Terror" },
    { cod_genero: 7, nom_genero: "Documentario" },
    { cod_genero: 8, nom_genero: "Infantil" },
    { cod_genero: 9, nom_genero: "Aventura" },
    { cod_genero: 10, nom_genero: "Suspense" },
  ],
  cores: [
    { cod_cor: "AZ", nom_cor: "Azul", val_fita: 3.5 },
    { cod_cor: "VM", nom_cor: "Vermelha", val_fita: 5 },
    { cod_cor: "DR", nom_cor: "Dourada", val_fita: 7.5 },
    { cod_cor: "PR", nom_cor: "Prata", val_fita: 6 },
    { cod_cor: "VD", nom_cor: "Verde", val_fita: 4 },
  ],
  filmes: [
    { cod_filme: 1, nom_filme: "Central do Brasil", cod_cor: "AZ", cod_genero: 3 },
    { cod_filme: 2, nom_filme: "O Auto da Compadecida", cod_cor: "VM", cod_genero: 2 },
    { cod_filme: 3, nom_filme: "Cidade de Deus", cod_cor: "DR", cod_genero: 1 },
    { cod_filme: 4, nom_filme: "Tropa de Elite", cod_cor: "PR", cod_genero: 1 },
    { cod_filme: 5, nom_filme: "Minha Mae e uma Peca", cod_cor: "VM", cod_genero: 2 },
    { cod_filme: 6, nom_filme: "O Menino e o Mundo", cod_cor: "VD", cod_genero: 8 },
    { cod_filme: 7, nom_filme: "Bacurau", cod_cor: "DR", cod_genero: 10 },
    { cod_filme: 8, nom_filme: "Que Horas Ela Volta?", cod_cor: "AZ", cod_genero: 3 },
    { cod_filme: 9, nom_filme: "A Vida Invisivel", cod_cor: "PR", cod_genero: 4 },
    { cod_filme: 10, nom_filme: "O Homem do Futuro", cod_cor: "VD", cod_genero: 5 },
  ],
  fitas: [
    { cod_fita: 11, cod_filme: 1, sit_fita: 1, dat_aquisicao: "2026-03-12" },
    { cod_fita: 12, cod_filme: 1, sit_fita: 3, dat_aquisicao: "2026-04-02" },
    { cod_fita: 13, cod_filme: 2, sit_fita: 1, dat_aquisicao: "2026-02-16" },
    { cod_fita: 14, cod_filme: 3, sit_fita: 2, dat_aquisicao: "2026-01-21" },
    { cod_fita: 15, cod_filme: 4, sit_fita: 1, dat_aquisicao: "2026-02-02" },
    { cod_fita: 16, cod_filme: 5, sit_fita: 1, dat_aquisicao: "2026-02-18" },
    { cod_fita: 17, cod_filme: 6, sit_fita: 1, dat_aquisicao: "2026-03-03" },
    { cod_fita: 18, cod_filme: 7, sit_fita: 2, dat_aquisicao: "2026-03-09" },
    { cod_fita: 19, cod_filme: 8, sit_fita: 1, dat_aquisicao: "2026-04-13" },
    { cod_fita: 20, cod_filme: 9, sit_fita: 3, dat_aquisicao: "2026-04-22" },
    { cod_fita: 21, cod_filme: 10, sit_fita: 1, dat_aquisicao: "2026-05-04" },
    { cod_fita: 22, cod_filme: 2, sit_fita: 2, dat_aquisicao: "2026-05-11" },
  ],
  locacoes: [
    {
      cod_locacao: 501,
      cod_cliente: 102,
      cod_fita: 14,
      dat_locacao: "2026-05-22T18:30",
      dat_prevista_devolucao: "2026-05-25T18:30",
      dat_devolucao: null,
      val_locacao: 7.5,
    },
    {
      cod_locacao: 502,
      cod_cliente: 104,
      cod_fita: 18,
      dat_locacao: "2026-05-23T15:20",
      dat_prevista_devolucao: "2026-05-26T15:20",
      dat_devolucao: null,
      val_locacao: 7.5,
    },
    {
      cod_locacao: 503,
      cod_cliente: 101,
      cod_fita: 13,
      dat_locacao: "2026-05-18T10:00",
      dat_prevista_devolucao: "2026-05-20T10:00",
      dat_devolucao: "2026-05-20T09:40",
      val_locacao: 5,
    },
    {
      cod_locacao: 504,
      cod_cliente: 107,
      cod_fita: 22,
      dat_locacao: "2026-05-24T19:10",
      dat_prevista_devolucao: "2026-05-27T19:10",
      dat_devolucao: null,
      val_locacao: 5,
    },
    {
      cod_locacao: 505,
      cod_cliente: 106,
      cod_fita: 16,
      dat_locacao: "2026-05-12T16:00",
      dat_prevista_devolucao: "2026-05-15T16:00",
      dat_devolucao: "2026-05-15T14:35",
      val_locacao: 5,
    },
  ],
};

const els = {};

document.addEventListener("DOMContentLoaded", async () => {
  cacheElements();
  bindEvents();
  setDefaultDates();
  await loadData();
  hydrateControls();
  renderAll();
  bootAnimations();
});

function cacheElements() {
  Object.assign(els, {
    navItems: document.querySelectorAll(".nav-item"),
    jumpButtons: document.querySelectorAll("[data-view-jump]"),
    viewTitle: document.querySelector("#viewTitle"),
    views: document.querySelectorAll(".view"),
    globalSearch: document.querySelector("#globalSearch"),
    apiButton: document.querySelector("#apiButton"),
    apiDialog: document.querySelector("#apiDialog"),
    apiForm: document.querySelector("#apiForm"),
    apiBaseUrl: document.querySelector("#apiBaseUrl"),
    apiStatus: document.querySelector("#apiStatus"),
    apiStatusDetail: document.querySelector("#apiStatusDetail"),
    dataSourceTitle: document.querySelector("#dataSourceTitle"),
    dataSourceText: document.querySelector("#dataSourceText"),
    toast: document.querySelector("#toast"),
    metricFilmes: document.querySelector("#metricFilmes"),
    metricDisponiveis: document.querySelector("#metricDisponiveis"),
    metricAbertas: document.querySelector("#metricAbertas"),
    metricReceita: document.querySelector("#metricReceita"),
    featuredFilms: document.querySelector("#featuredFilms"),
    rentalTimeline: document.querySelector("#rentalTimeline"),
    filmForm: document.querySelector("#filmForm"),
    filmFormTitle: document.querySelector("#filmFormTitle"),
    filmId: document.querySelector("#filmId"),
    filmName: document.querySelector("#filmName"),
    filmGenre: document.querySelector("#filmGenre"),
    filmColor: document.querySelector("#filmColor"),
    filmTable: document.querySelector("#filmTable"),
    filmCount: document.querySelector("#filmCount"),
    clearFilm: document.querySelector("#clearFilm"),
    tapeForm: document.querySelector("#tapeForm"),
    tapeFilm: document.querySelector("#tapeFilm"),
    tapeStatus: document.querySelector("#tapeStatus"),
    tapeDate: document.querySelector("#tapeDate"),
    tapeTable: document.querySelector("#tapeTable"),
    tapeCount: document.querySelector("#tapeCount"),
    rentalForm: document.querySelector("#rentalForm"),
    rentalClient: document.querySelector("#rentalClient"),
    rentalTape: document.querySelector("#rentalTape"),
    rentalDate: document.querySelector("#rentalDate"),
    rentalDueDate: document.querySelector("#rentalDueDate"),
    rentalValue: document.querySelector("#rentalValue"),
    rentalTable: document.querySelector("#rentalTable"),
    rentalCount: document.querySelector("#rentalCount"),
  });
}

function bindEvents() {
  els.navItems.forEach((button) => {
    button.addEventListener("click", () => setView(button.dataset.view));
  });

  els.jumpButtons.forEach((button) => {
    button.addEventListener("click", () => setView(button.dataset.viewJump));
  });

  els.globalSearch.addEventListener("input", (event) => {
    state.search = event.target.value.trim().toLowerCase();
    renderTables();
  });

  els.apiButton.addEventListener("click", () => {
    els.apiBaseUrl.value = state.apiBaseUrl;
    els.apiDialog.showModal();
    animateDialog();
  });

  els.apiForm.addEventListener("submit", async (event) => {
    event.preventDefault();
    state.apiBaseUrl = normalizeApiBaseUrl(els.apiBaseUrl.value || "http://localhost:8080");
    els.apiBaseUrl.value = state.apiBaseUrl;
    localStorage.setItem(API_STORAGE_KEY, state.apiBaseUrl);
    els.apiDialog.close();
    await loadData();
    hydrateControls();
    renderAll();
    showToast("URL da API atualizada.");
  });

  els.filmForm.addEventListener("submit", handleFilmSubmit);
  els.clearFilm.addEventListener("click", resetFilmForm);
  els.tapeForm.addEventListener("submit", handleTapeSubmit);
  els.rentalForm.addEventListener("submit", handleRentalSubmit);
  els.rentalTape.addEventListener("change", updateRentalValueFromTape);
}

function setDefaultDates() {
  const now = new Date();
  const due = new Date(now);
  due.setDate(due.getDate() + 2);
  els.tapeDate.value = formatDate(now);
  els.rentalDate.value = formatDateTimeInput(now);
  els.rentalDueDate.value = formatDateTimeInput(due);
}

async function loadData() {
  const endpoints = ["clientes", "generos", "cores", "filmes", "fitas", "locacoes"];

  try {
    const result = await Promise.all(endpoints.map((endpoint) => apiGet(`/api/${endpoint}`)));
    endpoints.forEach((endpoint, index) => {
      state.data[endpoint] = Array.isArray(result[index]) ? result[index] : [];
    });
    state.apiOnline = true;
    state.dataMode = "api";
    state.lastLoadError = "";
  } catch (error) {
    state.data = structuredClone(seedData);
    state.apiOnline = false;
    state.dataMode = "sample";
    state.lastLoadError = error.message || "API indisponivel";
  }

  updateApiStatus();
}

async function apiGet(path) {
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 2500);

  try {
    const response = await fetch(`${state.apiBaseUrl}${path}`, { signal: controller.signal });
    if (!response.ok) throw new Error(await responseError(response, "API indisponivel"));
    return response.json();
  } finally {
    clearTimeout(timeout);
  }
}

async function apiSend(path, method, payload) {
  if (!state.apiOnline) return null;

  const response = await fetch(`${state.apiBaseUrl}${path}`, {
    method,
    headers: { "Content-Type": "application/json" },
    body: payload ? JSON.stringify(payload) : undefined,
  });

  if (!response.ok) throw new Error(await responseError(response, "Operacao recusada pela API"));
  return response.status === 204 ? null : response.json();
}

function hydrateControls() {
  fillSelect(els.filmGenre, state.data.generos, "cod_genero", "nom_genero");
  fillSelect(els.filmColor, state.data.cores, "cod_cor", (cor) => `${cor.nom_cor} - ${money(cor.val_fita)}`);
  fillSelect(els.tapeFilm, state.data.filmes, "cod_filme", "nom_filme");
  fillSelect(els.tapeStatus, tapeStatuses, "value", "label");
  fillSelect(els.rentalClient, state.data.clientes, "cod_cliente", "nom_cliente");
  fillAvailableTapeSelect();
  updateRentalValueFromTape();
}

function fillSelect(select, items, valueKey, labelKey) {
  select.innerHTML = "";

  if (!items.length) {
    const option = document.createElement("option");
    option.value = "";
    option.textContent = "Nenhum registro disponivel";
    option.disabled = true;
    option.selected = true;
    select.append(option);
    select.disabled = true;
    return;
  }

  select.disabled = false;
  items.forEach((item) => {
    const option = document.createElement("option");
    option.value = item[valueKey];
    option.textContent = typeof labelKey === "function" ? labelKey(item) : item[labelKey];
    select.append(option);
  });
}

function fillAvailableTapeSelect() {
  const availableTapes = state.data.fitas.filter((tape) => Number(tape.sit_fita) === 1);
  els.rentalTape.innerHTML = "";

  if (!availableTapes.length) {
    const option = document.createElement("option");
    option.value = "";
    option.textContent = "Nenhuma fita disponivel";
    option.disabled = true;
    option.selected = true;
    els.rentalTape.append(option);
    els.rentalTape.disabled = true;
    return;
  }

  els.rentalTape.disabled = false;
  availableTapes.forEach((tape) => {
    const option = document.createElement("option");
    const film = findFilm(tape.cod_filme);
    option.value = tape.cod_fita;
    option.textContent = `#${tape.cod_fita} - ${film?.nom_filme || "Filme removido"}`;
    els.rentalTape.append(option);
  });
}

function renderAll() {
  renderDashboard();
  renderTables();
  hydrateControls();
  refreshIcons();
}

function renderDashboard() {
  const availableTapes = state.data.fitas.filter((tape) => Number(tape.sit_fita) === 1);
  const openRentals = state.data.locacoes.filter((rental) => !rental.dat_devolucao);
  const revenue = openRentals.reduce((sum, rental) => sum + Number(rental.val_locacao || 0), 0);

  els.metricFilmes.textContent = state.data.filmes.length;
  els.metricDisponiveis.textContent = availableTapes.length;
  els.metricAbertas.textContent = openRentals.length;
  els.metricReceita.textContent = money(revenue);

  els.featuredFilms.innerHTML = state.data.filmes
    .slice(0, 4)
    .map((film) => {
      const copies = state.data.fitas.filter((tape) => Number(tape.cod_filme) === Number(film.cod_filme));
      return `
        <article class="featured-item">
          <strong>${escapeHtml(film.nom_filme)}</strong>
          <div class="meta-row">
            <span>${escapeHtml(findGenre(film.cod_genero)?.nom_genero || "-")}</span>
            <span>${copies.length} fita${copies.length === 1 ? "" : "s"}</span>
            <span>${money(findColor(film.cod_cor)?.val_fita || 0)}</span>
          </div>
        </article>
      `;
    })
    .join("") || emptyBlock("Nenhum filme encontrado.");

  els.rentalTimeline.innerHTML = state.data.locacoes
    .slice()
    .sort((a, b) => Number(b.cod_locacao) - Number(a.cod_locacao))
    .slice(0, 5)
    .map((rental) => {
      const tape = findTape(rental.cod_fita);
      const client = findClient(rental.cod_cliente);
      const film = tape ? findFilm(tape.cod_filme) : null;
      return `
        <article class="timeline-item">
          <strong>${escapeHtml(client?.nom_cliente || "Cliente")}</strong>
          <div class="meta-row">
            <span>${escapeHtml(film?.nom_filme || "Fita")}</span>
            ${statusTag(rental.dat_devolucao ? "Devolvida" : "Aberta", rental.dat_devolucao ? "closed" : "rented")}
          </div>
        </article>
      `;
    })
    .join("") || emptyBlock("Nenhuma locacao registrada.");
}

function renderTables() {
  renderFilmTable();
  renderTapeTable();
  renderRentalTable();
  refreshIcons();
}

function renderFilmTable() {
  const films = filterItems(state.data.filmes, (film) => [
    film.cod_filme,
    film.nom_filme,
    findGenre(film.cod_genero)?.nom_genero,
    findColor(film.cod_cor)?.nom_cor,
  ]);

  els.filmCount.textContent = itemCount(films.length);
  els.filmTable.innerHTML = films.length
    ? films.map((film) => `
        <tr>
          <td>#${film.cod_filme}</td>
          <td><strong>${escapeHtml(film.nom_filme)}</strong></td>
          <td>${escapeHtml(findGenre(film.cod_genero)?.nom_genero || "-")}</td>
          <td>${escapeHtml(findColor(film.cod_cor)?.nom_cor || "-")}</td>
          <td>
            <div class="row-actions">
              <button class="icon-button" type="button" aria-label="Editar filme" onclick="editFilm(${film.cod_filme})">
                <i data-lucide="pencil"></i>
              </button>
              <button class="icon-button" type="button" aria-label="Excluir filme" onclick="deleteFilm(${film.cod_filme})">
                <i data-lucide="trash-2"></i>
              </button>
            </div>
          </td>
        </tr>
      `).join("")
    : emptyRow(5);
}

function renderTapeTable() {
  const tapes = filterItems(state.data.fitas, (tape) => [
    tape.cod_fita,
    findFilm(tape.cod_filme)?.nom_filme,
    tape.dat_aquisicao,
    getTapeStatus(tape.sit_fita).label,
  ]);

  els.tapeCount.textContent = itemCount(tapes.length);
  els.tapeTable.innerHTML = tapes.length
    ? tapes.map((tape) => {
        const status = getTapeStatus(tape.sit_fita);
        return `
          <tr>
            <td>#${tape.cod_fita}</td>
            <td><strong>${escapeHtml(findFilm(tape.cod_filme)?.nom_filme || "-")}</strong></td>
            <td>${formatDisplayDate(tape.dat_aquisicao)}</td>
            <td>
              <select class="status-select" onchange="updateTapeStatus(${tape.cod_fita}, this.value)">
                ${tapeStatuses.map((item) => `
                  <option value="${item.value}" ${Number(item.value) === Number(status.value) ? "selected" : ""}>
                    ${item.label}
                  </option>
                `).join("")}
              </select>
            </td>
          </tr>
        `;
      }).join("")
    : emptyRow(4);
}

function renderRentalTable() {
  const rentals = filterItems(state.data.locacoes, (rental) => {
    const tape = findTape(rental.cod_fita);
    return [
      rental.cod_locacao,
      findClient(rental.cod_cliente)?.nom_cliente,
      tape ? findFilm(tape.cod_filme)?.nom_filme : "",
      rental.dat_prevista_devolucao,
      rental.dat_devolucao ? "Devolvida" : "Aberta",
    ];
  });

  els.rentalCount.textContent = itemCount(rentals.length);
  els.rentalTable.innerHTML = rentals.length
    ? rentals.map((rental) => {
        const tape = findTape(rental.cod_fita);
        const film = tape ? findFilm(tape.cod_filme) : null;
        const isOpen = !rental.dat_devolucao;
        return `
          <tr>
            <td>#${rental.cod_locacao}</td>
            <td><strong>${escapeHtml(findClient(rental.cod_cliente)?.nom_cliente || "-")}</strong></td>
            <td>${tape ? `#${tape.cod_fita}` : "-"} ${escapeHtml(film?.nom_filme || "")}</td>
            <td>${formatDisplayDateTime(rental.dat_prevista_devolucao)}</td>
            <td>${statusTag(isOpen ? "Aberta" : "Devolvida", isOpen ? "rented" : "closed")}</td>
            <td>
              ${isOpen ? `
                <button class="ghost-button" type="button" onclick="returnRental(${rental.cod_locacao})">
                  <i data-lucide="undo-2"></i>
                  <span>Devolver</span>
                </button>
              ` : `<span class="muted">-</span>`}
            </td>
          </tr>
        `;
      }).join("")
    : emptyRow(6);
}

async function handleFilmSubmit(event) {
  event.preventDefault();

  const editingId = Number(els.filmId.value);
  const payload = {
    cod_filme: editingId || nextId(state.data.filmes, "cod_filme"),
    nom_filme: els.filmName.value.trim(),
    cod_genero: Number(els.filmGenre.value),
    cod_cor: els.filmColor.value,
  };

  if (!payload.nom_filme) {
    showToast("Informe o nome do filme.");
    return;
  }

  try {
    if (editingId) {
      await apiSend(`/api/filmes/${editingId}`, "PUT", payload);
      state.data.filmes = state.data.filmes.map((film) => Number(film.cod_filme) === editingId ? payload : film);
      showToast("Filme atualizado.");
    } else {
      const created = await apiSend("/api/filmes", "POST", payload);
      state.data.filmes.push(created || payload);
      showToast("Filme incluido.");
    }

    resetFilmForm();
    renderAll();
    animateRows(els.filmTable);
  } catch (error) {
    showToast(error.message || "Nao foi possivel salvar na API.");
  }
}

function editFilm(id) {
  const film = findFilm(id);
  if (!film) return;

  els.filmId.value = film.cod_filme;
  els.filmName.value = film.nom_filme;
  els.filmGenre.value = film.cod_genero;
  els.filmColor.value = film.cod_cor;
  els.filmFormTitle.textContent = "Editar filme";
  setView("filmes");
  showToast("Filme carregado para edicao.");
}

async function deleteFilm(id) {
  const hasTape = state.data.fitas.some((tape) => Number(tape.cod_filme) === Number(id));
  if (hasTape) {
    showToast("Esse filme possui fitas cadastradas.");
    return;
  }

  try {
    await apiSend(`/api/filmes/${id}`, "DELETE");
    state.data.filmes = state.data.filmes.filter((film) => Number(film.cod_filme) !== Number(id));
    renderAll();
    showToast("Filme excluido.");
  } catch (error) {
    showToast(error.message || "Nao foi possivel excluir na API.");
  }
}

function resetFilmForm() {
  els.filmForm.reset();
  els.filmId.value = "";
  els.filmFormTitle.textContent = "Novo filme";
  if (state.data.generos[0]) els.filmGenre.value = state.data.generos[0].cod_genero;
  if (state.data.cores[0]) els.filmColor.value = state.data.cores[0].cod_cor;
}

async function handleTapeSubmit(event) {
  event.preventDefault();

  const payload = {
    cod_fita: nextId(state.data.fitas, "cod_fita"),
    cod_filme: Number(els.tapeFilm.value),
    sit_fita: Number(els.tapeStatus.value),
    dat_aquisicao: els.tapeDate.value,
  };

  try {
    const created = await apiSend("/api/fitas", "POST", payload);
    state.data.fitas.push(created || payload);
    els.tapeForm.reset();
    setDefaultDates();
    renderAll();
    animateRows(els.tapeTable);
    showToast("Fita incluida.");
  } catch (error) {
    showToast(error.message || "Nao foi possivel incluir na API.");
  }
}

async function updateTapeStatus(id, statusValue) {
  const tape = findTape(id);
  if (!tape) return;

  const nextStatus = Number(statusValue);

  try {
    await apiSend(`/api/fitas/${id}/situacao`, "PATCH", { sit_fita: nextStatus });
    tape.sit_fita = nextStatus;
    fillAvailableTapeSelect();
    renderDashboard();
    renderRentalTable();
    updateRentalValueFromTape();
    showToast("Situacao da fita atualizada.");
  } catch (error) {
    showToast(error.message || "Nao foi possivel atualizar na API.");
    renderTapeTable();
  }
}

async function handleRentalSubmit(event) {
  event.preventDefault();

  const tape = findTape(Number(els.rentalTape.value));
  if (!tape) {
    showToast("Selecione uma fita disponivel.");
    return;
  }

  const payload = {
    cod_locacao: nextId(state.data.locacoes, "cod_locacao"),
    cod_cliente: Number(els.rentalClient.value),
    cod_fita: tape.cod_fita,
    dat_locacao: els.rentalDate.value,
    dat_prevista_devolucao: els.rentalDueDate.value,
    dat_devolucao: null,
    val_locacao: Number(els.rentalValue.value),
  };

  try {
    const created = await apiSend("/api/locacoes", "POST", payload);
    state.data.locacoes.push(created || payload);
    tape.sit_fita = 2;
    await apiSend(`/api/fitas/${tape.cod_fita}/situacao`, "PATCH", { sit_fita: 2 });
    setDefaultDates();
    renderAll();
    animateRows(els.rentalTable);
    showToast("Locacao registrada.");
  } catch (error) {
    showToast(error.message || "Nao foi possivel registrar na API.");
  }
}

async function returnRental(id) {
  const rental = state.data.locacoes.find((item) => Number(item.cod_locacao) === Number(id));
  if (!rental) return;

  const tape = findTape(rental.cod_fita);
  const returnedAt = formatDateTimeInput(new Date());

  try {
    await apiSend(`/api/locacoes/${id}/devolucao`, "PATCH", { dat_devolucao: returnedAt });
    rental.dat_devolucao = returnedAt;
    if (tape) {
      tape.sit_fita = 1;
      await apiSend(`/api/fitas/${tape.cod_fita}/situacao`, "PATCH", { sit_fita: 1 });
    }
    renderAll();
    showToast("Devolucao registrada.");
  } catch (error) {
    showToast(error.message || "Nao foi possivel devolver na API.");
  }
}

function updateRentalValueFromTape() {
  const tape = findTape(Number(els.rentalTape.value));
  const film = tape ? findFilm(tape.cod_filme) : null;
  const color = film ? findColor(film.cod_cor) : null;
  els.rentalValue.value = color ? Number(color.val_fita).toFixed(2) : "0.00";
}

async function responseError(response, fallback) {
  try {
    const data = await response.json();
    return data.erro || fallback;
  } catch {
    return fallback;
  }
}

function normalizeApiBaseUrl(value) {
  const fallback = "http://localhost:8080";
  const cleaned = String(value || fallback).trim().replace(/\/+$/, "");
  return cleaned.replace(/\/api$/i, "") || fallback;
}

function setView(viewName) {
  state.activeView = viewName;

  els.navItems.forEach((button) => button.classList.toggle("active", button.dataset.view === viewName));
  els.views.forEach((view) => {
    const isActive = view.id === `${viewName}View`;
    view.classList.toggle("active", isActive);
    if (isActive) els.viewTitle.textContent = view.dataset.title;
  });

  animateView();
}

function filterItems(items, fieldsFactory) {
  if (!state.search) return items;

  return items.filter((item) => {
    const fields = fieldsFactory(item).filter(Boolean).join(" ").toLowerCase();
    return fields.includes(state.search);
  });
}

function findClient(id) {
  return state.data.clientes.find((client) => Number(client.cod_cliente) === Number(id));
}

function findGenre(id) {
  return state.data.generos.find((genre) => Number(genre.cod_genero) === Number(id));
}

function findColor(id) {
  return state.data.cores.find((color) => String(color.cod_cor).trim() === String(id).trim());
}

function findFilm(id) {
  return state.data.filmes.find((film) => Number(film.cod_filme) === Number(id));
}

function findTape(id) {
  return state.data.fitas.find((tape) => Number(tape.cod_fita) === Number(id));
}

function getTapeStatus(value) {
  return tapeStatuses.find((status) => Number(status.value) === Number(value)) || tapeStatuses[0];
}

function statusTag(label, className) {
  return `<span class="tag ${className}">${label}</span>`;
}

function itemCount(total) {
  return `${total} ${total === 1 ? "item" : "itens"}`;
}

function nextId(items, key) {
  return Math.max(0, ...items.map((item) => Number(item[key]) || 0)) + 1;
}

function money(value) {
  return Number(value || 0).toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
}

function formatDate(value) {
  const date = new Date(value);
  date.setMinutes(date.getMinutes() - date.getTimezoneOffset());
  return date.toISOString().slice(0, 10);
}

function formatDateTimeInput(value) {
  const date = new Date(value);
  date.setMinutes(date.getMinutes() - date.getTimezoneOffset());
  return date.toISOString().slice(0, 16);
}

function formatDisplayDate(value) {
  if (!value) return "-";
  return new Date(`${value}T00:00`).toLocaleDateString("pt-BR");
}

function formatDisplayDateTime(value) {
  if (!value) return "-";
  return new Date(value).toLocaleString("pt-BR", {
    day: "2-digit",
    month: "2-digit",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
}

function emptyRow(colspan) {
  return `<tr><td colspan="${colspan}" class="empty-state">Nenhum registro encontrado</td></tr>`;
}

function emptyBlock(message) {
  return `<div class="empty-state">${escapeHtml(message)}</div>`;
}

function escapeHtml(value) {
  return String(value ?? "")
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}

function updateApiStatus() {
  els.apiStatus.textContent = state.apiOnline ? "API conectada" : "Dados de exemplo";
  els.apiStatus.classList.toggle("online", state.apiOnline);

  if (state.apiOnline) {
    els.apiStatusDetail.textContent = "Dados vindos do PostgreSQL";
    els.dataSourceTitle.textContent = "Dados reais carregados";
    els.dataSourceText.textContent = `A tela esta consultando ${state.apiBaseUrl}. As listas refletem o banco loc004, respeitando os limites de exibicao da API.`;
    return;
  }

  els.apiStatusDetail.textContent = "API nao conectada";
  els.dataSourceTitle.textContent = "Usando dados de exemplo";
  els.dataSourceText.textContent = `A API nao respondeu em ${state.apiBaseUrl}. Por isso o front mostra uma amostra local reduzida para permitir testes de tela.`;
}

function refreshIcons() {
  if (window.lucide) {
    window.lucide.createIcons();
    return;
  }

  const fallbackIcons = {
    "layout-dashboard": "D",
    film: "F",
    "cassette-tape": "T",
    "receipt-text": "R",
    search: "/",
    plug: "API",
    "arrow-right": ">",
    "rotate-ccw": "R",
    save: "S",
    plus: "+",
    "badge-dollar-sign": "$",
    x: "X",
    check: "OK",
    pencil: "E",
    "trash-2": "DEL",
    "undo-2": "RET",
  };

  document.querySelectorAll("i[data-lucide]").forEach((icon) => {
    icon.classList.add("icon-fallback");
    icon.textContent = fallbackIcons[icon.dataset.lucide] || "";
  });
}

function showToast(message) {
  els.toast.textContent = message;

  if (window.gsap) {
    gsap.killTweensOf(els.toast);
    gsap.to(els.toast, { opacity: 1, y: 0, duration: 0.25, ease: "power2.out" });
    gsap.to(els.toast, { opacity: 0, y: 16, duration: 0.25, delay: 2.4, ease: "power2.in" });
    return;
  }

  els.toast.style.opacity = 1;
  setTimeout(() => {
    els.toast.style.opacity = 0;
  }, 2600);
}

function bootAnimations() {
  refreshIcons();

  if (!window.gsap) return;

  gsap.from(".sidebar", { x: -24, opacity: 0, duration: 0.55, ease: "power3.out" });
  gsap.from(".topbar", { y: -16, opacity: 0, duration: 0.5, delay: 0.08, ease: "power3.out" });
  gsap.from(".metric", { y: 18, opacity: 0, duration: 0.45, stagger: 0.06, delay: 0.14, ease: "power3.out" });
  gsap.from(".summary-layout .panel", { y: 18, opacity: 0, duration: 0.45, stagger: 0.08, delay: 0.28, ease: "power3.out" });
}

function animateView() {
  if (!window.gsap) return;

  const view = document.querySelector(".view.active");
  gsap.fromTo(view, { y: 12, opacity: 0 }, { y: 0, opacity: 1, duration: 0.28, ease: "power2.out" });
}

function animateRows(tableBody) {
  if (!window.gsap) return;

  gsap.from(tableBody.querySelectorAll("tr"), {
    y: 10,
    opacity: 0,
    duration: 0.25,
    stagger: 0.025,
    ease: "power2.out",
  });
}

function animateDialog() {
  if (!window.gsap) return;

  gsap.fromTo(".api-dialog", { y: 12, opacity: 0 }, { y: 0, opacity: 1, duration: 0.22, ease: "power2.out" });
}

window.editFilm = editFilm;
window.deleteFilm = deleteFilm;
window.updateTapeStatus = updateTapeStatus;
window.returnRental = returnRental;
