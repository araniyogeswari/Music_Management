(() => {
  "use strict";

  const API_BASE =
    window.location.protocol === "http:" || window.location.protocol === "https:"
      ? window.location.port === "1212"
        ? "/api/music-events"
        : `${window.location.protocol}//${window.location.hostname || "localhost"}:1212/api/music-events`
      : "http://localhost:1212/api/music-events";

  const SAMPLE_EVENTS = [
    {
      eventId: 101,
      eventName: "Melody Night Live",
      artistName: "Arijit Singh",
      musicGenre: "Bollywood",
      venue: "Gachibowli Stadium",
      city: "Hyderabad",
      eventDate: "2026-12-15",
      ticketPrice: 2500.0,
      eventStatus: "Upcoming",
    },
    {
      eventId: 102,
      eventName: "Rock the City",
      artistName: "The Local Train",
      musicGenre: "Rock",
      venue: "Hitex Exhibition Center",
      city: "Hyderabad",
      eventDate: "2026-12-20",
      ticketPrice: 1800.0,
      eventStatus: "Upcoming",
    },
    {
      eventId: 103,
      eventName: "Classical Harmony",
      artistName: "Ananya Bhat",
      musicGenre: "Classical",
      venue: "Ravindra Bharathi",
      city: "Hyderabad",
      eventDate: "2026-12-10",
      ticketPrice: 1200.0,
      eventStatus: "Upcoming",
    },
    {
      eventId: 104,
      eventName: "Neon Horizon Tour",
      artistName: "Midnight Synth Collective",
      musicGenre: "Electronic",
      venue: "Jio World Garden",
      city: "Mumbai",
      eventDate: "2027-01-18",
      ticketPrice: 3200.0,
      eventStatus: "On Sale",
    },
  ];

  const GENRE_ACCENTS = [
    "linear-gradient(135deg, rgba(245, 158, 11, 0.25), rgba(244, 63, 94, 0.2))",
    "linear-gradient(135deg, rgba(34, 211, 238, 0.24), rgba(59, 130, 246, 0.2))",
    "linear-gradient(135deg, rgba(168, 85, 247, 0.26), rgba(244, 63, 94, 0.18))",
    "linear-gradient(135deg, rgba(16, 185, 129, 0.24), rgba(34, 211, 238, 0.18))",
    "linear-gradient(135deg, rgba(249, 115, 22, 0.25), rgba(234, 179, 8, 0.18))",
  ];

  const state = {
    events: [],
    loading: false,
    search: "",
    genre: "all",
    status: "all",
    sort: "date-asc",
    view: "grid",
    currency: localStorage.getItem("sonicstage_currency") || "INR",
    theme: localStorage.getItem("sonicstage_theme") || "dark",
    editingId: null,
    deletingId: null,
    detailEventId: null,
    spotlightEventId: null,
  };

  // DOM References
  const el = {
    dbStatusBadge: document.getElementById("dbStatusBadge"),
    dbStatusText: document.getElementById("dbStatusText"),
    btnThemeToggle: document.getElementById("btnThemeToggle"),
    themeIconSun: document.getElementById("themeIconSun"),
    themeIconMoon: document.getElementById("themeIconMoon"),
    btnCurrencyToggle: document.getElementById("btnCurrencyToggle"),
    formCurrencySymbol: document.getElementById("formCurrencySymbol"),

    btnRefresh: document.getElementById("btnRefresh"),
    btnOpenCreate: document.getElementById("btnOpenCreate"),
    btnEmptyCreate: document.getElementById("btnEmptyCreate"),
    btnSeedSamples: document.getElementById("btnSeedSamples"),
    btnResetFilters: document.getElementById("btnResetFilters"),
    btnClearSearch: document.getElementById("btnClearSearch"),
    btnGridView: document.getElementById("btnGridView"),
    btnTableView: document.getElementById("btnTableView"),

    idLookupForm: document.getElementById("idLookupForm"),
    idLookupInput: document.getElementById("idLookupInput"),

    spotlightCountdown: document.getElementById("spotlightCountdown"),
    spotlightTitle: document.getElementById("spotlightTitle"),
    spotlightArtist: document.getElementById("spotlightArtist"),
    spotlightLocation: document.getElementById("spotlightLocation"),
    spotlightPrice: document.getElementById("spotlightPrice"),
    btnSpotlightView: document.getElementById("btnSpotlightView"),
    btnSpotlightCreate: document.getElementById("btnSpotlightCreate"),

    errorBanner: document.getElementById("errorBanner"),
    errorBannerMessage: document.getElementById("errorBannerMessage"),

    statTotal: document.getElementById("statTotal"),
    statActive: document.getElementById("statActive"),
    statLocations: document.getElementById("statLocations"),
    statAvgPrice: document.getElementById("statAvgPrice"),

    searchInput: document.getElementById("searchInput"),
    statusFilter: document.getElementById("statusFilter"),
    sortSelect: document.getElementById("sortSelect"),
    genrePills: document.getElementById("genrePills"),
    resultsCount: document.getElementById("resultsCount"),

    loadingState: document.getElementById("loadingState"),
    emptyState: document.getElementById("emptyState"),
    emptyStateTitle: document.getElementById("emptyStateTitle"),
    emptyStateDesc: document.getElementById("emptyStateDesc"),
    eventsGrid: document.getElementById("eventsGrid"),
    eventsTableWrap: document.getElementById("eventsTableWrap"),
    eventsTableBody: document.getElementById("eventsTableBody"),

    eventModal: document.getElementById("eventModal"),
    eventModalBadge: document.getElementById("eventModalBadge"),
    eventModalTitle: document.getElementById("eventModalTitle"),
    eventForm: document.getElementById("eventForm"),
    formErrorBox: document.getElementById("formErrorBox"),
    btnSubmitEvent: document.getElementById("btnSubmitEvent"),
    eventIdHelp: document.getElementById("eventIdHelp"),

    fieldEventId: document.getElementById("fieldEventId"),
    fieldEventStatus: document.getElementById("fieldEventStatus"),
    fieldEventName: document.getElementById("fieldEventName"),
    fieldArtistName: document.getElementById("fieldArtistName"),
    fieldMusicGenre: document.getElementById("fieldMusicGenre"),
    fieldVenue: document.getElementById("fieldVenue"),
    fieldCity: document.getElementById("fieldCity"),
    fieldEventDate: document.getElementById("fieldEventDate"),
    fieldTicketPrice: document.getElementById("fieldTicketPrice"),

    detailModal: document.getElementById("detailModal"),
    detailBanner: document.getElementById("detailBanner"),
    detailIdChip: document.getElementById("detailIdChip"),
    detailGenreChip: document.getElementById("detailGenreChip"),
    detailStatusBadge: document.getElementById("detailStatusBadge"),
    detailTitle: document.getElementById("detailTitle"),
    detailArtist: document.getElementById("detailArtist"),
    detailVenue: document.getElementById("detailVenue"),
    detailCity: document.getElementById("detailCity"),
    detailDate: document.getElementById("detailDate"),
    detailCountdown: document.getElementById("detailCountdown"),
    detailPrice: document.getElementById("detailPrice"),
    btnDetailEdit: document.getElementById("btnDetailEdit"),
    btnDetailDelete: document.getElementById("btnDetailDelete"),

    deleteModal: document.getElementById("deleteModal"),
    deleteModalMessage: document.getElementById("deleteModalMessage"),
    btnConfirmDelete: document.getElementById("btnConfirmDelete"),

    toastStack: document.getElementById("toastStack"),
  };

  // =========================================
  // Theme & Currency Preferences
  // =========================================
  function applyTheme(theme) {
    state.theme = theme === "light" ? "light" : "dark";
    document.documentElement.setAttribute("data-theme", state.theme);
    localStorage.setItem("sonicstage_theme", state.theme);
    el.themeIconSun.hidden = state.theme === "light";
    el.themeIconMoon.hidden = state.theme === "dark";
  }

  function applyCurrency(currency) {
    state.currency = currency === "USD" ? "USD" : "INR";
    localStorage.setItem("sonicstage_currency", state.currency);
    el.btnCurrencyToggle.textContent = state.currency === "USD" ? "$ USD" : "₹ INR";
    el.formCurrencySymbol.textContent = state.currency === "USD" ? "$" : "₹";
  }

  function setConnectionStatus(status, label) {
    el.dbStatusBadge.className = `sync-pill sync-pill--${status}`;
    el.dbStatusText.textContent = label;
  }

  // =========================================
  // Utilities
  // =========================================
  function escapeHtml(value) {
    const str = value == null ? "" : String(value);
    return str
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function parseLocalDate(dateStr) {
    if (!dateStr || typeof dateStr !== "string") return null;
    const parts = dateStr.split("-").map(Number);
    if (parts.length !== 3 || parts.some(Number.isNaN)) return null;
    return new Date(parts[0], parts[1] - 1, parts[2]);
  }

  function formatDateParts(dateStr) {
    const d = parseLocalDate(dateStr);
    if (!d) return { month: "TBD", day: "--", full: "Date TBD" };
    const month = d.toLocaleDateString("en-US", { month: "short" });
    const day = String(d.getDate()).padStart(2, "0");
    const full = d.toLocaleDateString("en-US", {
      weekday: "short",
      year: "numeric",
      month: "short",
      day: "numeric",
    });
    return { month, day, full };
  }

  function getCountdownLabel(dateStr) {
    const d = parseLocalDate(dateStr);
    if (!d) return "Unscheduled";
    const now = new Date();
    const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
    const diffDays = Math.round((d - today) / 86400000);
    if (diffDays === 0) return "Happening Today";
    if (diffDays === 1) return "Tomorrow";
    if (diffDays > 1) return `In ${diffDays} days`;
    if (diffDays === -1) return "Yesterday";
    return `${Math.abs(diffDays)} days ago`;
  }

  function formatPrice(price) {
    const num = Number(price);
    const safe = Number.isNaN(num) ? 0 : num;
    if (state.currency === "USD") {
      return new Intl.NumberFormat("en-US", {
        style: "currency",
        currency: "USD",
      }).format(safe);
    }
    return new Intl.NumberFormat("en-IN", {
      style: "currency",
      currency: "INR",
      maximumFractionDigits: 2,
    }).format(safe);
  }

  function getStatusClass(status) {
    const normalized = (status || "").toLowerCase().replace(/[^a-z]/g, "");
    if (normalized === "onsale") return "status--onsale";
    if (normalized === "soldout") return "status--soldout";
    if (normalized === "postponed") return "status--postponed";
    if (normalized === "cancelled" || normalized === "canceled") return "status--cancelled";
    if (normalized === "completed") return "status--completed";
    return "status--upcoming";
  }

  function getGenreAccent(genre) {
    const text = (genre || "music").toLowerCase();
    let hash = 0;
    for (let i = 0; i < text.length; i += 1) {
      hash = (hash * 31 + text.charCodeAt(i)) >>> 0;
    }
    return GENRE_ACCENTS[hash % GENRE_ACCENTS.length];
  }

  function getNextEventId() {
    if (!state.events.length) return 101;
    const maxId = state.events.reduce((max, item) => {
      const id = Number(item.eventId) || 0;
      return id > max ? id : max;
    }, 100);
    return maxId + 1;
  }

  function showToast(message, type = "info") {
    const toast = document.createElement("div");
    toast.className = `toast toast--${type}`;
    toast.textContent = message;
    el.toastStack.appendChild(toast);
    window.setTimeout(() => {
      toast.remove();
    }, 3800);
  }

  // =========================================
  // API Client
  // =========================================
  async function parseErrorMessage(response) {
    const text = await response.text();
    if (!text) return `Request failed with status ${response.status}`;
    try {
      const parsed = JSON.parse(text);
      return parsed.message || parsed.error || text;
    } catch {
      return text;
    }
  }

  async function apiGetAll() {
    const res = await fetch(API_BASE, { headers: { Accept: "application/json" } });
    if (!res.ok) throw new Error(await parseErrorMessage(res));
    return res.json();
  }

  async function apiGetById(id) {
    const res = await fetch(`${API_BASE}/${encodeURIComponent(id)}`, {
      headers: { Accept: "application/json" },
    });
    if (res.status === 404) return null;
    if (!res.ok) throw new Error(await parseErrorMessage(res));
    return res.json();
  }

  async function apiCreate(payload) {
    const res = await fetch(API_BASE, {
      method: "POST",
      headers: { "Content-Type": "application/json", Accept: "application/json" },
      body: JSON.stringify(payload),
    });
    if (!res.ok) throw new Error(await parseErrorMessage(res));
    return res.json();
  }

  async function apiUpdate(id, payload) {
    const res = await fetch(`${API_BASE}/${encodeURIComponent(id)}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json", Accept: "application/json" },
      body: JSON.stringify(payload),
    });
    if (!res.ok) throw new Error(await parseErrorMessage(res));
    return res.json();
  }

  async function apiDelete(id) {
    const res = await fetch(`${API_BASE}/${encodeURIComponent(id)}`, {
      method: "DELETE",
    });
    if (!res.ok) throw new Error(await parseErrorMessage(res));
    return res.text();
  }

  // =========================================
  // Filtering, Sorting & Spotlight
  // =========================================
  function getFilteredEvents() {
    const query = state.search.trim().toLowerCase();

    const filtered = state.events.filter((ev) => {
      if (state.genre !== "all" && (ev.musicGenre || "").toLowerCase() !== state.genre.toLowerCase()) {
        return false;
      }
      if (state.status !== "all" && (ev.eventStatus || "").toLowerCase() !== state.status.toLowerCase()) {
        return false;
      }
      if (!query) return true;

      const haystack = [
        ev.eventId,
        ev.eventName,
        ev.artistName,
        ev.musicGenre,
        ev.venue,
        ev.city,
        ev.eventStatus,
      ]
        .filter((v) => v != null)
        .join(" ")
        .toLowerCase();

      return haystack.includes(query);
    });

    filtered.sort((a, b) => {
      switch (state.sort) {
        case "date-desc":
          return (b.eventDate || "").localeCompare(a.eventDate || "");
        case "price-asc":
          return (Number(a.ticketPrice) || 0) - (Number(b.ticketPrice) || 0);
        case "price-desc":
          return (Number(b.ticketPrice) || 0) - (Number(a.ticketPrice) || 0);
        case "name-asc":
          return (a.eventName || "").localeCompare(b.eventName || "");
        case "id-asc":
          return (Number(a.eventId) || 0) - (Number(b.eventId) || 0);
        case "date-asc":
        default:
          return (a.eventDate || "").localeCompare(b.eventDate || "");
      }
    });

    return filtered;
  }

  function renderSpotlight() {
    if (!state.events.length) {
      state.spotlightEventId = null;
      el.spotlightCountdown.textContent = "Empty Stage";
      el.spotlightTitle.textContent = "No shows scheduled yet";
      el.spotlightArtist.textContent = "Click '+ New Show' to add your first concert.";
      el.spotlightLocation.textContent = "Ready to book";
      el.spotlightPrice.textContent = "—";
      el.btnSpotlightView.disabled = true;
      return;
    }

    const sorted = [...state.events].sort((a, b) =>
      (a.eventDate || "9999-12-31").localeCompare(b.eventDate || "9999-12-31")
    );
    const featured = sorted[0];
    state.spotlightEventId = featured.eventId;

    el.spotlightCountdown.textContent = getCountdownLabel(featured.eventDate);
    el.spotlightTitle.textContent = featured.eventName || "Featured Show";
    el.spotlightArtist.textContent = `${featured.artistName || "Headliner"} • ${featured.musicGenre || "Live"}`;
    el.spotlightLocation.textContent = `${featured.venue || "Venue"}, ${featured.city || "City"}`;
    el.spotlightPrice.textContent = formatPrice(featured.ticketPrice);
    el.btnSpotlightView.disabled = false;
  }

  function renderStats() {
    const events = state.events;
    el.statTotal.textContent = String(events.length);

    const activeCount = events.filter((ev) => {
      const s = (ev.eventStatus || "").toLowerCase();
      return s === "upcoming" || s === "on sale";
    }).length;
    el.statActive.textContent = String(activeCount);

    const locations = new Set(
      events
        .map((ev) => `${(ev.city || "").trim().toLowerCase()}|${(ev.venue || "").trim().toLowerCase()}`)
        .filter((v) => v !== "|")
    );
    el.statLocations.textContent = String(locations.size);

    const prices = events
      .map((ev) => Number(ev.ticketPrice))
      .filter((p) => !Number.isNaN(p));
    const avg = prices.length ? prices.reduce((sum, p) => sum + p, 0) / prices.length : 0;
    el.statAvgPrice.textContent = formatPrice(avg);
  }

  function renderFilterOptions() {
    const genres = Array.from(
      new Set(state.events.map((e) => (e.musicGenre || "").trim()).filter(Boolean))
    ).sort((a, b) => a.localeCompare(b));

    if (state.genre !== "all" && !genres.some((g) => g.toLowerCase() === state.genre.toLowerCase())) {
      state.genre = "all";
    }

    el.genrePills.innerHTML = [
      `<button type="button" class="genre-pill ${state.genre === "all" ? "is-active" : ""}" data-genre="all">All Genres</button>`,
      ...genres.map((genre) => {
        const active = state.genre.toLowerCase() === genre.toLowerCase() ? "is-active" : "";
        return `<button type="button" class="genre-pill ${active}" data-genre="${escapeHtml(genre)}">${escapeHtml(genre)}</button>`;
      }),
    ].join("");

    const statuses = Array.from(
      new Set(state.events.map((e) => (e.eventStatus || "").trim()).filter(Boolean))
    ).sort((a, b) => a.localeCompare(b));

    const prevStatus = state.status;
    el.statusFilter.innerHTML =
      `<option value="all">All Statuses</option>` +
      statuses.map((s) => `<option value="${escapeHtml(s)}">${escapeHtml(s)}</option>`).join("");

    if (prevStatus !== "all" && statuses.some((s) => s.toLowerCase() === prevStatus.toLowerCase())) {
      el.statusFilter.value = prevStatus;
    } else {
      state.status = "all";
      el.statusFilter.value = "all";
    }
  }

  // =========================================
  // Rendering Views
  // =========================================
  function renderCard(ev) {
    const { month, day, full } = formatDateParts(ev.eventDate);
    const statusClass = getStatusClass(ev.eventStatus);
    const accent = getGenreAccent(ev.musicGenre);
    const id = escapeHtml(ev.eventId);

    return `
      <article class="event-card" data-event-id="${id}">
        <div class="event-card__banner" style="--card-accent: ${accent};">
          <div class="date-badge" title="${escapeHtml(full)}">
            <span class="date-badge__month">${escapeHtml(month)}</span>
            <span class="date-badge__day">${escapeHtml(day)}</span>
          </div>
          <div class="event-card__badges">
            <span class="mono-chip">#${id}</span>
            <span class="status-badge ${statusClass}">${escapeHtml(ev.eventStatus || "Upcoming")}</span>
          </div>
        </div>

        <div class="event-card__body">
          <span class="genre-tag">${escapeHtml(ev.musicGenre || "Live Music")}</span>
          <h3 class="event-card__title" data-action="view" data-id="${id}">${escapeHtml(ev.eventName)}</h3>
          <p class="event-card__artist">${escapeHtml(ev.artistName)}</p>

          <div class="event-card__meta">
            <div class="meta-row">
              <svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
                <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
                <circle cx="12" cy="10" r="3" />
              </svg>
              <span>${escapeHtml(ev.venue)} &bull; ${escapeHtml(ev.city)}</span>
            </div>
            <div class="meta-row">
              <svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
                <rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
                <line x1="16" y1="2" x2="16" y2="6" />
                <line x1="8" y1="2" x2="8" y2="6" />
                <line x1="3" y1="10" x2="21" y2="10" />
              </svg>
              <span>${escapeHtml(full)}</span>
            </div>
          </div>
        </div>

        <div class="event-card__footer">
          <div class="price-tag">
            <span class="price-tag__label">Ticket</span>
            <span class="price-tag__value">${escapeHtml(formatPrice(ev.ticketPrice))}</span>
          </div>
          <div class="card-actions">
            <button type="button" class="icon-btn" data-action="view" data-id="${id}" title="View ticket details" aria-label="View details">
              <svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
                <circle cx="12" cy="12" r="3" />
              </svg>
            </button>
            <button type="button" class="icon-btn" data-action="edit" data-id="${id}" title="Edit event" aria-label="Edit event">
              <svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7" />
                <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z" />
              </svg>
            </button>
            <button type="button" class="icon-btn icon-btn--danger" data-action="delete" data-id="${id}" title="Delete event" aria-label="Delete event">
              <svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <polyline points="3 6 5 6 21 6" />
                <path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6" />
              </svg>
            </button>
          </div>
        </div>
      </article>
    `;
  }

  function renderTableRow(ev) {
    const { full } = formatDateParts(ev.eventDate);
    const statusClass = getStatusClass(ev.eventStatus);
    const id = escapeHtml(ev.eventId);

    return `
      <tr>
        <td class="mono-text">#${id}</td>
        <td>
          <span class="table-event-name" data-action="view" data-id="${id}">${escapeHtml(ev.eventName)}</span>
          <span class="table-sub">${escapeHtml(ev.artistName)}</span>
        </td>
        <td><span class="genre-tag">${escapeHtml(ev.musicGenre || "—")}</span></td>
        <td>
          <span>${escapeHtml(ev.venue)}</span>
          <span class="table-sub">${escapeHtml(ev.city)}</span>
        </td>
        <td class="mono-text">${escapeHtml(full)}</td>
        <td class="mono-text">${escapeHtml(formatPrice(ev.ticketPrice))}</td>
        <td><span class="status-badge ${statusClass}">${escapeHtml(ev.eventStatus || "Upcoming")}</span></td>
        <td class="text-right">
          <div class="card-actions" style="justify-content: flex-end;">
            <button type="button" class="icon-btn" data-action="view" data-id="${id}" title="View details" aria-label="View details">
              <svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
                <circle cx="12" cy="12" r="3" />
              </svg>
            </button>
            <button type="button" class="icon-btn" data-action="edit" data-id="${id}" title="Edit event" aria-label="Edit event">
              <svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7" />
                <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z" />
              </svg>
            </button>
            <button type="button" class="icon-btn icon-btn--danger" data-action="delete" data-id="${id}" title="Delete event" aria-label="Delete event">
              <svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <polyline points="3 6 5 6 21 6" />
                <path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6" />
              </svg>
            </button>
          </div>
        </td>
      </tr>
    `;
  }

  function render() {
    el.loadingState.hidden = !state.loading;
    if (state.loading) {
      el.eventsGrid.hidden = true;
      el.eventsTableWrap.hidden = true;
      el.emptyState.hidden = true;
      return;
    }

    renderSpotlight();
    renderStats();
    renderFilterOptions();

    const filtered = getFilteredEvents();
    const hasFilters = Boolean(state.search.trim()) || state.genre !== "all" || state.status !== "all";
    el.btnResetFilters.hidden = !hasFilters;
    el.btnClearSearch.hidden = !state.search.length;

    el.resultsCount.textContent =
      filtered.length === state.events.length
        ? `Showing ${filtered.length} ${filtered.length === 1 ? "event" : "events"}`
        : `Showing ${filtered.length} of ${state.events.length} events`;

    if (filtered.length === 0) {
      el.eventsGrid.hidden = true;
      el.eventsTableWrap.hidden = true;
      el.emptyState.hidden = false;

      if (state.events.length === 0) {
        el.emptyStateTitle.textContent = "No music events on stage yet";
        el.emptyStateDesc.textContent =
          "Create your first concert or festival event, or load a curated sample lineup to explore the dashboard.";
        el.btnEmptyCreate.hidden = false;
        el.btnSeedSamples.hidden = false;
      } else {
        el.emptyStateTitle.textContent = "No events match your filters";
        el.emptyStateDesc.textContent =
          "Try clearing your search query or switching the selected genre and status filters.";
        el.btnEmptyCreate.hidden = true;
        el.btnSeedSamples.hidden = true;
      }
      return;
    }

    el.emptyState.hidden = true;

    if (state.view === "table") {
      el.eventsGrid.hidden = true;
      el.eventsTableWrap.hidden = false;
      el.eventsTableBody.innerHTML = filtered.map(renderTableRow).join("");
    } else {
      el.eventsTableWrap.hidden = true;
      el.eventsGrid.hidden = false;
      el.eventsGrid.innerHTML = filtered.map(renderCard).join("");
    }
  }

  // =========================================
  // Modals & Forms
  // =========================================
  function openModal(modalEl) {
    modalEl.hidden = false;
    document.body.style.overflow = "hidden";
  }

  function closeModal(modalEl) {
    modalEl.hidden = true;
    const anyOpen = [el.eventModal, el.detailModal, el.deleteModal].some((m) => !m.hidden);
    if (!anyOpen) {
      document.body.style.overflow = "";
    }
  }

  function setFormError(msg) {
    if (!msg) {
      el.formErrorBox.hidden = true;
      el.formErrorBox.textContent = "";
      return;
    }
    el.formErrorBox.hidden = false;
    el.formErrorBox.textContent = msg;
  }

  function openCreateModal() {
    state.editingId = null;
    setFormError("");
    el.eventForm.reset();

    el.eventModalBadge.textContent = "New Listing";
    el.eventModalTitle.textContent = "Create Music Event";
    el.btnSubmitEvent.textContent = "Save to Database";

    el.fieldEventId.readOnly = false;
    el.fieldEventId.value = String(getNextEventId());
    el.eventIdHelp.textContent = "Unique numeric ID (auto-suggested).";
    el.fieldEventStatus.value = "Upcoming";

    openModal(el.eventModal);
    window.setTimeout(() => el.fieldEventName.focus(), 40);
  }

  function openEditModal(ev) {
    state.editingId = ev.eventId;
    setFormError("");

    el.eventModalBadge.textContent = `Editing #${ev.eventId}`;
    el.eventModalTitle.textContent = "Update Music Event";
    el.btnSubmitEvent.textContent = "Update Database";

    el.fieldEventId.value = ev.eventId ?? "";
    el.fieldEventId.readOnly = true;
    el.eventIdHelp.textContent = "Event ID cannot be changed once created.";

    el.fieldEventName.value = ev.eventName ?? "";
    el.fieldArtistName.value = ev.artistName ?? "";
    el.fieldMusicGenre.value = ev.musicGenre ?? "";
    el.fieldVenue.value = ev.venue ?? "";
    el.fieldCity.value = ev.city ?? "";
    el.fieldEventDate.value = ev.eventDate ?? "";
    el.fieldTicketPrice.value = ev.ticketPrice != null ? ev.ticketPrice : "";

    const statusVal = ev.eventStatus || "Upcoming";
    const hasOption = Array.from(el.fieldEventStatus.options).some((o) => o.value === statusVal);
    if (!hasOption) {
      el.fieldEventStatus.add(new Option(statusVal, statusVal));
    }
    el.fieldEventStatus.value = statusVal;

    openModal(el.eventModal);
    window.setTimeout(() => el.fieldEventName.focus(), 40);
  }

  function openDetailModal(ev) {
    state.detailEventId = ev.eventId;
    const { full } = formatDateParts(ev.eventDate);

    el.detailBanner.style.background = getGenreAccent(ev.musicGenre);
    el.detailIdChip.textContent = `#${ev.eventId}`;
    el.detailGenreChip.textContent = ev.musicGenre || "Live Music";
    el.detailStatusBadge.className = `status-badge ${getStatusClass(ev.eventStatus)}`;
    el.detailStatusBadge.textContent = ev.eventStatus || "Upcoming";
    el.detailTitle.textContent = ev.eventName || "Untitled Event";
    el.detailArtist.textContent = ev.artistName || "Unknown Artist";
    el.detailVenue.textContent = ev.venue || "TBD";
    el.detailCity.textContent = ev.city || "TBD";
    el.detailDate.textContent = full;
    el.detailCountdown.textContent = getCountdownLabel(ev.eventDate);
    el.detailPrice.textContent = formatPrice(ev.ticketPrice);

    openModal(el.detailModal);
  }

  function openDeleteModal(ev) {
    state.deletingId = ev.eventId;
    el.deleteModalMessage.textContent = `You are about to permanently remove "${ev.eventName}" (#${ev.eventId}).`;
    openModal(el.deleteModal);
  }

  // =========================================
  // Data Actions (Always Re-Sync From DB)
  // =========================================
  async function loadEvents({ silent = false } = {}) {
    state.loading = true;
    el.errorBanner.hidden = true;
    setConnectionStatus("loading", "Syncing...");
    render();

    try {
      const data = await apiGetAll();
      state.events = Array.isArray(data) ? data : [];
      setConnectionStatus("online", "MySQL Synced");
      if (silent) {
        showToast("Event lineup refreshed from database", "info");
      }
    } catch (err) {
      setConnectionStatus("offline", "API Offline");
      el.errorBanner.hidden = false;
      el.errorBannerMessage.textContent = err.message || "Unable to connect to the backend.";
      showToast("Failed to load music events", "error");
    } finally {
      state.loading = false;
      render();
    }
  }

  async function handleFormSubmit(event) {
    event.preventDefault();
    setFormError("");

    const eventId = Number(el.fieldEventId.value);
    const eventName = el.fieldEventName.value.trim();
    const artistName = el.fieldArtistName.value.trim();
    const musicGenre = el.fieldMusicGenre.value.trim();
    const venue = el.fieldVenue.value.trim();
    const city = el.fieldCity.value.trim();
    const eventDate = el.fieldEventDate.value;
    const ticketPrice = Number(el.fieldTicketPrice.value);
    const eventStatus = el.fieldEventStatus.value.trim();

    if (!Number.isInteger(eventId) || eventId <= 0) {
      setFormError("Please enter a valid positive whole number for Event ID.");
      return;
    }
    if (!eventName || !artistName || !musicGenre || !venue || !city || !eventDate) {
      setFormError("Please complete all required event details.");
      return;
    }
    if (Number.isNaN(ticketPrice) || ticketPrice < 0) {
      setFormError("Ticket price must be zero or a positive amount.");
      return;
    }

    if (
      state.editingId === null &&
      state.events.some((existing) => Number(existing.eventId) === eventId)
    ) {
      setFormError(`Event ID #${eventId} already exists. Choose a unique ID or edit that event.`);
      return;
    }

    const payload = {
      eventId,
      eventName,
      artistName,
      musicGenre,
      venue,
      city,
      eventDate,
      ticketPrice,
      eventStatus,
    };

    el.btnSubmitEvent.disabled = true;
    try {
      if (state.editingId !== null) {
        const updated = await apiUpdate(state.editingId, payload);
        showToast(`Saved changes to "${updated.eventName}" in database`, "success");
      } else {
        const created = await apiCreate(payload);
        showToast(`Stored "${created.eventName}" (#${created.eventId}) in database`, "success");
      }

      closeModal(el.eventModal);
      await loadEvents();
    } catch (err) {
      setFormError(err.message || "Could not save event to database.");
    } finally {
      el.btnSubmitEvent.disabled = false;
    }
  }

  async function handleConfirmDelete() {
    if (state.deletingId == null) return;
    const idToDelete = state.deletingId;
    el.btnConfirmDelete.disabled = true;

    try {
      await apiDelete(idToDelete);
      closeModal(el.deleteModal);
      if (!el.detailModal.hidden && Number(state.detailEventId) === Number(idToDelete)) {
        closeModal(el.detailModal);
      }
      await loadEvents();
      showToast(`Deleted event #${idToDelete} from database`, "success");
    } catch (err) {
      showToast(err.message || "Failed to delete event", "error");
    } finally {
      el.btnConfirmDelete.disabled = false;
      state.deletingId = null;
    }
  }

  async function handleLookupSubmit(event) {
    event.preventDefault();
    const id = Number(el.idLookupInput.value);
    if (!Number.isInteger(id) || id <= 0) {
      showToast("Enter a valid positive Event ID", "error");
      return;
    }

    try {
      const found = await apiGetById(id);
      if (!found) {
        showToast(`No event found with ID #${id}`, "info");
        return;
      }
      const exists = state.events.some((ev) => Number(ev.eventId) === Number(found.eventId));
      if (!exists) {
        state.events = [...state.events, found];
        render();
      }
      openDetailModal(found);
    } catch (err) {
      showToast(err.message || "Lookup failed", "error");
    }
  }

  async function handleSeedSamples() {
    el.btnSeedSamples.disabled = true;
    el.btnSeedSamples.textContent = "Loading lineup...";

    try {
      for (const sample of SAMPLE_EVENTS) {
        await apiCreate(sample);
      }
      await loadEvents();
      showToast(`Stored ${SAMPLE_EVENTS.length} sample music events in database`, "success");
    } catch (err) {
      showToast(err.message || "Could not seed sample events", "error");
      await loadEvents();
    } finally {
      el.btnSeedSamples.disabled = false;
      el.btnSeedSamples.textContent = "Load Sample Lineup";
    }
  }

  function findEventById(id) {
    return state.events.find((ev) => Number(ev.eventId) === Number(id));
  }

  function handleActionClick(event) {
    const target = event.target.closest("[data-action]");
    if (!target) return;

    const action = target.dataset.action;
    const id = Number(target.dataset.id);
    const ev = findEventById(id);
    if (!ev) return;

    if (action === "view") openDetailModal(ev);
    if (action === "edit") openEditModal(ev);
    if (action === "delete") openDeleteModal(ev);
  }

  // =========================================
  // Event Listeners
  // =========================================
  el.btnThemeToggle.addEventListener("click", () => {
    applyTheme(state.theme === "dark" ? "light" : "dark");
  });

  el.btnCurrencyToggle.addEventListener("click", () => {
    applyCurrency(state.currency === "INR" ? "USD" : "INR");
    render();
    if (!el.detailModal.hidden && state.detailEventId != null) {
      const ev = findEventById(state.detailEventId);
      if (ev) el.detailPrice.textContent = formatPrice(ev.ticketPrice);
    }
  });

  el.btnRefresh.addEventListener("click", () => loadEvents({ silent: true }));
  el.btnOpenCreate.addEventListener("click", openCreateModal);
  el.btnEmptyCreate.addEventListener("click", openCreateModal);
  el.btnSpotlightCreate.addEventListener("click", openCreateModal);
  el.btnSeedSamples.addEventListener("click", handleSeedSamples);

  el.btnSpotlightView.addEventListener("click", () => {
    if (state.spotlightEventId == null) return;
    const ev = findEventById(state.spotlightEventId);
    if (ev) openDetailModal(ev);
  });

  el.idLookupForm.addEventListener("submit", handleLookupSubmit);
  el.eventForm.addEventListener("submit", handleFormSubmit);
  el.btnConfirmDelete.addEventListener("click", handleConfirmDelete);

  el.searchInput.addEventListener("input", (e) => {
    state.search = e.target.value;
    render();
  });

  el.btnClearSearch.addEventListener("click", () => {
    state.search = "";
    el.searchInput.value = "";
    render();
    el.searchInput.focus();
  });

  el.statusFilter.addEventListener("change", (e) => {
    state.status = e.target.value;
    render();
  });

  el.sortSelect.addEventListener("change", (e) => {
    state.sort = e.target.value;
    render();
  });

  el.genrePills.addEventListener("click", (e) => {
    const pill = e.target.closest("[data-genre]");
    if (!pill) return;
    state.genre = pill.dataset.genre;
    render();
  });

  el.btnResetFilters.addEventListener("click", () => {
    state.search = "";
    state.genre = "all";
    state.status = "all";
    el.searchInput.value = "";
    el.statusFilter.value = "all";
    render();
  });

  el.btnGridView.addEventListener("click", () => {
    state.view = "grid";
    el.btnGridView.classList.add("is-active");
    el.btnGridView.setAttribute("aria-pressed", "true");
    el.btnTableView.classList.remove("is-active");
    el.btnTableView.setAttribute("aria-pressed", "false");
    render();
  });

  el.btnTableView.addEventListener("click", () => {
    state.view = "table";
    el.btnTableView.classList.add("is-active");
    el.btnTableView.setAttribute("aria-pressed", "true");
    el.btnGridView.classList.remove("is-active");
    el.btnGridView.setAttribute("aria-pressed", "false");
    render();
  });

  el.eventsGrid.addEventListener("click", handleActionClick);
  el.eventsTableBody.addEventListener("click", handleActionClick);

  el.btnDetailEdit.addEventListener("click", () => {
    const ev = findEventById(state.detailEventId);
    closeModal(el.detailModal);
    if (ev) openEditModal(ev);
  });

  el.btnDetailDelete.addEventListener("click", () => {
    const ev = findEventById(state.detailEventId);
    if (ev) openDeleteModal(ev);
  });

  document.addEventListener("click", (e) => {
    const trigger = e.target.closest("[data-close-modal]");
    if (!trigger) return;
    const modalId = trigger.dataset.closeModal;
    const modalEl = document.getElementById(modalId);
    if (modalEl) closeModal(modalEl);
  });

  document.addEventListener("keydown", (e) => {
    if (e.key !== "Escape") return;
    if (!el.deleteModal.hidden) {
      closeModal(el.deleteModal);
    } else if (!el.eventModal.hidden) {
      closeModal(el.eventModal);
    } else if (!el.detailModal.hidden) {
      closeModal(el.detailModal);
    }
  });

  // Boot
  applyTheme(state.theme);
  applyCurrency(state.currency);
  loadEvents();
})();
