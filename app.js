// PeakChecker – App Logic
// localStorage-based, no backend required – works on GitHub Pages

const APP = {
  version: "1.0.0",

  // ── State ──────────────────────────────────────────────
  state: {
    ascents: {}, // { peakId: { date, comment, rating, conditions } }
    filters: {
      search: "",
      areas: [],
      difficulties: [],
      seasons: [],
      minElevation: 2000,
      maxElevation: 2469,
      minPF: 0,
      maxPF: 2469,
      status: "all", // all | climbed | unclimbed
    },
    sort: "elevation_desc",
    view: "grid", // grid | table
    activePeakId: null,
  },

  // ── Persistence ────────────────────────────────────────
  load() {
    try {
      const saved = localStorage.getItem("peakchecker_ascents");
      if (saved) this.state.ascents = JSON.parse(saved);
    } catch (e) {
      this.state.ascents = {};
    }
  },

  save() {
    localStorage.setItem("peakchecker_ascents", JSON.stringify(this.state.ascents));
  },

  // ── Ascent CRUD ────────────────────────────────────────
  logAscent(peakId, data) {
    this.state.ascents[peakId] = {
      date: data.date,
      comment: data.comment || "",
      rating: data.rating || 0,
      conditions: data.conditions || "",
      loggedAt: new Date().toISOString(),
    };
    this.save();
  },

  removeAscent(peakId) {
    delete this.state.ascents[peakId];
    this.save();
  },

  isClimbed(peakId) {
    return !!this.state.ascents[peakId];
  },

  getAscent(peakId) {
    return this.state.ascents[peakId] || null;
  },

  // ── Stats ──────────────────────────────────────────────
  getStats() {
    const climbed = Object.keys(this.state.ascents).length;
    const total = ALL_PEAKS.length;
    const climbedPeaks = ALL_PEAKS.filter(p => this.isClimbed(p.id));

    const byArea = {};
    AREAS.forEach(area => {
      const areaPeaks = ALL_PEAKS.filter(p => p.area === area);
      byArea[area] = {
        total: areaPeaks.length,
        climbed: areaPeaks.filter(p => this.isClimbed(p.id)).length,
      };
    });

    const highest = climbedPeaks.length > 0
      ? climbedPeaks.reduce((a, b) => a.elevation > b.elevation ? a : b)
      : null;

    const dates = Object.values(this.state.ascents)
      .filter(a => a.date)
      .map(a => a.date)
      .sort();
    const lastDate = dates[dates.length - 1] || null;

    return { climbed, total, byArea, highest, lastDate, climbedPeaks };
  },

  // ── Filtering ──────────────────────────────────────────
  getFilteredPeaks() {
    const f = this.state.filters;
    let peaks = [...ALL_PEAKS];

    if (f.search) {
      const q = f.search.toLowerCase();
      peaks = peaks.filter(p =>
        p.name.toLowerCase().includes(q) ||
        (p.altName && p.altName.toLowerCase().includes(q)) ||
        p.municipality.toLowerCase().includes(q)
      );
    }

    if (f.areas.length > 0) {
      peaks = peaks.filter(p => f.areas.includes(p.area));
    }

    if (f.difficulties.length > 0) {
      peaks = peaks.filter(p => f.difficulties.includes(p.difficulty));
    }

    if (f.seasons.length > 0) {
      peaks = peaks.filter(p => f.seasons.some(s => p.season.includes(s)));
    }

    peaks = peaks.filter(p =>
      p.elevation >= f.minElevation &&
      p.elevation <= f.maxElevation
    );

    if (f.minPF > 0 || f.maxPF < 2469) {
      peaks = peaks.filter(p =>
        p.primaryFactor >= f.minPF &&
        p.primaryFactor <= f.maxPF
      );
    }

    if (f.status === "climbed") {
      peaks = peaks.filter(p => this.isClimbed(p.id));
    } else if (f.status === "unclimbed") {
      peaks = peaks.filter(p => !this.isClimbed(p.id));
    }

    // Sort
    switch (this.state.sort) {
      case "elevation_desc": peaks.sort((a, b) => b.elevation - a.elevation); break;
      case "elevation_asc": peaks.sort((a, b) => a.elevation - b.elevation); break;
      case "name_asc": peaks.sort((a, b) => a.name.localeCompare(b.name, "no")); break;
      case "name_desc": peaks.sort((a, b) => b.name.localeCompare(a.name, "no")); break;
      case "pf_desc": peaks.sort((a, b) => b.primaryFactor - a.primaryFactor); break;
      case "pf_asc": peaks.sort((a, b) => a.primaryFactor - b.primaryFactor); break;
    }

    return peaks;
  },
};

// ── Helpers ────────────────────────────────────────────
function difficultyInfo(d) {
  return DIFFICULTIES.find(x => x.value === d) || DIFFICULTIES[0];
}

function difficultyLabel(d) {
  const info = difficultyInfo(d);
  return `${info.icon} ${info.label}`;
}

function formatDate(dateStr) {
  if (!dateStr) return "";
  const d = new Date(dateStr);
  return d.toLocaleDateString("no-NO", { day: "numeric", month: "long", year: "numeric" });
}

function elevationColor(elev) {
  if (elev >= 2400) return "#E8703A";
  if (elev >= 2300) return "#D4A853";
  if (elev >= 2200) return "#8FA669";
  if (elev >= 2100) return "#6B9BAF";
  return "#5B8FA8";
}

function getStarRating(rating) {
  return "★".repeat(rating) + "☆".repeat(5 - rating);
}

// ── Router / Page detection ────────────────────────────
function getPage() {
  const path = window.location.pathname;
  if (path.includes("min-logg")) return "mylog";
  if (path.includes("topp")) return "peak";
  return "explore";
}

function getPeakId() {
  const params = new URLSearchParams(window.location.search);
  return parseInt(params.get("id")) || null;
}

function getPeakById(id) {
  return ALL_PEAKS.find(p => p.id === id) || null;
}
