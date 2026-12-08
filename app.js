// Tonkova pivní anatomie - Aplikační logika
(function () {
  const STORAGE_KEY = "prague_pubs_data_v1";
  const {
    escapeHtml,
    getBeerSummary,
    getPubNotes,
    getPubTags,
    getPubText,
    getRatingBadgeClass
  } = window.PubMapUtils;

  function getFallbackPubs() {
    return Array.isArray(window.initialPubs) ? window.initialPubs : [];
  }

  function formatDate(value) {
    if (typeof value !== "string" || !/^\d{4}-\d{2}-\d{2}$/.test(value)) return "Neuvedeno";
    const [year, month, day] = value.split("-");
    return `${day}.${month}.${year}`;
  }

  // Načti výchozí data hned, aby byl seznam dostupný ještě před čtením úložiště.
  let pubs = JSON.parse(JSON.stringify(getFallbackPubs()));

  let currentFilter = "all";
  let currentVenueFilter = "all";
  let currentBeerFilter = "all";
  let currentSearch = "";
  let currentSort = "rating-desc";
  let activePubId = null;
  let map = null;
  let markers = {};
  let currentRoutePolyline = null;
  let currentTileLayer = null;
  let activeDialog = null;
  let previouslyFocusedElement = null;

  // Mapové vrstvy - 100% ZDARMA, BEZ VODOZNAKŮ A BEZ NUTNOSTI JAKÉHOKOLIV API KLÍČE!
  const tileConfig = {
    url: "https://tile.openstreetmap.org/{z}/{x}/{y}.png",
    attribution: '&copy; <a href="https://www.openstreetmap.org/copyright" target="_blank">OpenStreetMap</a> přispěvatelé',
    maxZoom: 19
  };

  // Načtení dat (nejdřív localStorage, pokud tam jsou platná data, jinak fallback)
  function loadPubsData() {
    const fallback = getFallbackPubs();
    const fallbackById = new Map(fallback.map((pub) => [pub.id, pub]));

    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed) && parsed.length > 0) {
          const merged = parsed
            .filter((pub) => pub && pub.id && fallbackById.has(pub.id))
            .map((pub) => {
              const def = fallbackById.get(pub.id);
              return {
                ...def,
                customUserNote: pub.customUserNote || def.customUserNote
              };
            });
          const savedIds = new Set(merged.map((pub) => pub && pub.id).filter(Boolean));
          const newDefaults = fallback.filter((pub) => !savedIds.has(pub.id));
          pubs = merged.concat(JSON.parse(JSON.stringify(newDefaults)));
          return;
        }
      }
    } catch (e) {
      console.warn("Chyba při čtení localStorage:", e);
    }

    if (fallback.length > 0) {
      pubs = JSON.parse(JSON.stringify(fallback));
    }
  }

  function removeLegacySubmissions() {
    try {
      localStorage.removeItem("prague_pubs_submissions_v1");
    } catch (error) {
      console.warn("Staré návrhy z tohoto prohlížeče nešlo odstranit:", error);
    }
  }

  // Načtení sdílených dat z lokálního REST API, pokud běží server.py.
  async function syncWithBackendIfAvailable() {
    if (!window.location.protocol.startsWith("http")) return;
    if (window.location.hostname.endsWith(".github.io")) return;

    try {
      const resp = await fetch("/api/pubs");
      if (!resp.ok) throw new Error(`HTTP ${resp.status}`);
      const apiPubs = await resp.json();
      if (!Array.isArray(apiPubs)) throw new Error("Neplatný seznam podniků");
      if (apiPubs.length > 0) {
        pubs = apiPubs;
        renderMarkers();
        renderList();
      }
    } catch (error) {
      console.warn("Synchronizace s REST API se nezdařila:", error);
      showToast("Serverové API není dostupné. Používají se místní data.");
    }
  }

  function savePubsData() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(pubs));
      return true;
    } catch (error) {
      console.warn("Uložení dat do localStorage se nezdařilo:", error);
      showToast("Data se nepodařilo uložit do tohoto prohlížeče.");
      return false;
    }
  }

  async function sendBackendRequest(path, options) {
    if (!window.location.protocol.startsWith("http")) return;

    try {
      const response = await fetch(path, options);
      if (!response.ok) throw new Error(`HTTP ${response.status}`);
    } catch (error) {
      console.warn("Uložení do REST API se nezdařilo:", error);
      showToast("Změna zůstala uložená jen v tomto prohlížeči; server ji nepřijal.");
    }
  }

  // Inicializace mapy Leaflet
  function initMap() {
    const mapEl = document.getElementById("map");
    if (!mapEl) return;

    // Střed historické Prahy
    map = L.map("map", {
      center: [50.0862, 14.419],
      zoom: 14,
      zoomControl: false
    });

    // Zoom tlačítka vpravo dole
    L.control.zoom({ position: "bottomright" }).addTo(map);

    // Výchozí světlá vrstva OSM (funguje 100% bez API klíče a bez vodoznaků)
    setMapTheme("light");

    // Vykreslit všechny hospody na mapě
    renderMarkers();

  }

  function setMapTheme(themeKey) {
    const mapEl = document.getElementById("map");
    if (!map) return;

    if (!currentTileLayer) {
      currentTileLayer = L.tileLayer(tileConfig.url, {
        attribution: tileConfig.attribution,
        maxZoom: tileConfig.maxZoom
      }).addTo(map);
    }

    // Tmavý vs světlý režim
    if (themeKey === "dark") {
      mapEl.classList.add("map-dark-theme");
    } else {
      mapEl.classList.remove("map-dark-theme");
    }

    document.querySelectorAll(".theme-btn").forEach((btn) => {
      const isActive = btn.dataset.theme === themeKey;
      btn.classList.toggle("active", isActive);
      btn.setAttribute("aria-pressed", String(isActive));
    });
  }

  function getPubMarkerType(pub) {
    if (pub.venueType === "bar") {
      return { label: "bar", icon: '<path d="M3 4h18l-7 8v7l-4 2v-9L3 4Z"/><path d="M7 8h10"/>' };
    }

    const details = [
      pub.name,
      pub.beerType,
      pub.quote,
      ...(Array.isArray(pub.tags) ? pub.tags : [])
    ]
      .filter(Boolean)
      .join(" ")
      .toLocaleLowerCase("cs-CZ");

    if (/restaurac|jídeln|jídlo|kantýn|foodtruck|řeznictv|maso/.test(details)) {
      return { label: "restaurace", icon: '<path d="M6 3v7M3.5 3v4a2.5 2.5 0 0 0 5 0V3M6 10v11M15 3v18M15 3c3 2 4 5 4 8h-4"/>' };
    }
    if (/(^|[^a-z])bar([^a-z]|$)|koktejl|drink/.test(details)) {
      return { label: "bar", icon: '<path d="M3 4h18l-7 8v7l-4 2v-9L3 4Z"/><path d="M7 8h10"/>' };
    }
    return {
      label: "hospoda",
      icon: '<path d="M6 8h11l-1 12H7L6 8Z"/><path d="M17 10h1.5a2.5 2.5 0 0 1 0 5H16"/><path d="M7.2 8h8.6l-.6 11H7.8l-.6-11Z" fill="#f4c95d" stroke="none"/><path d="M5.5 8V6.8a2 2 0 0 1 2-2c.1-1.4 1.1-2.4 2.5-2.4 1 0 1.9.6 2.3 1.5.5-.8 1.4-1.2 2.3-1.2 1.5 0 2.6 1.2 2.6 2.7V8H5.5Z" fill="#fffdf8" stroke="none"/><path d="M6 8h11l-1 12H7L6 8Z"/><path d="M17 10h1.5a2.5 2.5 0 0 1 0 5H16"/>'
    };
  }

  // Vytvoření stylizovaného HTML markeru
  function createMarkerIcon(pub) {
    let colorClass = "marker-gold";
    if (!pub.userReviewed || !Number.isFinite(pub.rating)) {
      colorClass = "marker-pending";
    } else if (pub.rating >= 9.0) {
      colorClass = "marker-gold";
    } else if (pub.rating >= 8.0) {
      colorClass = "marker-amber";
    } else if (pub.userReviewed) {
      colorClass = "marker-good";
    }

    const markerType = getPubMarkerType(pub);
    const html = `
      <div class="custom-pub-marker ${colorClass}" title="${escapeHtml(pub.name)} — ${markerType.label} (${escapeHtml(pub.userReviewed && Number.isFinite(pub.rating) ? pub.rating + '/10' : 'Nehodnoceno')})">
        <svg class="marker-inner" viewBox="0 0 24 24" aria-hidden="true" focusable="false">${markerType.icon}</svg>
      </div>
    `;

    return L.divIcon({
      html: html,
      className: "pub-marker-wrapper",
      iconSize: [38, 38],
      iconAnchor: [19, 19],
      popupAnchor: [0, -20]
    });
  }

  // Vykreslení / obnovení markerů na mapě
  function renderMarkers(pubsToRender = pubs) {
    if (!map) return;

    // Smazat staré markery
    Object.values(markers).forEach((m) => map.removeLayer(m));
    markers = {};

    pubsToRender.forEach((pub) => {
      if (!Number.isFinite(pub.lat) || !Number.isFinite(pub.lng)) return;

      const markerLabel = pub.rating
        ? `${pub.name} (${pub.rating.toLocaleString("cs-CZ")}/10)`
        : pub.name;

      const marker = L.marker([pub.lat, pub.lng], {
        icon: createMarkerIcon(pub),
        title: markerLabel,
        alt: markerLabel
      }).addTo(map);

      // Popup s rychlým náhledem
      const popupContent = `
        <div class="popup-pub">
          <div class="popup-title">${escapeHtml(pub.name)}</div>
          <div class="popup-beer">${escapeHtml(getBeerSummary(pub) || pub.beerType || "")}</div>
          ${pub.userReviewed
            ? `<div class="popup-quote">${escapeHtml(pub.quote || "Zatím bez poznámky.")}</div>`
            : `<div class="popup-quote">Zatím jsme tu nebyli.</div>`}
          <button class="popup-btn" data-action="open-pub" data-pub-id="${escapeHtml(pub.id)}">
            Otevřít detail
          </button>
        </div>
      `;

      marker.bindPopup(popupContent, {
        closeButton: true,
        autoPan: true
      });

      marker.on("click", function () {
        selectPub(pub.id, false);
      });

      markers[pub.id] = marker;
    });
  }

  function getVenueTypeLabel(venueType) {
    switch (venueType) {
      case "hospoda":
        return "Hospoda / Pivnice";
      case "bar":
        return "Bar / Klub";
      case "minipivovar":
        return "Minipivovar / Vlastní pivo";
      case "kavarna":
        return "Kavárna";
      case "nadrazka":
        return "Nádražka";
      default:
        return "Hospoda / Pivnice";
    }
  }

  function matchesVenueType(pub, venueFilter) {
    if (venueFilter === "all") return true;
    if (pub.venueType) {
      if (venueFilter === "hospoda") {
        return pub.venueType === "hospoda" || pub.venueType === "minipivovar";
      }
      return pub.venueType === venueFilter;
    }

    const text = getPubText(pub, ["name", "venueType", "atmosphere", "tags", "notes"]);
    const isBar = /\bbar\b|klub|taneční/i.test(text);
    const isKavarna = /kavárna|kavárnič/i.test(text);
    const isNadrazka = /nádraž/i.test(text);

    switch (venueFilter) {
      case "hospoda":
        return !isBar && !isKavarna && !isNadrazka;
      case "bar":
        return isBar;
      case "minipivovar":
        return /minipivovar|pivovar|craft|řemesln|vlastní.*pivo|lokální piva|místní piva/i.test(text);
      case "kavarna":
        return isKavarna;
      case "nadrazka":
        return isNadrazka;
      default:
        return true;
    }
  }

  function matchesBeerType(pub, beerFilter) {
    if (beerFilter === "all") return true;
    const beerText = getPubText(pub, ["beerType", "beerRating", "notes"]);
    const beerAndTags = getPubText(pub, ["beerType", "beerRating", "tags", "notes"]);

    switch (beerFilter) {
      case "plzen":
        return /plzeň|pilsner urquell/i.test(beerText);
      case "tank":
        return /tank/i.test(beerText);
      case "budvar":
        return /budvar/i.test(beerText);
      case "kozel":
        return /kozel/i.test(beerText);
      case "staropramen":
        return /staropramen|staráč/i.test(beerText);
      case "craft":
        return /craft|speciál|řemesln|místní piva|moucha|černá paka|kořen|casablanca|x-beer|bašta|vlastní/i.test(beerAndTags);
      case "dark":
        return /čern|tmav/i.test(beerText);
      case "other":
        return /březňák|bernard|kácov|svijan|radegast/i.test(beerText);
      default:
        return true;
    }
  }

  // Filtrování a řazení
  function getFilteredPubs() {
    return pubs.filter((pub) => {
      if (!matchesVenueType(pub, currentVenueFilter)) return false;
      if (!matchesBeerType(pub, currentBeerFilter)) return false;

      const notes = getPubNotes(pub);
      const tags = getPubTags(pub);
      const details = getPubText(pub, ["atmosphere", "tags", "notes"]);
      let matchesFilter;

      switch (currentFilter) {
        case "top":
          matchesFilter = pub.userReviewed === true && pub.rating >= 9.0;
          break;
        case "tank":
          matchesFilter = getPubText(pub, ["beerType", "notes"]).includes("tank");
          break;
        case "cheap":
          matchesFilter = /38|40|45|50|55|levn|lidov/i.test(getPubText(pub, ["priceLevel", "beerRating", "notes"]));
          break;
        case "center":
          matchesFilter = /Staré Město|Malá Strana|Hradčany/.test(pub.district || "");
          break;
        case "garden":
          matchesFilter = /zahr|dvůr|dvor|teras/i.test(details);
          break;
        case "underground":
          matchesFilter = /pajzl|underground|punk|rock|stoj|nádraž|podzem/i.test(details);
          break;
        case "student":
          matchesFilter = /student|medik|kolej|zašívárna/i.test(details);
          break;
        case "hipster":
          matchesFilter = /hipster|craft|speciál|kohout/i.test(details);
          break;
        case "reviewed":
          matchesFilter = pub.userReviewed === true;
          break;
        default:
          matchesFilter = true;
      }

      if (!matchesFilter) return false;

      const query = currentSearch.trim().toLowerCase();
      if (!query) return true;

      return [
        pub.name,
        pub.district,
        pub.address,
        pub.beerType,
        pub.beerRating,
        pub.quote,
        pub.atmosphere,
        pub.customUserNote,
        ...tags,
        ...notes
      ].join(" ").toLowerCase().includes(query);
    }).sort((a, b) => {
      switch (currentSort) {
        case "rating-desc":
          if (a.userReviewed !== b.userReviewed) return Number(b.userReviewed) - Number(a.userReviewed);
          return (b.rating || 0) - (a.rating || 0);
        case "rating-asc":
          if (a.userReviewed !== b.userReviewed) return Number(b.userReviewed) - Number(a.userReviewed);
          return (a.rating || 0) - (b.rating || 0);
        case "name-asc":
          return a.name.localeCompare(b.name, "cs");
        case "district":
          return a.district.localeCompare(b.district, "cs");
        default:
          return 0;
      }
    });
  }

  function fitMapToPubs(pubsList) {
    if (!map || !Array.isArray(pubsList) || pubsList.length === 0) return;
    const coords = pubsList
      .filter((pub) => Number.isFinite(pub.lat) && Number.isFinite(pub.lng))
      .map((pub) => [pub.lat, pub.lng]);
    if (coords.length === 0) return;
    if (coords.length === 1) {
      map.flyTo(coords[0], 15, { animate: true, duration: 0.6 });
      return;
    }
    const bounds = L.latLngBounds(coords);
    map.fitBounds(bounds, { padding: [44, 44], maxZoom: 15, animate: true });
  }

  // Vykreslení seznamu hospod v postranním panelu
  function renderList(options = {}) {
    const filtered = getFilteredPubs();
    const listEl = document.getElementById("pubs-list");
    const countEl = document.getElementById("pubs-count");
    const resetBtn = document.getElementById("btn-reset-filters");

    renderMarkers(filtered);
    if (options.fitMap) {
      fitMapToPubs(filtered);
    }

    if (resetBtn) {
      const hasActiveFilters = currentFilter !== "all" || currentVenueFilter !== "all" || currentBeerFilter !== "all" || currentSearch.trim() !== "";
      resetBtn.hidden = !hasActiveFilters;
    }

    if (!listEl) return;

    if (countEl) {
      countEl.innerHTML = `Zobrazeno <strong>${filtered.length}</strong> z ${escapeHtml(pubs.length)} hospod`;
    }

    if (filtered.length === 0) {
      listEl.innerHTML = `
        <div class="empty-state">
          <div class="empty-icon">—</div>
          <strong>Nic jsme nenašli</strong>
          <p>Zkus upravit hledaný výraz nebo zvolit jiný filtr.</p>
        </div>
      `;
      return;
    }

    listEl.innerHTML = filtered.map((pub) => {
      const isActive = pub.id === activePubId;
      const badgeClass = getRatingBadgeClass(pub);
      const tags = getPubTags(pub);

      const ratingText = pub.userReviewed && pub.rating ? `${pub.rating.toLocaleString("cs-CZ")}/10` : "Bez hodnocení";
      const beerSummary = getBeerSummary(pub);

      return `
        <div class="pub-card ${isActive ? 'active' : ''}" data-id="${escapeHtml(pub.id)}" data-action="open-pub" data-pub-id="${escapeHtml(pub.id)}" role="button" tabindex="0">
          <div class="pub-card-header">
            <h3 class="pub-name">${escapeHtml(pub.name)}</h3>
            <span class="rating-badge ${badgeClass}" aria-label="${pub.userReviewed ? 'Naše hodnocení' : 'Bez našeho hodnocení'}: ${escapeHtml(ratingText)}">${escapeHtml(ratingText)}</span>
          </div>
          <div class="pub-district">
            <span>${escapeHtml(pub.district)}</span>
          </div>
          ${beerSummary ? `<div class="pub-beer-tag">${escapeHtml(beerSummary)}</div>` : ''}
          ${pub.userReviewed && pub.quote ? `<div class="pub-quote">${escapeHtml(pub.quote)}</div>` : ''}
          <div class="pub-card-footer">
            <div class="pub-tags">
              ${tags.slice(0, 3).map(t => `<span class="pub-tag">${escapeHtml(t)}</span>`).join('')}
            </div>
            <span class="pub-more-btn">Otevřít detail</span>
          </div>
        </div>
      `;
    }).join("");
  }

  // Výběr hospody (vycentrování mapy + zvýraznění)
  function selectPub(pubId, openDetailDrawer = false) {
    activePubId = pubId;
    const pub = pubs.find(p => p.id === pubId);
    if (!pub) return;

    // Zvýraznění karty v seznamu
    document.querySelectorAll(".pub-card").forEach(card => {
      const isSelected = card.dataset.id === pubId;
      card.classList.toggle("active", isSelected);
      if (isSelected) {
        card.scrollIntoView({ behavior: "smooth", block: "nearest" });
      }
    });

    // Plynulý přelet mapy
    if (map && Number.isFinite(pub.lat) && Number.isFinite(pub.lng)) {
      map.flyTo([pub.lat, pub.lng], 16, {
        animate: true,
        duration: 1.0
      });

      const marker = markers[pubId];
      if (marker) {
        marker.openPopup();
      }
    }

    if (openDetailDrawer) {
      openDetail(pub);
    }
  }

  // Otevření detailu se všemi poznámkami
  function openDetail(pub) {
    const overlay = document.getElementById("detail-overlay");
    const container = document.getElementById("detail-content");

    const ratingBadgeClass = getRatingBadgeClass(pub);
    const notes = getPubNotes(pub).filter(note => !note.startsWith("[Nová poznámka]:"));
    const tags = getPubTags(pub);
    const beerSummary = getBeerSummary(pub);
    const hasBeenReviewed = pub.userReviewed === true;
    const hasRating = hasBeenReviewed && Number.isFinite(pub.rating);
    const websiteUrl = typeof pub.website === "string" && /^https?:\/\/[^\s"'<>]+$/i.test(pub.website)
      ? escapeHtml(pub.website)
      : "";
    const encodedAddr = encodeURIComponent(pub.name + ", " + pub.address);
    const googleMapsUrl = escapeHtml(`https://www.google.com/maps/search/?api=1&query=${encodedAddr}`);

    container.innerHTML = `
      <div class="detail-hero">
        <button class="detail-close-btn" data-action="close-dialog" aria-label="Zavřít detail">✕</button>
        <div class="detail-top-badges">
          <span class="rating-badge ${ratingBadgeClass}" aria-label="${hasRating ? 'Naše hodnocení' : 'Bez našeho hodnocení'}">${hasRating ? `${escapeHtml(pub.rating.toLocaleString("cs-CZ"))} / 10` : 'Bez hodnocení'}</span>
          ${beerSummary ? `<span class="pub-beer-tag" aria-label="Pivo a jeho nabídka">${escapeHtml(beerSummary)}</span>` : ""}
        </div>
        <h2 id="detail-title" class="detail-title">${escapeHtml(pub.name)}</h2>
        <div class="detail-address">${escapeHtml(pub.address)}</div>
        <div class="detail-quick-actions">
          <button class="btn-nav" data-action="center-pub" data-pub-id="${escapeHtml(pub.id)}">
            Zaměřit na mapě
          </button>
          <a href="${googleMapsUrl}" target="_blank" rel="noopener" class="btn-nav">
            Google Maps
          </a>
          ${websiteUrl ? `<a href="${websiteUrl}" target="_blank" rel="noopener noreferrer" class="btn-nav">Oficiální web</a>` : ""}
          <button class="btn-nav" data-action="copy-address" data-address="${escapeHtml(pub.address)}">
            Kopírovat adresu
          </button>
        </div>
      </div>

      <div class="detail-body">
        <div>
          <div class="detail-section-title">
            <span>${hasBeenReviewed ? "Naše zápisky" : "O podniku"}</span>
          </div>
          <p class="source-note">${hasBeenReviewed
            ? "Byli jsme tu, ale u jednotlivých bodů nejsou zvlášť uvedené zdroje."
            : "Zatím jsme tu nebyli. Informace nejsou naše vlastní hodnocení."}</p>
          <div class="notes-container">
            <ul class="user-notes-list">
              ${notes.length > 0
                ? notes.map(n => `<li>${escapeHtml(n)}</li>`).join("")
                : `<li>Zatím tu nejsou žádné poznámky.</li>`
              }
              ${pub.customUserNote ? `<li class="personal-note"><span>Naše doplnění</span>${escapeHtml(pub.customUserNote)}</li>` : ""}
            </ul>
          </div>
        </div>

        <div>
          <div class="detail-section-title">
            <span>Pivo, ceny a provoz</span>
          </div>
          <div class="info-grid">
            <div class="info-card">
              <div class="info-label">Čepované pivo</div>
              <div class="info-value">${escapeHtml(pub.beerType || "Tradiční český ležák")}</div>
            </div>
            <div class="info-card">
              <div class="info-label">Cenová relace</div>
              <div class="info-value">${escapeHtml(pub.priceLevel || "Neuvedena")}</div>
            </div>
            <div class="info-card">
              <div class="info-label">Typ podniku</div>
              <div class="info-value">${escapeHtml(getVenueTypeLabel(pub.venueType))}</div>
            </div>
            <div class="info-card">
              <div class="info-label">Otevírací doba</div>
              <div class="info-value">${escapeHtml(pub.openingHours || "Neuvedena")}</div>
            </div>
          </div>
        </div>

        <div>
          <div class="detail-section-title">
            <span>Časové údaje</span>
          </div>
          <div class="date-meta">
            <span><strong>Návštěva</strong>${formatDate(pub.lastVisited)}</span>
            <span><strong>Cena ověřena</strong>${formatDate(pub.priceCheckedAt)}</span>
          </div>
          <p class="source-note">Ceny a nabídka se můžou měnit.</p>
        </div>

        <div>
          <div class="detail-section-title">
            <span>Štítky</span>
          </div>
          <div class="pub-tags detail-tags">
            ${tags.slice(0, 3).map(t => `<span class="pub-tag">${escapeHtml(t)}</span>`).join("")}
          </div>
        </div>

        <div>
          <div class="detail-section-title">
            <span>Tvoje poznámka</span>
          </div>
          <div class="custom-user-note-box">
            <p class="source-note">
              Poznámka i případná data se ukládají v tomto prohlížeči.
            </p>
            <textarea id="custom-pub-note-${escapeHtml(pub.id)}" class="note-textarea" aria-label="Osobní poznámka k ${escapeHtml(pub.name)}" placeholder="Co jsme pili, jak bylo plno, co stálo za to?">${escapeHtml(pub.customUserNote || '')}</textarea>
            <div class="form-row date-row">
              <label class="form-label" for="visited-${escapeHtml(pub.id)}">Datum návštěvy
                <input type="date" id="visited-${escapeHtml(pub.id)}" class="form-input" value="${escapeHtml(pub.lastVisited || '')}">
              </label>
              <label class="form-label" for="price-checked-${escapeHtml(pub.id)}">Cena ověřena
                <input type="date" id="price-checked-${escapeHtml(pub.id)}" class="form-input" value="${escapeHtml(pub.priceCheckedAt || '')}">
              </label>
            </div>
            <button class="save-note-btn" data-action="save-note" data-pub-id="${escapeHtml(pub.id)}">Uložit</button>
          </div>
        </div>
      </div>
    `;

    overlay.setAttribute("aria-labelledby", "detail-title");
    overlay.removeAttribute("aria-label");
    openDialog(overlay);
  }

  function closeDetail() {
    closeDialog(document.getElementById("detail-overlay"));
  }

  function openDialog(dialog) {
    if (!dialog) return;
    if (activeDialog && activeDialog !== dialog) closeDialog(activeDialog, false);

    previouslyFocusedElement = document.activeElement;
    activeDialog = dialog;
    dialog.setAttribute("aria-hidden", "false");
    dialog.classList.add("active");

    requestAnimationFrame(() => {
      if (activeDialog !== dialog) return;
      const focusTarget = dialog.querySelector("button, input, textarea, select, [tabindex='0']");
      (focusTarget || dialog).focus();
    });
  }

  function closeDialog(dialog = activeDialog, restoreFocus = true) {
    if (!dialog) return;

    dialog.classList.remove("active");
    dialog.setAttribute("aria-hidden", "true");
    if (activeDialog !== dialog) return;

    activeDialog = null;
    if (restoreFocus && previouslyFocusedElement instanceof HTMLElement && previouslyFocusedElement.isConnected) {
      previouslyFocusedElement.focus();
    }
    previouslyFocusedElement = null;
  }

  // Uložení osobní poznámky do localStorage i backendu
  function saveCustomNote(pubId) {
    const textarea = document.getElementById(`custom-pub-note-${pubId}`);
    if (!textarea) return;
    const text = textarea.value.trim();
    const pub = pubs.find(p => p.id === pubId);
    if (pub) {
      pub.customUserNote = text;
      const visitedInput = document.getElementById(`visited-${pubId}`);
      const priceCheckedInput = document.getElementById(`price-checked-${pubId}`);
      pub.lastVisited = visitedInput ? visitedInput.value : "";
      pub.priceCheckedAt = priceCheckedInput ? priceCheckedInput.value : "";
      if (text || pub.lastVisited) pub.userReviewed = true;
      const localSaved = savePubsData();

      sendBackendRequest(`/api/pubs/${encodeURIComponent(pubId)}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          customUserNote: text,
          lastVisited: pub.lastVisited,
          priceCheckedAt: pub.priceCheckedAt
        })
      });

      if (localSaved) showToast("Uloženo v tomto prohlížeči.");
      renderList();
    }
  }

  function showToast(msg) {
    const toast = document.getElementById("toast");
    if (!toast) return;
    toast.textContent = msg;
    toast.classList.add("show");
    setTimeout(() => {
      toast.classList.remove("show");
    }, 2800);
  }

  async function copyAddress(addr) {
    try {
      await navigator.clipboard.writeText(addr);
      showToast("Adresa zkopírována do schránky.");
    } catch (error) {
      console.warn("Kopírování adresy se nezdařilo:", error);
      showToast(`Schránka není dostupná. Adresa: ${addr}`);
    }
  }

  // Pivní trasy (Pub crawls)
  function showPubCrawlsModal() {
    const container = document.getElementById("pub-crawls-container");
    if (!container) return;

    container.innerHTML = pubCrawlRoutes.map(route => {
      const stops = route.stops.map(id => pubs.find(pub => pub.id === id));
      const stopNames = stops.map(pub => pub ? pub.name : "Neznámá hospoda");
      const routeCoordinates = stops.map(pub => pub && Number.isFinite(pub.lat) && Number.isFinite(pub.lng)
        ? `${pub.lat},${pub.lng}`
        : null);
      const googleMapsUrl = routeCoordinates.length >= 2 && routeCoordinates.every(Boolean)
        ? `https://www.google.com/maps/dir/?api=1&origin=${encodeURIComponent(routeCoordinates[0])}&destination=${encodeURIComponent(routeCoordinates[routeCoordinates.length - 1])}${routeCoordinates.length > 2 ? `&waypoints=${encodeURIComponent(routeCoordinates.slice(1, -1).join("|"))}` : ""}&travelmode=walking`
        : "";

      return `
        <div class="crawl-route-card">
          <div class="crawl-route-header">
            <span class="crawl-route-title">${escapeHtml(route.title)}</span>
            <span class="pub-tag">${escapeHtml(route.badge)}</span>
          </div>
          <span class="crawl-route-description">${escapeHtml(route.description)}</span>
          <div class="crawl-stops">
            ${stopNames.map((name, i) => `
              <span class="crawl-stop-badge">${i + 1}. ${escapeHtml(name)}</span>
              ${i < stopNames.length - 1 ? `<span class="crawl-arrow">➔</span>` : ''}
            `).join("")}
          </div>
          <div class="crawl-route-actions">
            <button type="button" class="crawl-route-action" data-action="activate-route" data-route-id="${escapeHtml(route.id)}">
              Zobrazit na mapě
            </button>
            ${googleMapsUrl ? `<a class="crawl-route-action" href="${escapeHtml(googleMapsUrl)}" target="_blank" rel="noopener noreferrer">Otevřít trasu v Google Maps</a>` : ""}
          </div>
        </div>
      `;
    }).join("");

    openDialog(document.getElementById("pub-crawls-modal"));
  }

  function activatePubCrawl(routeId) {
    const route = pubCrawlRoutes.find(r => r.id === routeId);
    if (!route) return;

    closeDialog(document.getElementById("pub-crawls-modal"));

    const points = [];
    route.stops.forEach(id => {
      const pub = pubs.find(p => p.id === id);
      if (pub && Number.isFinite(pub.lat) && Number.isFinite(pub.lng)) {
        points.push([pub.lat, pub.lng]);
      }
    });

    if (!map || points.length < 2) return;

    if (currentRoutePolyline) {
      map.removeLayer(currentRoutePolyline);
    }

    currentRoutePolyline = L.polyline(points, {
      color: "#f59e0b",
      weight: 5,
      opacity: 0.85,
      dashArray: "8, 8",
      lineCap: "round"
    }).addTo(map);

    map.fitBounds(currentRoutePolyline.getBounds(), { padding: [50, 50] });

    showToast(`Trasa „${route.title}“ je na mapě.`);
  }

  // Export & Import
  function showExportModal() {
    const jsonStr = JSON.stringify(pubs, null, 2);
    document.getElementById("export-textarea").value = jsonStr;
    openDialog(document.getElementById("export-modal"));
  }

  function downloadJson() {
    const dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify(pubs, null, 2));
    const dlAnchorElem = document.createElement("a");
    dlAnchorElem.setAttribute("href", dataStr);
    dlAnchorElem.setAttribute("download", `tonkova_pivni_anatomie_${new Date().toISOString().slice(0, 10)}.json`);
    dlAnchorElem.click();
    showToast("Soubor JSON byl stažen.");
  }

  function copyExportJson() {
    const textarea = document.getElementById("export-textarea");
    navigator.clipboard.writeText(textarea.value)
      .then(() => showToast("JSON zkopírován do schránky."))
      .catch((error) => {
        console.warn("Kopírování JSON se nezdařilo:", error);
        showToast("JSON se nepodařilo zkopírovat do schránky.");
      });
  }

  function resetToDefaults() {
    if (confirm(`Opravdu chceš obnovit výchozí seznam ${getFallbackPubs().length} hospod? Tvé případné úpravy budou nahrazeny výchozím stavem.`)) {
      pubs = JSON.parse(JSON.stringify(getFallbackPubs()));
      savePubsData();
      renderMarkers();
      renderList();
      closeDialog(document.getElementById("export-modal"));
      showToast("Obnoven výchozí seznam hospod.");
    }
  }

  // Globální propojení
  window.selectPub = selectPub;
  window.openPubDetail = (id) => selectPub(id, true);
  window.closeDetail = closeDetail;
  window.copyAddress = copyAddress;
  window.centerPubOnMap = (id) => selectPub(id, false);
  window.saveCustomNote = saveCustomNote;
  window.activatePubCrawl = activatePubCrawl;

  function bindSearchControls() {
    const searchInput = document.getElementById("search-input");
    const searchClear = document.getElementById("search-clear");

    if (searchInput) {
      searchInput.addEventListener("input", (e) => {
        currentSearch = e.target.value;
        if (searchClear) searchClear.style.display = currentSearch ? "block" : "none";
        renderList({ fitMap: true });
      });
    }

    if (searchClear) {
      searchClear.addEventListener("click", function () {
        if (searchInput) searchInput.value = "";
        currentSearch = "";
        searchClear.style.display = "none";
        renderList({ fitMap: true });
      });
    }
  }

  function resetAllFilters() {
    currentFilter = "all";
    currentVenueFilter = "all";
    currentBeerFilter = "all";
    currentSearch = "";

    const searchInput = document.getElementById("search-input");
    const searchClear = document.getElementById("search-clear");
    const venueSelect = document.getElementById("filter-venue");
    const beerSelect = document.getElementById("filter-beer");

    if (searchInput) searchInput.value = "";
    if (searchClear) searchClear.style.display = "none";
    if (venueSelect) {
      venueSelect.value = "all";
      venueSelect.classList.remove("is-active");
    }
    if (beerSelect) {
      beerSelect.value = "all";
      beerSelect.classList.remove("is-active");
    }

    document.querySelectorAll(".chip").forEach((c) => {
      const isAll = c.dataset.filter === "all";
      c.classList.toggle("active", isAll);
      c.setAttribute("aria-pressed", String(isAll));
    });

    renderList({ fitMap: true });
  }

  function bindFilterControls() {
    document.querySelectorAll(".chip").forEach((chip) => {
      chip.addEventListener("click", function () {
        document.querySelectorAll(".chip").forEach((c) => {
          c.classList.remove("active");
          c.setAttribute("aria-pressed", "false");
        });
        chip.classList.add("active");
        chip.setAttribute("aria-pressed", "true");
        currentFilter = chip.dataset.filter;
        renderList({ fitMap: true });
      });
    });

    const venueSelect = document.getElementById("filter-venue");
    if (venueSelect) {
      venueSelect.addEventListener("change", (e) => {
        currentVenueFilter = e.target.value;
        venueSelect.classList.toggle("is-active", currentVenueFilter !== "all");
        renderList({ fitMap: true });
      });
    }

    const beerSelect = document.getElementById("filter-beer");
    if (beerSelect) {
      beerSelect.addEventListener("change", (e) => {
        currentBeerFilter = e.target.value;
        beerSelect.classList.toggle("is-active", currentBeerFilter !== "all");
        renderList({ fitMap: true });
      });
    }

    const resetBtn = document.getElementById("btn-reset-filters");
    if (resetBtn) {
      resetBtn.addEventListener("click", resetAllFilters);
    }
  }

  function bindSortControl() {
    const sortSelect = document.getElementById("sort-select");
    if (sortSelect) {
      sortSelect.addEventListener("change", (e) => {
        currentSort = e.target.value;
        renderList();
      });
    }
  }

  function bindMapThemeControls() {
    document.querySelectorAll(".theme-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        setMapTheme(btn.dataset.theme);
      });
    });
  }

  function setMobileListOpen(isOpen) {
    const appContainer = document.querySelector(".app-container");
    const toggle = document.getElementById("mobile-list-toggle");
    if (!appContainer || !toggle) return;

    appContainer.classList.toggle("mobile-list-open", isOpen);
    toggle.setAttribute("aria-expanded", String(isOpen));
    toggle.querySelector(".mobile-list-toggle-label").textContent = isOpen
      ? "Zpět na mapu"
      : "Zobrazit hospody";
  }

  function bindMobileListControls() {
    const toggle = document.getElementById("mobile-list-toggle");
    const mapContainer = document.querySelector(".map-container");
    if (!toggle || !mapContainer) return;

    toggle.addEventListener("click", () => {
      setMobileListOpen(!document.querySelector(".app-container").classList.contains("mobile-list-open"));
    });

    mapContainer.addEventListener("click", (event) => {
      if (event.target.closest(".map-theme-toggle")) return;
      if (document.querySelector(".app-container").classList.contains("mobile-list-open")) {
        setMobileListOpen(false);
      }
    });
  }

  function bindModalControls() {
    const routesBtn = document.getElementById("btn-routes");
    if (routesBtn) {
      routesBtn.addEventListener("click", showPubCrawlsModal);
    }

    document.querySelectorAll(".modal-overlay").forEach(overlay => {
      overlay.addEventListener("click", (e) => {
        if (e.target === overlay) {
          closeDialog(overlay);
        }
      });
    });

    const detailOverlay = document.getElementById("detail-overlay");
    if (detailOverlay) {
      detailOverlay.addEventListener("click", (event) => {
        if (event.target === detailOverlay) closeDialog(detailOverlay);
      });
    }

    document.addEventListener("click", handleActionClick);
    document.addEventListener("keydown", handleActionKeydown);
  }

  function handleActionClick(event) {
    const actionElement = event.target.closest("[data-action], .modal-close-btn");
    if (!actionElement) return;

    if (actionElement.classList.contains("modal-close-btn") || actionElement.dataset.action === "close-dialog") {
      closeDialog(actionElement.closest("[role='dialog']"));
      return;
    }

    switch (actionElement.dataset.action) {
      case "open-pub":
        selectPub(actionElement.dataset.pubId, true);
        break;
      case "copy-address":
        copyAddress(actionElement.dataset.address);
        break;
      case "center-pub":
        selectPub(actionElement.dataset.pubId, false);
        closeDetail();
        setMobileListOpen(false);
        break;
      case "save-note":
        saveCustomNote(actionElement.dataset.pubId);
        break;
      case "activate-route":
        activatePubCrawl(actionElement.dataset.routeId);
        break;
    }
  }

  function handleActionKeydown(event) {
    if (event.target.matches(".pub-card") && (event.key === "Enter" || event.key === " ")) {
      event.preventDefault();
      selectPub(event.target.dataset.pubId, true);
    }
  }

  function bindKeyboardShortcuts() {
    window.addEventListener("keydown", (e) => {
      if (!activeDialog) return;

      if (e.key === "Escape") {
        e.preventDefault();
        closeDialog();
        return;
      }

      if (e.key === "Tab") {
        const focusable = [...activeDialog.querySelectorAll(
          "a[href], button:not([disabled]), input:not([disabled]), textarea:not([disabled]), select:not([disabled]), [tabindex='0']"
        )];
        if (focusable.length === 0) {
          e.preventDefault();
          activeDialog.focus();
          return;
        }

        const first = focusable[0];
        const last = focusable[focusable.length - 1];
        if (!activeDialog.contains(document.activeElement)) {
          e.preventDefault();
          (e.shiftKey ? last : first).focus();
        } else if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    });
  }

  function initApp() {
    removeLegacySubmissions();
    loadPubsData();
    initMap();
    renderList();
    syncWithBackendIfAvailable();

    bindSearchControls();
    bindFilterControls();
    bindSortControl();
    bindMapThemeControls();
    bindMobileListControls();
    bindModalControls();
    bindKeyboardShortcuts();
  }

  // Spuštění po načtení stránky
  document.addEventListener("DOMContentLoaded", initApp);
})();
