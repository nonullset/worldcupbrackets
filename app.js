const TEAM_INFO = {
  "Algeria": { code: "dz", color: "#006633" },
  "Argentina": { code: "ar", color: "#74ACDF" },
  "Australia": { code: "au", color: "#FFCD00" },
  "Austria": { code: "at", color: "#ED2939" },
  "Belgium": { code: "be", color: "#EF3340" },
  "Bosnia and Herzegovina": { code: "ba", color: "#002F6C" },
  "Brazil": { code: "br", color: "#FDC82F" },
  "Cabo Verde": { code: "cv", color: "#003893" },
  "Canada": { code: "ca", color: "#FF0000" },
  "Colombia": { code: "co", color: "#FCD116" },
  "Congo DR": { code: "cd", color: "#007FFF" },
  "Cote d'Ivoire": { code: "ci", color: "#FF8200" },
  "Croatia": { code: "hr", color: "#C8102E" },
  "Curacao": { code: "cw", color: "#002B7F" },
  "Czechia": { code: "cz", color: "#11457E" },
  "Ecuador": { code: "ec", color: "#FFDD00" },
  "Egypt": { code: "eg", color: "#C0930C" },
  "England": { code: "gb-eng", color: "#CE1126" },
  "France": { code: "fr", color: "#002395" },
  "Germany": { code: "de", color: "#FFCC00" },
  "Ghana": { code: "gh", color: "#FCD116" },
  "Haiti": { code: "ht", color: "#00209F" },
  "IR Iran": { code: "ir", color: "#239F40" },
  "Iraq": { code: "iq", color: "#007A3D" },
  "Japan": { code: "jp", color: "#000080" },
  "Jordan": { code: "jo", color: "#C8102E" },
  "Korea Republic": { code: "kr", color: "#C8102E" },
  "Mexico": { code: "mx", color: "#006847" },
  "Morocco": { code: "ma", color: "#C1272D" },
  "Netherlands": { code: "nl", color: "#FF4F00" },
  "New Zealand": { code: "nz", color: "#FFFFFF" },
  "Norway": { code: "no", color: "#EF2B2D" },
  "Panama": { code: "pa", color: "#DA121A" },
  "Paraguay": { code: "py", color: "#D5141A" },
  "Portugal": { code: "pt", color: "#FF0000" },
  "Qatar": { code: "qa", color: "#8A1538" },
  "Saudi Arabia": { code: "sa", color: "#006C35" },
  "Scotland": { code: "gb-sct", color: "#002B7F" },
  "Senegal": { code: "sn", color: "#00E676" },
  "South Africa": { code: "za", color: "#007C59" },
  "Spain": { code: "es", color: "#C60B1E" },
  "Sweden": { code: "se", color: "#006AA7" },
  "Switzerland": { code: "ch", color: "#D52B1E" },
  "Tunisia": { code: "tn", color: "#E70013" },
  "Turkiye": { code: "tr", color: "#E30A17" },
  "United States": { code: "us", color: "#002868" },
  "Uruguay": { code: "uy", color: "#0081C8" },
  "Uzbekistan": { code: "uz", color: "#0099B5" }
};

function getTeamFlag(teamName) {
  if (!teamName) return "";
  const info = TEAM_INFO[teamName];
  if (!info || !info.code) return "";
  return `<img src="https://cdn.jsdelivr.net/gh/lipis/flag-icons@7.2.3/flags/4x3/${info.code}.svg" width="20" height="15" alt="${teamName} flag" class="flag-img" style="border-radius: 1.5px; box-shadow: 0 1px 2px rgba(0,0,0,0.15); vertical-align: middle; object-fit: cover;">`;
}

function getTeamColor(teamName) {
  if (!teamName) return "#2ec4b6";
  return TEAM_INFO[teamName] ? TEAM_INFO[teamName].color : "#2ec4b6";
}

function getTeamBadgeHtml(teamName) {
  if (!teamName) return "";
  if (teamName.startsWith("Winner Match") || teamName.startsWith("Loser Match") || teamName.startsWith("[Rank") || teamName.startsWith("Group") || teamName.startsWith("[3rd") || teamName.startsWith("[3rd Place Opponent]")) {
    return `
      <span class="opponent-badge placeholder-badge" style="background-color: rgba(255,255,255,0.05); border: 1px solid rgba(255,255,255,0.15); color: var(--color-secondary); padding: 2px 6px; border-radius: 4px; display: inline-flex; align-items: center; gap: 4px; font-size: 0.8rem; margin: 2px;">
        <span style="font-weight: 500;">${teamName}</span>
      </span>
    `;
  }
  const flag = getTeamFlag(teamName);
  const color = getTeamColor(teamName);
  return `
    <span class="opponent-badge" style="background-color: ${color}15; border: 1px solid ${color}40; color: #fff; padding: 2px 6px; border-radius: 4px; display: inline-flex; align-items: center; gap: 4px; font-size: 0.8rem; margin: 2px;">
      ${flag}
      <span style="font-weight: 500;">${teamName}</span>
    </span>
  `;
}

function getCurrentTeamForMatchSide(mNum, isTeam1) {
  if (mNum <= 88) {
    const match = koMatchDetails[mNum];
    if (!match) return "";
    return isTeam1 ? match.t1 : match.t2;
  } else {
    const config = FLOW_CONFIGS[mNum];
    if (!config) return "";
    const parentM = isTeam1 ? config.m1 : config.m2;
    return resolvedMatches[parentM] || `Winner Match ${parentM}`;
  }
}

function getSlotSourceDescription(mNum, isTeam1) {
  if (mNum <= 88) {
    const match = koMatchDetails[mNum];
    if (!match) return "";
    const slot = isTeam1 ? match.s1 : match.s2;
    const actualSlot = slot === "3rd" ? match.is3rd : slot;
    
    if (actualSlot.startsWith("3rd_")) {
      const parentSlot = actualSlot.substring(4); // e.g. "1E"
      return `3rd Place (assigned to ${parentSlot} slot)`;
    }
    const rank = actualSlot.charAt(0);
    const grp = actualSlot.charAt(1);
    const rankName = rank === "1" ? "1st Place" : "2nd Place";
    return `${rankName} Group ${grp}`;
  } else {
    const config = FLOW_CONFIGS[mNum];
    if (!config) return "";
    const parentM = isTeam1 ? config.m1 : config.m2;
    return `Winner Match ${parentM}`;
  }
}

function getSeedLabel(mNum, isTeam1) {
  if (mNum > 88) return ""; // Only R32 has group stage seeds
  const match = koMatchDetails[mNum];
  if (!match) return "";
  const slot = isTeam1 ? match.s1 : match.s2;
  if (slot === "3rd") {
    const targetSlot = match.is3rd.substring(4); // e.g. "1E"
    const qualified3rdGroups = state.thirdPlaceStandings.slice(0, 8).map(t => t.group).sort();
    const comboKey = qualified3rdGroups.join("");
    const comboAssignments = state.annexC[comboKey] ? state.annexC[comboKey].assignments : null;
    if (comboAssignments && comboAssignments[targetSlot]) {
      return comboAssignments[targetSlot]; // e.g. "3E"
    }
    return "3rd";
  }
  return slot;
}

function analyzeQualifications(grp, teamName) {
  const groupMatches = state.matches.filter(m => m.stage === "group-stage" && m.group === grp);
  const playedMatches = groupMatches.filter(m => m.homeScore !== undefined && m.awayScore !== undefined);
  const remainingMatches = groupMatches.filter(m => m.homeScore === undefined || m.awayScore === undefined);
  const teams = state.groups[grp];
  
  if (!teams) return null;
  
  const N = remainingMatches.length;
  const numScenarios = Math.pow(3, N);
  const resultsMap = {};
  
  for (let i = 0; i < numScenarios; i++) {
    let temp = i;
    const outcomes = [];
    for (let j = 0; j < N; j++) {
      outcomes.push(temp % 3);
      temp = Math.floor(temp / 3);
    }
    
    const simStats = {};
    teams.forEach(t => {
      simStats[t] = { name: t, played: 0, wins: 0, draws: 0, losses: 0, gf: 0, ga: 0, gd: 0, pts: 0 };
    });
    
    playedMatches.forEach(m => {
      const h = m.homeTeam;
      const a = m.awayTeam;
      simStats[h].played++;
      simStats[a].played++;
      simStats[h].gf += m.homeScore;
      simStats[h].ga += m.awayScore;
      simStats[a].gf += m.awayScore;
      simStats[a].ga += m.homeScore;
      if (m.homeScore > m.awayScore) {
        simStats[h].wins++;
        simStats[a].losses++;
        simStats[h].pts += 3;
      } else if (m.awayScore > m.homeScore) {
        simStats[a].wins++;
        simStats[h].losses++;
        simStats[a].pts += 3;
      } else {
        simStats[h].draws++;
        simStats[a].draws++;
        simStats[h].pts += 1;
        simStats[a].pts += 1;
      }
    });
    
    const teamOutcomes = [];
    const otherOutcomes = [];
    
    remainingMatches.forEach((m, idx) => {
      const h = m.homeTeam;
      const a = m.awayTeam;
      simStats[h].played++;
      simStats[a].played++;
      const res = outcomes[idx];
      
      let matchResText = "";
      if (res === 0) { // Home win
        simStats[h].wins++;
        simStats[a].losses++;
        simStats[h].pts += 3;
        simStats[h].gf += 1;
        simStats[a].ga += 1;
        matchResText = `${h} wins`;
      } else if (res === 2) { // Away win
        simStats[a].wins++;
        simStats[h].losses++;
        simStats[a].pts += 3;
        simStats[a].gf += 1;
        simStats[a].ga += 1;
        matchResText = `${a} wins`;
      } else { // Draw
        simStats[h].draws++;
        simStats[a].draws++;
        simStats[h].pts += 1;
        simStats[a].pts += 1;
        matchResText = `Draw`;
      }
      
      if (h === teamName) {
        const ourRes = res === 0 ? "Win" : res === 1 ? "Draw" : "Loss";
        teamOutcomes.push(`${ourRes} vs ${a}`);
      } else if (a === teamName) {
        const ourRes = res === 2 ? "Win" : res === 1 ? "Draw" : "Loss";
        teamOutcomes.push(`${ourRes} vs ${h}`);
      } else {
        otherOutcomes.push(`${h} vs ${a}: ${matchResText}`);
      }
    });
    
    teams.forEach(t => {
      simStats[t].gd = simStats[t].gf - simStats[t].ga;
    });
    
    const sorted = teams.map(t => simStats[t]).sort((a_team, b_team) => {
      if (b_team.pts !== a_team.pts) return b_team.pts - a_team.pts;
      if (b_team.gd !== a_team.gd) return b_team.gd - a_team.gd;
      if (b_team.gf !== a_team.gf) return b_team.gf - a_team.gf;
      return a_team.name.localeCompare(b_team.name);
    });
    
    const rank = sorted.findIndex(t => t.name === teamName) + 1;
    const teamKey = teamOutcomes.length > 0 ? teamOutcomes.join(", ") : "No remaining matches";
    
    if (!resultsMap[teamKey]) {
      resultsMap[teamKey] = {
        total: 0,
        ranks: { 1: 0, 2: 0, 3: 0, 4: 0 },
        scenariosByRank: { 1: [], 2: [], 3: [], 4: [] }
      };
    }
    
    resultsMap[teamKey].total++;
    resultsMap[teamKey].ranks[rank]++;
    if (otherOutcomes.length > 0) {
      resultsMap[teamKey].scenariosByRank[rank].push(otherOutcomes.join(" AND "));
    }
  }
  
  return {
    resultsMap,
    remainingMatchesCount: N
  };
}

function getRankConditionsHtml(analysis, rank) {
  if (!analysis) return "";
  
  if (analysis.remainingMatchesCount === 0) {
    return `<div style="font-size: 0.8rem; color: var(--color-secondary);">All group stage matches are completed.</div>`;
  }
  
  const paths = [];
  let isAlwaysTrue = true;
  let isAlwaysFalse = true;
  
  for (let key in analysis.resultsMap) {
    const data = analysis.resultsMap[key];
    const count = data.ranks[rank];
    if (count > 0) {
      isAlwaysFalse = false;
      const prob = ((count / data.total) * 100).toFixed(0);
      paths.push({ key, count, total: data.total, prob, scenarios: data.scenariosByRank[rank] });
      if (count < data.total) {
        isAlwaysTrue = false;
      }
    } else {
      isAlwaysTrue = false;
    }
  }
  
  if (isAlwaysFalse) {
    return `<div style="font-size: 0.8rem; color: #ff4d4d; font-weight: 500;">🔒 Mathematically impossible to finish in this position.</div>`;
  }
  
  if (isAlwaysTrue) {
    return `<div style="font-size: 0.8rem; color: var(--green-accent); font-weight: 500;">🔒 Already mathematically guaranteed to finish in this position!</div>`;
  }
  
  paths.sort((a, b) => b.prob - a.prob);
  
  let html = `<div class="qualify-paths" style="margin-top: 0.5rem; font-size: 0.8rem;">
    <div style="font-weight: 600; color: var(--teal-accent); margin-bottom: 0.4rem; font-size: 0.72rem; text-transform: uppercase; letter-spacing: 0.5px;">Outcome Scenarios:</div>
    <ul style="list-style-type: none; padding-left: 0; margin: 0; display: flex; flex-direction: column; gap: 0.5rem;">
  `;
  
  paths.forEach(p => {
    let detailText = "";
    if (p.prob == 100) {
      detailText = `<span style="color: var(--green-accent); font-weight: 600;">(Guarantees rank)</span>`;
    } else {
      detailText = `<span style="color: var(--teal-accent); font-weight: 600;">(${p.prob}% chance)</span>`;
      const uniqueOthers = [...new Set(p.scenarios)];
      if (uniqueOthers.length > 0 && uniqueOthers.length <= 3) {
        const otherConds = uniqueOthers.map(o => `<span style="color: #fff; font-weight: 500;">${o}</span>`).join(" <span style='color: var(--color-secondary);'>OR</span> ");
        detailText += `<br><span style="font-size: 0.75rem; color: var(--color-secondary); padding-left: 0.8rem; display: block; line-height: 1.4;">➔ Requires other results: ${otherConds}</span>`;
      } else if (uniqueOthers.length > 3) {
        detailText += `<br><span style="font-size: 0.75rem; color: var(--color-secondary); padding-left: 0.8rem; display: block; line-height: 1.4;">➔ Requires specific outcomes from other matches.</span>`;
      }
    }
    
    html += `
      <li style="border-left: 2px solid rgba(46, 196, 182, 0.3); padding-left: 0.6rem; line-height: 1.4;">
        <span style="color: #fff; font-weight: 600;">${p.key}</span> ${detailText}
      </li>
    `;
  });
  
  html += `</ul></div>`;
  return html;
}

function getPotentialTeamsInSlot(slot) {
  if (!slot) return [];
  
  if (slot.startsWith("3rd_")) {
    const targetSlot = slot.substring(4); // e.g. "1E"
    const possibleGroups = new Set();
    
    for (let comboKey in state.annexC) {
      let isComboPossible = true;
      for (let i = 0; i < comboKey.length; i++) {
        const gLetter = comboKey.charAt(i);
        const pos = groupPossiblePositions[gLetter];
        if (!pos) continue;
        
        let canFin3rd = false;
        for (let tName in pos) {
          if (pos[tName].has(3)) {
            canFin3rd = true;
            break;
          }
        }
        if (!canFin3rd) {
          isComboPossible = false;
          break;
        }
      }
      
      if (isComboPossible) {
        const assignments = state.annexC[comboKey].assignments;
        if (assignments && assignments[targetSlot]) {
          const code = assignments[targetSlot]; // e.g. "3E"
          const grpLetter = code.charAt(1);
          possibleGroups.add(grpLetter);
        }
      }
    }
    
    const teamsList = [];
    possibleGroups.forEach(grpLetter => {
      const pos = groupPossiblePositions[grpLetter];
      if (pos) {
        for (let tName in pos) {
          if (pos[tName].has(3)) {
            teamsList.push(tName);
          }
        }
      }
    });
    return [...new Set(teamsList)];
  } else {
    const rank = parseInt(slot.charAt(0));
    const grp = slot.charAt(1);
    const pos = groupPossiblePositions[grp];
    const teamsList = [];
    if (pos) {
      for (let tName in pos) {
        if (pos[tName].has(rank)) {
          teamsList.push(tName);
        }
      }
    }
    return teamsList;
  }
}

function getPotentialTeamsForMatchSide(mNum, isTeam1) {
  if (mNum <= 88) {
    const match = koMatchDetails[mNum];
    if (!match) return [];
    const slot = isTeam1 ? match.s1 : match.s2;
    const actualSlot = slot === "3rd" ? match.is3rd : slot;
    return getPotentialTeamsInSlot(actualSlot);
  } else {
    const config = FLOW_CONFIGS[mNum];
    if (!config) return [];
    const parentM = isTeam1 ? config.m1 : config.m2;
    const pT1 = getPotentialTeamsForMatchSide(parentM, true);
    const pT2 = getPotentialTeamsForMatchSide(parentM, false);
    return [...new Set([...pT1, ...pT2])];
  }
}

// Global state
let state = {
  matches: [],       // Local copy of matches
  teamsStats: {},    // Map of team -> stats
  groupStandings: {}, // Map of group -> list of teams sorted
  thirdPlaceStandings: [], // Sorted list of 3rd place teams
  annexC: {},        // Matrix of 495 combinations
  groups: {},        // Map of group -> list of 4 teams
  knockoutScores: {} // Map of matchNumber -> {score1, score2, psoWinner}
};

let groupGuaranteesCache = {};
let koMatchDetails = {};
let resolvedMatches = {};
let groupPossiblePositions = {};
let lastSidebarGroup = null;

// Global bracket constants
const FLOW_CONFIGS = {
  89: { m1: 74, m2: 77 },
  90: { m1: 73, m2: 75 },
  91: { m1: 76, m2: 78 },
  92: { m1: 79, m2: 80 },
  93: { m1: 83, m2: 84 },
  94: { m1: 81, m2: 82 },
  95: { m1: 86, m2: 88 },
  96: { m1: 85, m2: 87 },
  
  97: { m1: 89, m2: 90 },
  98: { m1: 93, m2: 94 },
  99: { m1: 91, m2: 92 },
  100: { m1: 95, m2: 96 },
  
  101: { m1: 97, m2: 98 },
  102: { m1: 99, m2: 100 },
  
  103: { m1: 101, m2: 102, isLoser: true },
  104: { m1: 101, m2: 102 }
};

const BRACKET_POINTERS = {
  73: "Winner plays in R16 Match 90",
  74: "Winner plays in R16 Match 89",
  75: "Winner plays in R16 Match 90",
  76: "Winner plays in R16 Match 91",
  77: "Winner plays in R16 Match 89",
  78: "Winner plays in R16 Match 91",
  79: "Winner plays in R16 Match 92",
  80: "Winner plays in R16 Match 92",
  81: "Winner plays in R16 Match 94",
  82: "Winner plays in R16 Match 94",
  83: "Winner plays in R16 Match 93",
  84: "Winner plays in R16 Match 93",
  85: "Winner plays in R16 Match 96",
  86: "Winner plays in R16 Match 95",
  87: "Winner plays in R16 Match 96",
  88: "Winner plays in R16 Match 95",
  
  89: "Winner plays in QF Match 97",
  90: "Winner plays in QF Match 97",
  91: "Winner plays in QF Match 99",
  92: "Winner plays in QF Match 99",
  93: "Winner plays in QF Match 98",
  94: "Winner plays in QF Match 98",
  95: "Winner plays in QF Match 100",
  96: "Winner plays in QF Match 100",
  
  97: "Winner plays in SF Match 101",
  98: "Winner plays in SF Match 101",
  99: "Winner plays in SF Match 102",
  100: "Winner plays in SF Match 102",
  
  101: "Winner to Final (M104), Loser to Bronze (M103)",
  102: "Winner to Final (M104), Loser to Bronze (M103)",
  
  103: "Bronze Match",
  104: "World Cup 2026 Champion"
};


// Initialize
document.addEventListener("DOMContentLoaded", () => {
  initData();
  setupTabs();
  setupListeners();
  calculateAll();
  populateAnalyzerTeams();
  updateAnalyzer();
  
  // Silently fetch and sync live scores on page load
  performLiveSync(false);
});

// Setup data from preloaded data.js
function initData() {
  state.matches = JSON.parse(JSON.stringify(WORLD_CUP_DATA.matches));
  state.groups = JSON.parse(JSON.stringify(WORLD_CUP_DATA.groups));
  state.annexC = JSON.parse(JSON.stringify(WORLD_CUP_DATA.annex_c));
  
  // Initialize knockout scores mapping from matches data
  state.matches.forEach(m => {
    if (m.stage !== "group-stage") {
      state.knockoutScores[m.matchNumber] = {
        score1: "",
        score2: "",
        psoWinner: ""
      };
    }
  });
  
  // Render group matches inputs
  renderGroupMatches();
}

// Tab navigation handler
function setupTabs() {
  const tabs = document.querySelectorAll(".tab-btn");
  tabs.forEach(tab => {
    tab.addEventListener("click", () => {
      tabs.forEach(t => t.classList.remove("active"));
      tab.classList.add("active");
      
      const paneId = tab.getAttribute("data-tab");
      document.querySelectorAll(".tab-pane").forEach(pane => {
        pane.classList.remove("active");
      });
      document.getElementById(paneId).classList.add("active");
    });
  });
}

// Event Listeners
function setupListeners() {
  // Search box for group matches
  document.getElementById("match-search").addEventListener("input", (e) => {
    const val = e.target.value.toLowerCase().trim();
    const rows = document.querySelectorAll(".match-card");
    
    let filterGroup = null;
    if (val.startsWith("grp:") || val.startsWith("group:")) {
      const parts = val.split(":");
      if (parts.length > 1) {
        filterGroup = parts[1].trim();
      }
    }
    
    rows.forEach(row => {
      const matchNum = row.getAttribute("data-num");
      const group = row.getAttribute("data-group").toLowerCase();
      const t1 = row.getAttribute("data-t1").toLowerCase();
      const t2 = row.getAttribute("data-t2").toLowerCase();
      
      if (filterGroup !== null) {
        // User is searching specifically for a group (e.g. grp:A or group:A)
        if (filterGroup === "" || group === filterGroup || group.includes(filterGroup)) {
          row.style.display = "grid";
        } else {
          row.style.display = "none";
        }
      } else {
        // General search
        if (val === "" || matchNum.includes(val) || group.includes(val) || t1.includes(val) || t2.includes(val)) {
          row.style.display = "grid";
        } else {
          row.style.display = "none";
        }
      }
    });
  });

  // Sync Live Scores Button
  document.getElementById("sync-scores-btn").addEventListener("click", syncLiveScores);
  document.getElementById("reset-btn").addEventListener("click", resetSimulator);

  // Analyzer team select
  document.getElementById("analyzer-team-select").addEventListener("change", () => {
    updateAnalyzer();
  });

  // Toggle collapse on scenario boxes
  document.querySelectorAll(".scenario-header").forEach(header => {
    header.addEventListener("click", () => {
      const box = header.closest(".scenario-box");
      box.classList.toggle("collapsed");
      const icon = header.querySelector(".toggle-icon");
      if (icon) {
        icon.textContent = box.classList.contains("collapsed") ? "▼" : "▲";
      }
    });
  });
}

// Render Group Matches List
function renderGroupMatches() {
  const container = document.getElementById("matches-list");
  container.innerHTML = "";
  
  const groupMatches = state.matches.filter(m => m.stage === "group-stage");
  
  groupMatches.forEach(m => {
    const card = document.createElement("div");
    card.className = "match-card";
    card.setAttribute("data-num", m.matchNumber);
    card.setAttribute("data-group", m.group);
    card.setAttribute("data-t1", m.homeTeam);
    card.setAttribute("data-t2", m.awayTeam);
    
    card.innerHTML = `
      <div class="match-num">#${m.matchNumber}</div>
      <div class="match-grp">${m.group}</div>
      <div class="team-name team-home" title="${m.homeTeam}">
        <span class="name-text">${m.homeTeam}</span>
        <span class="flag-icon">${getTeamFlag(m.homeTeam)}</span>
      </div>
      <input type="number" min="0" class="score-input score-home" data-match="${m.matchNumber}" value="${m.homeScore !== undefined ? m.homeScore : ""}">
      <div class="vs-divider">:</div>
      <input type="number" min="0" class="score-input score-away" data-match="${m.matchNumber}" value="${m.awayScore !== undefined ? m.awayScore : ""}">
      <div class="team-name team-away" title="${m.awayTeam}">
        <span class="flag-icon">${getTeamFlag(m.awayTeam)}</span>
        <span class="name-text">${m.awayTeam}</span>
      </div>
    `;
    
    // Add input listeners
    card.querySelectorAll(".score-input").forEach(input => {
      input.addEventListener("input", (e) => {
        const mNum = parseInt(e.target.getAttribute("data-match"));
        const match = state.matches.find(gm => gm.matchNumber === mNum);
        
        const homeVal = card.querySelector(".score-home").value;
        const awayVal = card.querySelector(".score-away").value;
        
        if (homeVal !== "" && awayVal !== "") {
          match.homeScore = parseInt(homeVal);
          match.awayScore = parseInt(awayVal);
        } else {
          delete match.homeScore;
          delete match.awayScore;
        }
        
        calculateAll();
        updateAnalyzer();
      });
    });
    
    container.appendChild(card);
  });
}

// Populate dropdown for path analyzer
function populateAnalyzerTeams() {
  const select = document.getElementById("analyzer-team-select");
  select.innerHTML = "";
  
  // Sort teams alphabetically
  let allTeams = [];
  for (let grp in state.groups) {
    state.groups[grp].forEach(t => allTeams.push({ name: t, group: grp }));
  }
  allTeams.sort((a, b) => a.name.localeCompare(b.name));
  
  allTeams.forEach(t => {
    const opt = document.createElement("option");
    opt.value = t.name;
    opt.textContent = `${t.name} (Group ${t.group})`;
    select.appendChild(opt);
  });
}

// Calculate Standings, Best 3rd place, and Knockouts
function calculateAll() {
  calculateStandings();
  calculateThirdPlace();
  calculateKnockouts();
  updateThirdPlaceAnalysis();
}

// Core Standings Logic
function calculateStandings() {
  // Initialize Stats for all teams
  state.teamsStats = {};
  for (let grp in state.groups) {
    state.groups[grp].forEach(team => {
      state.teamsStats[team] = {
        name: team,
        group: grp,
        played: 0,
        wins: 0,
        draws: 0,
        losses: 0,
        gf: 0,
        ga: 0,
        gd: 0,
        pts: 0
      };
    });
  }
  
  // Process Group Matches
  const groupMatches = state.matches.filter(m => m.stage === "group-stage");
  groupMatches.forEach(m => {
    if (m.homeScore !== undefined && m.awayScore !== undefined) {
      const hStats = state.teamsStats[m.homeTeam];
      const aStats = state.teamsStats[m.awayTeam];
      
      hStats.played++;
      aStats.played++;
      hStats.gf += m.homeScore;
      hStats.ga += m.awayScore;
      aStats.gf += m.awayScore;
      aStats.ga += m.homeScore;
      
      if (m.homeScore > m.awayScore) {
        hStats.wins++;
        aStats.losses++;
        hStats.pts += 3;
      } else if (m.awayScore > m.homeScore) {
        aStats.wins++;
        hStats.losses++;
        aStats.pts += 3;
      } else {
        hStats.draws++;
        aStats.draws++;
        hStats.pts += 1;
        aStats.pts += 1;
      }
      
      hStats.gd = hStats.gf - hStats.ga;
      aStats.gd = aStats.gf - aStats.ga;
    }
  });
  
  // Sort teams within each group
  state.groupStandings = {};
  for (let grp in state.groups) {
    const groupTeams = state.groups[grp].map(team => state.teamsStats[team]);
    
    groupTeams.sort((a, b) => {
      // Points
      if (b.pts !== a.pts) return b.pts - a.pts;
      // Goal Difference
      if (b.gd !== a.gd) return b.gd - a.gd;
      // Goals For
      if (b.gf !== a.gf) return b.gf - a.gf;
      // Fallback alphabetical
      return a.name.localeCompare(b.name);
    });
    
    state.groupStandings[grp] = groupTeams;
  }
  
  // Render Group Tables
  renderGroupTables();
}

// Render Group Tables
function renderGroupTables() {
  const container = document.getElementById("groups-grid");
  container.innerHTML = "";
  
  for (let grp in state.groupStandings) {
    const card = document.createElement("div");
    card.className = "group-card card";
    
    let rowsHTML = "";
    state.groupStandings[grp].forEach((t, idx) => {
      const isTop2 = idx < 2;
      const is3rd = idx === 2;
      let trClass = "";
      if (isTop2) trClass = "qualify-top2";
      else if (is3rd) trClass = "qualify-3rd";
      
      rowsHTML += `
        <tr class="${trClass}">
          <td>${idx + 1}</td>
          <td class="text-left team-name">${getTeamFlag(t.name)} ${t.name}</td>
          <td>${t.played}</td>
          <td>${t.wins}</td>
          <td>${t.draws}</td>
          <td>${t.losses}</td>
          <td>${t.gf}</td>
          <td>${t.ga}</td>
          <td>${t.gd >= 0 ? "+" + t.gd : t.gd}</td>
          <td>${t.pts}</td>
        </tr>
      `;
    });
    
    card.innerHTML = `
      <h3>Group ${grp}</h3>
      <div class="table-container">
        <table class="standings-table">
          <thead>
            <tr>
              <th style="width: 25px">Pos</th>
              <th class="text-left">Team</th>
              <th>Pl</th>
              <th>W</th>
              <th>D</th>
              <th>L</th>
              <th>GF</th>
              <th>GA</th>
              <th>GD</th>
              <th>Pts</th>
            </tr>
          </thead>
          <tbody>
            ${rowsHTML}
          </tbody>
        </table>
      </div>
    `;
    
    container.appendChild(card);
  }
}

// Calculate Best 3rd place teams
function calculateThirdPlace() {
  // Extract 3rd place team from each of the 12 groups
  const candidates = [];
  for (let grp in state.groupStandings) {
    const teamStats = state.groupStandings[grp][2]; // index 2 is Pos 3
    candidates.push(teamStats);
  }
  
  // Sort candidates
  candidates.sort((a, b) => {
    if (b.pts !== a.pts) return b.pts - a.pts;
    if (b.gd !== a.gd) return b.gd - a.gd;
    if (b.gf !== a.gf) return b.gf - a.gf;
    // Alphabetical fallback
    return a.name.localeCompare(b.name);
  });
  
  state.thirdPlaceStandings = candidates;
  
  // Render Third Place Table
  const body = document.getElementById("third-place-body");
  body.innerHTML = "";
  
  candidates.forEach((t, idx) => {
    const isAdvancing = idx < 8; // Top 8 advance
    const trClass = isAdvancing ? "qualify-3rd-active" : "";
    
    body.innerHTML += `
      <tr class="${trClass}">
        <td>${idx + 1}</td>
        <td style="font-weight: bold; color: var(--teal-accent)">${t.group}</td>
        <td class="text-left team-name">${getTeamFlag(t.name)} ${t.name}</td>
        <td>${t.played}</td>
        <td>${t.wins}</td>
        <td>${t.draws}</td>
        <td>${t.losses}</td>
        <td>${t.gf}</td>
        <td>${t.ga}</td>
        <td>${t.gd >= 0 ? "+" + t.gd : t.gd}</td>
        <td>${t.pts}</td>
      </tr>
    `;
  });
}

// Dynamic Knockout Bracket progression
function calculateKnockouts() {
  // Clear group guarantees cache
  groupGuaranteesCache = {};
  koMatchDetails = {};
  resolvedMatches = {};
  groupPossiblePositions = {};

  // Pre-calculate possible positions for all groups
  for (let grp in state.groups) {
    calculateGroupGuarantees(grp);
  }
  
  // 1. Gather the 8 advancing third place group letters
  const qualified3rdGroups = state.thirdPlaceStandings.slice(0, 8).map(t => t.group).sort();
  const comboKey = qualified3rdGroups.join("");
  
  // 2. Lookup in Annex C
  const comboAssignments = state.annexC[comboKey] ? state.annexC[comboKey].assignments : null;
  
  // Helper to get 1st, 2nd, or 3rd place team names by group
  function getTeamByRank(grp, rankNum) {
    if (!state.groupStandings[grp]) return `[Rank ${rankNum} Group ${grp}]`;
    return state.groupStandings[grp][rankNum - 1].name;
  }
  
  // Resolve R32 teams
  // We define each of the 32 slots:
  const r32Teams = {};
  
  // Regular matchups (spelling or placement fixed)
  r32Teams["2A"] = getTeamByRank("A", 2);
  r32Teams["2B"] = getTeamByRank("B", 2);
  r32Teams["1E"] = getTeamByRank("E", 1);
  r32Teams["1F"] = getTeamByRank("F", 1);
  r32Teams["2C"] = getTeamByRank("C", 2);
  r32Teams["1C"] = getTeamByRank("C", 1);
  r32Teams["2F"] = getTeamByRank("F", 2);
  r32Teams["1I"] = getTeamByRank("I", 1);
  r32Teams["2E"] = getTeamByRank("E", 2);
  r32Teams["2I"] = getTeamByRank("I", 2);
  r32Teams["1A"] = getTeamByRank("A", 1);
  r32Teams["1L"] = getTeamByRank("L", 1);
  r32Teams["1D"] = getTeamByRank("D", 1);
  r32Teams["1G"] = getTeamByRank("G", 1);
  r32Teams["2K"] = getTeamByRank("K", 2);
  r32Teams["2L"] = getTeamByRank("L", 2);
  r32Teams["1H"] = getTeamByRank("H", 1);
  r32Teams["2J"] = getTeamByRank("J", 2);
  r32Teams["1B"] = getTeamByRank("B", 1);
  r32Teams["1J"] = getTeamByRank("J", 1);
  r32Teams["2H"] = getTeamByRank("H", 2);
  r32Teams["1K"] = getTeamByRank("K", 1);
  r32Teams["2D"] = getTeamByRank("D", 2);
  r32Teams["2G"] = getTeamByRank("G", 2);
  
  // Third place slots (resolved dynamically via Annex C lookup)
  if (comboAssignments) {
    const slots = ["1A", "1B", "1D", "1E", "1G", "1I", "1K", "1L"];
    slots.forEach(slot => {
      const code = comboAssignments[slot]; // e.g. "3E"
      const grp = code.charAt(1); // Group letter
      r32Teams["3rd_" + slot] = getTeamByRank(grp, 3);
    });
  } else {
    // Fallback if not all groups completed yet
    const slots = ["1A", "1B", "1D", "1E", "1G", "1I", "1K", "1L"];
    slots.forEach(slot => {
      r32Teams["3rd_" + slot] = `[3rd Place Opponent]`;
    });
  }
  
  // 3. Define the full bracket matchups
  // Row number mapping for dynamic flow:
  // Match number -> [Team 1 Source, Team 2 Source]
  koMatchDetails = {
    // R32
    73: { t1: r32Teams["2A"], t2: r32Teams["2B"], s1: "2A", s2: "2B", label: "2A vs 2B" },
    74: { t1: r32Teams["1E"], t2: r32Teams["3rd_1E"], s1: "1E", s2: "3rd", is3rd: "3rd_1E", label: "1E vs 3rd" },
    75: { t1: r32Teams["1F"], t2: r32Teams["2C"], s1: "1F", s2: "2C", label: "1F vs 2C" },
    76: { t1: r32Teams["1C"], t2: r32Teams["2F"], s1: "1C", s2: "2F", label: "1C vs 2F" },
    77: { t1: r32Teams["1I"], t2: r32Teams["3rd_1I"], s1: "1I", s2: "3rd", is3rd: "3rd_1I", label: "1I vs 3rd" },
    78: { t1: r32Teams["2E"], t2: r32Teams["2I"], s1: "2E", s2: "2I", label: "2E vs 2I" },
    79: { t1: r32Teams["1A"], t2: r32Teams["3rd_1A"], s1: "1A", s2: "3rd", is3rd: "3rd_1A", label: "1A vs 3rd" },
    80: { t1: r32Teams["1L"], t2: r32Teams["3rd_1L"], s1: "1L", s2: "3rd", is3rd: "3rd_1L", label: "1L vs 3rd" },
    81: { t1: r32Teams["1D"], t2: r32Teams["3rd_1D"], s1: "1D", s2: "3rd", is3rd: "3rd_1D", label: "1D vs 3rd" },
    82: { t1: r32Teams["1G"], t2: r32Teams["3rd_1G"], s1: "1G", s2: "3rd", is3rd: "3rd_1G", label: "1G vs 3rd" },
    83: { t1: r32Teams["2K"], t2: r32Teams["2L"], s1: "2K", s2: "2L", label: "2K vs 2L" },
    84: { t1: r32Teams["1H"], t2: r32Teams["2J"], s1: "1H", s2: "2J", label: "1H vs 2J" },
    85: { t1: r32Teams["1B"], t2: r32Teams["3rd_1B"], s1: "1B", s2: "3rd", is3rd: "3rd_1B", label: "1B vs 3rd" },
    86: { t1: r32Teams["1J"], t2: r32Teams["2H"], s1: "1J", s2: "2H", label: "1J vs 2H" },
    87: { t1: r32Teams["1K"], t2: r32Teams["3rd_1K"], s1: "1K", s2: "3rd", is3rd: "3rd_1K", label: "1K vs 3rd" },
    88: { t1: r32Teams["2D"], t2: r32Teams["2G"], s1: "2D", s2: "2G", label: "2D vs 2G" }
  };
  
  // Resolve actual Team 2 if it's a dynamic 3rd place slot
  for (let mNum in koMatchDetails) {
    const match = koMatchDetails[mNum];
    if (match.is3rd) {
      match.t2 = r32Teams[match.is3rd];
      const slotCode = match.is3rd.substring(4); // e.g. "1E"
      match.label = `${slotCode} vs ${comboAssignments ? comboAssignments[slotCode] : "3rd"}`;
    }
  }
  
  // Flow logic function to resolve match winner
  resolvedMatches = {};
  
  function getWinner(mNum) {
    if (resolvedMatches[mNum]) return resolvedMatches[mNum];
    
    let t1, t2;
    if (mNum <= 88) {
      t1 = koMatchDetails[mNum].t1;
      t2 = koMatchDetails[mNum].t2;
    } else {
      // Flow from previous matches
      const flow = FLOW_CONFIGS[mNum];
      t1 = getWinner(flow.m1);
      t2 = getWinner(flow.m2);
    }
    
    const score = state.knockoutScores[mNum];
    let winner = `Winner Match ${mNum}`;
    
    if (score.score1 !== "" && score.score2 !== "") {
      const s1 = parseInt(score.score1);
      const s2 = parseInt(score.score2);
      if (s1 > s2) {
        winner = t1;
      } else if (s2 > s1) {
        winner = t2;
      } else {
        // Draw, check override shootout winner
        winner = score.psoWinner || `Winner Match ${mNum}`;
      }
    }
    
    resolvedMatches[mNum] = winner;
    return winner;
  }
  
  // Specialized function to get loser of a match for Bronze final
  function getLoser(mNum) {
    const flow = FLOW_CONFIGS[mNum];
    const t1 = getWinner(flow.m1);
    const t2 = getWinner(flow.m2);
    
    const score = state.knockoutScores[mNum];
    if (score.score1 !== "" && score.score2 !== "") {
      const s1 = parseInt(score.score1);
      const s2 = parseInt(score.score2);
      if (s1 > s2) return t2;
      if (s2 > s1) return t1;
      
      const winner = score.psoWinner;
      if (winner === t1) return t2;
      if (winner === t2) return t1;
    }
    return `Loser Match ${mNum}`;
  }

  // Helper to determine if a knockout match is guaranteed given the group stage scores
  function isMatchGuaranteed(mNum) {
    function isGroupFinished(grp) {
      const groupMatches = state.matches.filter(m => m.stage === "group-stage" && m.group === grp);
      return groupMatches.every(m => m.homeScore !== undefined && m.awayScore !== undefined);
    }

    function isAllGroupsFinished() {
      const groupMatches = state.matches.filter(m => m.stage === "group-stage");
      return groupMatches.every(m => m.homeScore !== undefined && m.awayScore !== undefined);
    }

    if (mNum <= 88) {
      const match = koMatchDetails[mNum];
      if (match.is3rd) {
        return isAllGroupsFinished();
      } else {
        const grpMap = {
          73: ["A", "B"],
          75: ["F", "C"],
          76: ["C", "F"],
          78: ["E", "I"],
          83: ["K", "L"],
          84: ["H", "J"],
          86: ["J", "H"],
          88: ["D", "G"]
        };
        const grps = grpMap[mNum];
        return isGroupFinished(grps[0]) && isGroupFinished(grps[1]);
      }
    } else {
      const flow = FLOW_CONFIGS[mNum];
      const m1Guaranteed = isMatchGuaranteed(flow.m1);
      const m1Score = state.knockoutScores[flow.m1];
      const m1Completed = m1Score && m1Score.score1 !== "" && m1Score.score2 !== "";
      
      const m2Guaranteed = isMatchGuaranteed(flow.m2);
      const m2Score = state.knockoutScores[flow.m2];
      const m2Completed = m2Score && m2Score.score1 !== "" && m2Score.score2 !== "";
      
      return m1Guaranteed && m1Completed && m2Guaranteed && m2Completed;
    }
  }

  // Helper to determine if a team's presence in a match slot is guaranteed mathematically
  function isTeamGuaranteed(teamName, mNum, isTeam1) {
    if (!teamName || teamName.startsWith("Winner Match") || teamName.startsWith("Loser Match") || teamName.startsWith("Group") || teamName.startsWith("[Rank")) {
      return false;
    }
    
    if (mNum <= 88) {
      const match = koMatchDetails[mNum];
      const slot = isTeam1 ? match.s1 : match.s2;
      if (!slot || slot === "3rd") return false;
      
      const pos = parseInt(slot.charAt(0));
      const grp = slot.charAt(1);
      
      const guaranteed = calculateGroupGuarantees(grp);
      return guaranteed[teamName] === pos;
    } else {
      const config = FLOW_CONFIGS[mNum];
      const parentMatchNum = isTeam1 ? config.m1 : config.m2;
      
      const parentScore = state.knockoutScores[parentMatchNum];
      const parentCompleted = parentScore && parentScore.score1 !== "" && parentScore.score2 !== "";
      if (!parentCompleted) return false;
      
      return isMatchGuaranteed(parentMatchNum);
    }
  }

  // Render Bracket Tree columns
  renderBracketColumn("ko-r32", [74, 77, 73, 75, 83, 84, 81, 82, 76, 78, 79, 80, 86, 88, 85, 87], (mNum) => {
    const isGuar = isMatchGuaranteed(mNum);
    const t1 = koMatchDetails[mNum].t1;
    const t2 = koMatchDetails[mNum].t2;
    return { 
      t1: t1, 
      t2: t2, 
      label: koMatchDetails[mNum].label,
      isGuaranteed: isGuar,
      t1Guaranteed: isTeamGuaranteed(t1, mNum, true),
      t2Guaranteed: isTeamGuaranteed(t2, mNum, false)
    };
  });
  
  renderBracketColumn("ko-r16", [89, 90, 93, 94, 91, 92, 95, 96], (mNum) => {
    const config = FLOW_CONFIGS[mNum];
    const isGuar = isMatchGuaranteed(mNum);
    const t1 = getWinner(config.m1);
    const t2 = getWinner(config.m2);
    return { 
      t1: t1, 
      t2: t2, 
      label: `Winner ${config.m1} vs ${config.m2}`,
      isGuaranteed: isGuar,
      t1Guaranteed: isTeamGuaranteed(t1, mNum, true),
      t2Guaranteed: isTeamGuaranteed(t2, mNum, false)
    };
  });
  
  renderBracketColumn("ko-qf", [97, 98, 99, 100], (mNum) => {
    const config = FLOW_CONFIGS[mNum];
    const isGuar = isMatchGuaranteed(mNum);
    const t1 = getWinner(config.m1);
    const t2 = getWinner(config.m2);
    return { 
      t1: t1, 
      t2: t2, 
      label: `Winner ${config.m1} vs ${config.m2}`,
      isGuaranteed: isGuar,
      t1Guaranteed: isTeamGuaranteed(t1, mNum, true),
      t2Guaranteed: isTeamGuaranteed(t2, mNum, false)
    };
  });
  
  renderBracketColumn("ko-sf", [101, 102], (mNum) => {
    const config = FLOW_CONFIGS[mNum];
    const isGuar = isMatchGuaranteed(mNum);
    const t1 = getWinner(config.m1);
    const t2 = getWinner(config.m2);
    return { 
      t1: t1, 
      t2: t2, 
      label: `Winner ${config.m1} vs ${config.m2}`,
      isGuaranteed: isGuar,
      t1Guaranteed: isTeamGuaranteed(t1, mNum, true),
      t2Guaranteed: isTeamGuaranteed(t2, mNum, false)
    };
  });
  
  renderBracketColumn("ko-finals", [103, 104], (mNum) => {
    const config = FLOW_CONFIGS[mNum];
    const isGuar = isMatchGuaranteed(mNum);
    if (mNum === 103) {
      const t1 = getLoser(101);
      const t2 = getLoser(102);
      return { 
        t1: t1, 
        t2: t2, 
        label: `Loser 101 vs 102`,
        isGuaranteed: isGuar,
        t1Guaranteed: isTeamGuaranteed(t1, mNum, true),
        t2Guaranteed: isTeamGuaranteed(t2, mNum, false)
      };
    } else {
      const t1 = getWinner(101);
      const t2 = getWinner(102);
      return { 
        t1: t1, 
        t2: t2, 
        label: `Winner 101 vs 102`,
        isGuaranteed: isGuar,
        t1Guaranteed: isTeamGuaranteed(t1, mNum, true),
        t2Guaranteed: isTeamGuaranteed(t2, mNum, false)
      };
    }
  }, true);
}

// Render nodes in a specific bracket column
function renderBracketColumn(elemId, matchNumbers, getMatchInfo, isFinals = false) {
  const container = document.getElementById(elemId);
  container.innerHTML = "";
  
  matchNumbers.forEach((mNum, idx) => {
    const info = getMatchInfo(mNum);
    const score = state.knockoutScores[mNum];
    const node = document.createElement("div");
    node.className = `ko-node ${isFinals && mNum === 104 ? "final-node" : ""}`;
    
    // Determine winner class
    let t1WinnerClass = "";
    let t2WinnerClass = "";
    if (score.score1 !== "" && score.score2 !== "") {
      const s1 = parseInt(score.score1);
      const s2 = parseInt(score.score2);
      if (s1 > s2) t1WinnerClass = "winner";
      else if (s2 > s1) t2WinnerClass = "winner";
      else if (score.psoWinner === info.t1) t1WinnerClass = "winner";
      else if (score.psoWinner === info.t2) t2WinnerClass = "winner";
    }
    
    // Determine which team is the current winner
    let currentWinner = "";
    if (score.score1 !== "" && score.score2 !== "") {
      const s1 = parseInt(score.score1);
      const s2 = parseInt(score.score2);
      if (s1 > s2) currentWinner = info.t1;
      else if (s2 > s1) currentWinner = info.t2;
      else currentWinner = score.psoWinner;
    }

    const flag1 = getTeamFlag(info.t1);
    const flag2 = getTeamFlag(info.t2);
    
    const rowStyle1 = t1WinnerClass ? `background-color: ${getTeamColor(info.t1)}12;` : '';
    const rowStyle2 = t2WinnerClass ? `background-color: ${getTeamColor(info.t2)}12;` : '';
    const nameStyle1 = t1WinnerClass ? `color: ${getTeamColor(info.t1)}; font-weight: bold;` : '';
    const nameStyle2 = t2WinnerClass ? `color: ${getTeamColor(info.t2)}; font-weight: bold;` : '';

    const btnStyle1 = currentWinner === info.t1 ? `background-color: ${getTeamColor(info.t1)}22; border-color: ${getTeamColor(info.t1)}; color: #fff; box-shadow: 0 0 8px ${getTeamColor(info.t1)}30; font-weight: bold;` : '';
    const btnStyle2 = currentWinner === info.t2 ? `background-color: ${getTeamColor(info.t2)}22; border-color: ${getTeamColor(info.t2)}; color: #fff; box-shadow: 0 0 8px ${getTeamColor(info.t2)}30; font-weight: bold;` : '';

    const selectWinnerHtml = `
      <div class="winner-selector-box">
        <div class="winner-options">
          <button class="winner-select-btn ${currentWinner === info.t1 ? "active-winner" : ""}" data-match="${mNum}" data-team="${info.t1}" style="${btnStyle1}">
            ${flag1 ? `<span style="margin-right: 0.2rem;">${flag1}</span>` : ''} ${info.t1}
          </button>
          <button class="winner-select-btn ${currentWinner === info.t2 ? "active-winner" : ""}" data-match="${mNum}" data-team="${info.t2}" style="${btnStyle2}">
            ${flag2 ? `<span style="margin-right: 0.2rem;">${flag2}</span>` : ''} ${info.t2}
          </button>
        </div>
      </div>
    `;
    
    const statusText = info.isGuaranteed ? "Guaranteed" : "Provisional";
    const statusClass = info.isGuaranteed ? "status-guaranteed" : "status-provisional";
    const pointerText = BRACKET_POINTERS[mNum] || "";
    
    const seed1 = getSeedLabel(mNum, true);
    const seed2 = getSeedLabel(mNum, false);
    
    node.innerHTML = `
      <div class="match-info">
        <span class="match-id">Match ${mNum}</span>
        <span class="match-status-badge ${statusClass}">${statusText}</span>
      </div>
      
      <div class="team-row ${t1WinnerClass}" style="${rowStyle1}">
        <span class="team-name-ko" style="${nameStyle1}">
          ${flag1 ? `<span class="flag-ko" style="margin-right: 0.4rem;">${flag1}</span>` : ''}
          ${seed1 ? `<span class="seed-badge" style="font-size: 0.65rem; background-color: rgba(255,255,255,0.08); border: 1px solid rgba(255,255,255,0.15); border-radius: 3px; padding: 1px 3px; margin-right: 0.3rem; color: var(--color-secondary); font-family: monospace; font-weight: bold;">${seed1}</span>` : ''}
          <span class="name-text-ko">${info.t1}</span>
          ${info.t1Guaranteed ? '<span class="lock-icon" title="Placement Guaranteed">🔒</span>' : ''}
        </span>
        <input type="number" class="score-input-ko score-1" min="0" data-match="${mNum}" value="${score.score1}">
      </div>
      
      <div class="team-row ${t2WinnerClass}" style="${rowStyle2}">
        <span class="team-name-ko" style="${nameStyle2}">
          ${flag2 ? `<span class="flag-ko" style="margin-right: 0.4rem;">${flag2}</span>` : ''}
          ${seed2 ? `<span class="seed-badge" style="font-size: 0.65rem; background-color: rgba(255,255,255,0.08); border: 1px solid rgba(255,255,255,0.15); border-radius: 3px; padding: 1px 3px; margin-right: 0.3rem; color: var(--color-secondary); font-family: monospace; font-weight: bold;">${seed2}</span>` : ''}
          <span class="name-text-ko">${info.t2}</span>
          ${info.t2Guaranteed ? '<span class="lock-icon" title="Placement Guaranteed">🔒</span>' : ''}
        </span>
        <input type="number" class="score-input-ko score-2" min="0" data-match="${mNum}" value="${score.score2}">
      </div>
      
      ${selectWinnerHtml}
      
      <div class="bracket-pointer-text">
        <span>➡️ ${pointerText}</span>
      </div>
    `;
    
    // Add input listeners
    node.querySelectorAll(".score-input-ko").forEach(input => {
      input.addEventListener("input", (e) => {
        const val1 = node.querySelector(".score-1").value;
        const val2 = node.querySelector(".score-2").value;
        
        score.score1 = val1 !== "" ? parseInt(val1) : "";
        score.score2 = val2 !== "" ? parseInt(val2) : "";
        
        // Reset shootout winner if scores changed or not equal
        if (score.score1 !== score.score2) {
          score.psoWinner = "";
        }
        
        calculateKnockouts();
        updateAnalyzer();
      });
    });
    
    // Add winner selection button listeners
    node.querySelectorAll(".winner-select-btn").forEach(btn => {
      btn.addEventListener("click", (e) => {
        const team = e.target.getAttribute("data-team");
        
        const s1Val = node.querySelector(".score-1").value;
        const s2Val = node.querySelector(".score-2").value;
        
        if (s1Val !== "" && s2Val !== "") {
          const s1 = parseInt(s1Val);
          const s2 = parseInt(s2Val);
          if (s1 === s2) {
            score.psoWinner = team;
          } else {
            // Swap scores if the user selected the team that currently has the lower score
            if (team === info.t1) {
              score.score1 = Math.max(s1, s2);
              score.score2 = Math.min(s1, s2);
              if (score.score1 === score.score2) score.score1++;
            } else {
              score.score1 = Math.min(s1, s2);
              score.score2 = Math.max(s1, s2);
              if (score.score1 === score.score2) score.score2++;
            }
            score.psoWinner = "";
          }
        } else {
          // If no scores are entered, assume 1-0 or 0-1
          if (team === info.t1) {
            score.score1 = 1;
            score.score2 = 0;
          } else {
            score.score1 = 0;
            score.score2 = 1;
          }
          score.psoWinner = "";
        }
        
        calculateKnockouts();
        updateAnalyzer();
      });
    });
    
    container.appendChild(node);
    
    // Add dividing line after the halfway match in the column (split bracket into halves)
    if (!isFinals && idx === (matchNumbers.length / 2) - 1) {
      const divider = document.createElement("div");
      divider.className = "bracket-middle-divider";
      container.appendChild(divider);
    }
  });
}

// ==========================================
// PATH ANALYZER LOGIC
// ==========================================
function updateAnalyzer() {
  const select = document.getElementById("analyzer-team-select");
  if (!select || !select.value) return;
  
  const team = select.value;
  const stats = state.teamsStats[team];
  if (!stats) return;
  
  const grp = stats.group;
  
  const analysis = analyzeQualifications(grp, team);
  
  // 1. Get/Initialize Sidebar Sub-Containers
  const statusBox = document.getElementById("analyzer-current-status");
  let headerDiv = document.getElementById("analyzer-team-header");
  let standingsDiv = document.getElementById("analyzer-group-standings");
  let matchesDiv = document.getElementById("analyzer-group-matches");
  
  if (!headerDiv || !standingsDiv || !matchesDiv) {
    statusBox.innerHTML = `
      <div id="analyzer-team-header"></div>
      <div id="analyzer-group-standings" style="margin-top: 1rem;"></div>
      <div id="analyzer-group-matches" style="margin-top: 1.2rem;"></div>
    `;
    headerDiv = document.getElementById("analyzer-team-header");
    standingsDiv = document.getElementById("analyzer-group-standings");
    matchesDiv = document.getElementById("analyzer-group-matches");
    lastSidebarGroup = null; // force re-render
  }
  
  const standings = state.groupStandings[grp];
  const currentPos = standings.findIndex(t => t.name === team) + 1;
  
  // 2. Render Team Header Status Grid
  headerDiv.innerHTML = `
    <h3 style="margin-bottom: 0.5rem; color: #fff; font-size: 1rem;">${getTeamFlag(team)} ${team} - Group ${grp}</h3>
    <div class="status-grid" style="display: grid; grid-template-columns: repeat(4, 1fr); gap: 0.5rem; background-color: var(--bg-secondary); padding: 0.5rem; border-radius: var(--radius-sm); border: 1px solid var(--border-color); text-align: center;">
      <div class="status-item">
        <div class="status-label" style="font-size: 0.65rem; color: var(--color-secondary); text-transform: uppercase;">Pos</div>
        <div class="status-value" style="font-size: 0.85rem; font-weight: bold; color: #fff;">${currentPos} / 4</div>
      </div>
      <div class="status-item">
        <div class="status-label" style="font-size: 0.65rem; color: var(--color-secondary); text-transform: uppercase;">Pts</div>
        <div class="status-value" style="font-size: 0.85rem; font-weight: bold; color: #fff;">${stats.pts}</div>
      </div>
      <div class="status-item">
        <div class="status-label" style="font-size: 0.65rem; color: var(--color-secondary); text-transform: uppercase;">GD</div>
        <div class="status-value" style="font-size: 0.85rem; font-weight: bold; color: #fff;">${stats.gd >= 0 ? "+" + stats.gd : stats.gd}</div>
      </div>
      <div class="status-item">
        <div class="status-label" style="font-size: 0.65rem; color: var(--color-secondary); text-transform: uppercase;">GF</div>
        <div class="status-value" style="font-size: 0.85rem; font-weight: bold; color: #fff;">${stats.gf}</div>
      </div>
    </div>
  `;
  
  // 3. Render Group Standings Table
  let rowsHTML = "";
  standings.forEach((t, idx) => {
    const isSelectedTeam = t.name === team;
    const isTop2 = idx < 2;
    const is3rd = idx === 2;
    let trClass = "";
    if (isSelectedTeam) trClass = "selected-team-row";
    else if (isTop2) trClass = "qualify-top2";
    else if (is3rd) trClass = "qualify-3rd";
    
    rowsHTML += `
      <tr class="${trClass}" style="${isSelectedTeam ? 'background-color: var(--bg-tertiary); font-weight: bold;' : ''}">
        <td style="padding: 4px; text-align: center;">${idx + 1}</td>
        <td class="text-left team-name" style="padding: 4px; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; max-width: 120px; text-align: left;">
          ${getTeamFlag(t.name)} <span style="${isSelectedTeam ? 'color: var(--teal-accent);' : ''}">${t.name}</span>
        </td>
        <td style="padding: 4px; text-align: center;">${t.played}</td>
        <td style="padding: 4px; text-align: center;">${t.gd >= 0 ? "+" + t.gd : t.gd}</td>
        <td style="padding: 4px; text-align: center; font-weight: bold; color: ${isSelectedTeam ? 'var(--teal-accent)' : '#fff'};">${t.pts}</td>
      </tr>
    `;
  });
  
  standingsDiv.innerHTML = `
    <h4 style="margin-top: 0.8rem; margin-bottom: 0.4rem; font-size: 0.78rem; color: var(--color-secondary); text-transform: uppercase; letter-spacing: 0.5px;">Group ${grp} Standings</h4>
    <div class="table-container" style="border: 1px solid var(--border-color); border-radius: var(--radius-sm); overflow: hidden;">
      <table class="standings-table" style="font-size: 0.75rem; width: 100%; border-collapse: collapse;">
        <thead>
          <tr style="background-color: var(--bg-tertiary); border-bottom: 1px solid var(--border-color); color: var(--color-secondary);">
            <th style="padding: 4px; width: 25px; text-align: center;">Pos</th>
            <th class="text-left" style="padding: 4px; text-align: left;">Team</th>
            <th style="padding: 4px; text-align: center; width: 25px;">Pl</th>
            <th style="padding: 4px; text-align: center; width: 30px;">GD</th>
            <th style="padding: 4px; text-align: center; width: 30px;">Pts</th>
          </tr>
        </thead>
        <tbody>
          ${rowsHTML}
        </tbody>
      </table>
    </div>
  `;
  
  // 4. Render Group Matches
  if (grp !== lastSidebarGroup) {
    lastSidebarGroup = grp;
    const groupMatches = state.matches.filter(m => m.stage === "group-stage" && m.group === grp);
    let matchesHtml = `
      <h4 style="margin-top: 0.8rem; margin-bottom: 0.4rem; font-size: 0.78rem; color: var(--color-secondary); text-transform: uppercase; letter-spacing: 0.5px;">Group ${grp} Matches</h4>
      <div style="display: flex; flex-direction: column; gap: 0.4rem; max-height: 230px; overflow-y: auto; padding-right: 2px;">
    `;
    
    groupMatches.forEach(m => {
      matchesHtml += `
        <div class="sidebar-match-card" data-match="${m.matchNumber}" style="background-color: var(--bg-secondary); border: 1px solid var(--border-color); border-radius: var(--radius-sm); padding: 0.35rem 0.5rem; display: grid; grid-template-columns: 1fr 28px 10px 28px 1fr; align-items: center; gap: 0.25rem; font-size: 0.72rem;">
          <div style="text-align: right; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; text-align: right;" title="${m.homeTeam}">
            ${m.homeTeam} ${getTeamFlag(m.homeTeam)}
          </div>
          <input type="number" min="0" class="score-input score-home" data-match="${m.matchNumber}" value="${m.homeScore !== undefined ? m.homeScore : ""}" style="width: 100%; text-align: center; font-weight: bold; background-color: var(--bg-primary); border: 1px solid var(--border-color); color: #fff; border-radius: 3px; padding: 1px 0; font-size: 0.75rem;">
          <div style="text-align: center; color: var(--color-secondary);">:</div>
          <input type="number" min="0" class="score-input score-away" data-match="${m.matchNumber}" value="${m.awayScore !== undefined ? m.awayScore : ""}" style="width: 100%; text-align: center; font-weight: bold; background-color: var(--bg-primary); border: 1px solid var(--border-color); color: #fff; border-radius: 3px; padding: 1px 0; font-size: 0.75rem;">
          <div style="text-align: left; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; text-align: left;" title="${m.awayTeam}">
            ${getTeamFlag(m.awayTeam)} ${m.awayTeam}
          </div>
        </div>
      `;
    });
    
    matchesHtml += `</div>`;
    matchesDiv.innerHTML = matchesHtml;
    
    matchesDiv.querySelectorAll(".score-input").forEach(input => {
      input.addEventListener("input", (e) => {
        const mNum = parseInt(e.target.getAttribute("data-match"));
        const match = state.matches.find(gm => gm.matchNumber === mNum);
        const card = e.target.closest(".sidebar-match-card");
        
        const homeVal = card.querySelector(".score-home").value;
        const awayVal = card.querySelector(".score-away").value;
        
        if (homeVal !== "" && awayVal !== "") {
          match.homeScore = parseInt(homeVal);
          match.awayScore = parseInt(awayVal);
        } else {
          delete match.homeScore;
          delete match.awayScore;
        }
        
        calculateAll();
        renderGroupMatches();
        updateAnalyzer();
      });
    });
  } else {
    const groupMatches = state.matches.filter(m => m.stage === "group-stage" && m.group === grp);
    groupMatches.forEach(m => {
      const card = matchesDiv.querySelector(`.sidebar-match-card[data-match="${m.matchNumber}"]`);
      if (card) {
        const homeInput = card.querySelector(".score-home");
        const awayInput = card.querySelector(".score-away");
        
        if (document.activeElement !== homeInput) {
          homeInput.value = m.homeScore !== undefined ? m.homeScore : "";
        }
        if (document.activeElement !== awayInput) {
          awayInput.value = m.awayScore !== undefined ? m.awayScore : "";
        }
      }
    });
  }
  
  // 2. Trace path helper
  // Shows subsequent steps in the bracket tree given an R32 Match Number and the side (t1 or t2)
  function tracePathHtml(startMatchNum, isTeam1, teamName) {
    const steps = [];
    let currentMatchNum = startMatchNum;
    let currentSide = isTeam1;
    
    // Step 1: Round of 32
    steps.push({
      stage: "R32",
      mNum: currentMatchNum,
      isT1: currentSide,
      desc: `Plays in **Match ${currentMatchNum}** as **${currentSide ? "Team 1" : "Team 2"}**.`
    });
    
    // Map of current match number -> next match and which slot (team 1 or team 2)
    const nextMatchMap = {
      73: { next: 90, side: "t1" },
      74: { next: 89, side: "t1" },
      75: { next: 90, side: "t2" },
      76: { next: 91, side: "t1" },
      77: { next: 89, side: "t2" },
      78: { next: 91, side: "t2" },
      79: { next: 92, side: "t1" },
      80: { next: 92, side: "t2" },
      81: { next: 94, side: "t1" },
      82: { next: 94, side: "t2" },
      83: { next: 93, side: "t1" },
      84: { next: 93, side: "t2" },
      85: { next: 96, side: "t1" },
      86: { next: 95, side: "t1" },
      87: { next: 96, side: "t2" },
      88: { next: 95, side: "t2" },
      
      89: { next: 97, side: "t1" },
      90: { next: 97, side: "t2" },
      91: { next: 99, side: "t1" },
      92: { next: 99, side: "t2" },
      93: { next: 98, side: "t1" },
      94: { next: 98, side: "t2" },
      95: { next: 100, side: "t1" },
      96: { next: 100, side: "t2" },
      
      97: { next: 101, side: "t1" },
      98: { next: 101, side: "t2" },
      99: { next: 102, side: "t1" },
      100: { next: 102, side: "t2" },
      
      101: { next: 104, side: "t1" }, // Winner SF1 goes to Gold final as t1
      102: { next: 104, side: "t2" }  // Winner SF2 goes to Gold final as t2
    };
    
    while (nextMatchMap[currentMatchNum]) {
      const transition = nextMatchMap[currentMatchNum];
      const nextM = transition.next;
      const nextSide = transition.side === "t1";
      
      let stageName = "R16";
      if (nextM >= 97 && nextM <= 100) stageName = "QF";
      else if (nextM === 101 || nextM === 102) stageName = "SF";
      else if (nextM === 104) stageName = "Final";
      
      steps.push({
        stage: stageName,
        mNum: nextM,
        isT1: nextSide,
        desc: `If they win, they advance to **Match ${nextM}** (${stageName}) as **${nextSide ? "Team 1" : "Team 2"}**.`
      });
      
      currentMatchNum = nextM;
      currentSide = nextSide;
    }
    
    let html = '<div class="path-flow">';
    steps.forEach(step => {
      const oppSide = !step.isT1;
      const currentOpp = getCurrentTeamForMatchSide(step.mNum, oppSide);
      const possibleOpps = getPotentialTeamsForMatchSide(step.mNum, oppSide).filter(opp => opp !== teamName);
      
      html += `
        <div class="flow-step">
          <div class="flow-icon">${step.stage}</div>
          <div class="flow-stage">M${step.mNum}</div>
          <div class="flow-desc">
            <div>${step.desc}</div>
            <div class="opponent-analysis" style="margin-top: 0.75rem; padding-top: 0.75rem; border-top: 1px dashed var(--border-color);">
              <div style="margin-bottom: 0.4rem; font-size: 0.75rem; color: var(--color-secondary); text-transform: uppercase; letter-spacing: 0.5px;">Current Opponent (${getSlotSourceDescription(step.mNum, oppSide)})</div>
              <div style="margin-bottom: 0.75rem; display: flex; align-items: center; gap: 0.5rem; flex-wrap: wrap;">
                ${currentOpp ? getTeamBadgeHtml(currentOpp) : '<span style="font-size: 0.8rem; color: var(--color-secondary);">TBD</span>'}
              </div>
              
              <div style="margin-bottom: 0.4rem; font-size: 0.75rem; color: var(--color-secondary); text-transform: uppercase; letter-spacing: 0.5px;">Possible Opponents (${possibleOpps.length})</div>
              <div style="display: flex; flex-wrap: wrap; gap: 0.25rem;">
                ${possibleOpps.length > 0 
                  ? possibleOpps.map(opp => getTeamBadgeHtml(opp)).join("") 
                  : '<span style="font-size: 0.8rem; color: var(--color-secondary);">None</span>'}
              </div>
            </div>
          </div>
        </div>
      `;
    });
    html += '</div>';
    return html;
  }
  
  // 3. Scenario 1: Group Winner (1st)
  // Map Winner grp letter to R32 Match Number
  const winR32Map = {
    "A": { m: 79, isT1: true, opp: "CEFHI 3rd" },
    "B": { m: 85, isT1: true, opp: "EFGIJ 3rd" },
    "C": { m: 76, isT1: true, opp: "F Runner-up" },
    "D": { m: 81, isT1: true, opp: "BEFIJ 3rd" },
    "E": { m: 74, isT1: true, opp: "ABCDF 3rd" },
    "F": { m: 75, isT1: true, opp: "C Runner-up" },
    "G": { m: 82, isT1: true, opp: "AEHIJ 3rd" },
    "H": { m: 84, isT1: true, opp: "J Runner-up" },
    "I": { m: 77, isT1: true, opp: "CDFGH 3rd" },
    "J": { m: 86, isT1: true, opp: "H Runner-up" },
    "K": { m: 87, isT1: true, opp: "DEIJL 3rd" },
    "L": { m: 80, isT1: true, opp: "EHIJK 3rd" }
  };
  
  const winConf = winR32Map[grp];
  document.getElementById("path-winner-content").innerHTML = `
    <div style="margin-bottom: 1rem; background-color: var(--bg-secondary); padding: 0.75rem 1rem; border-radius: var(--radius-md); border: 1px solid var(--border-color);">
      <p style="margin-bottom: 0.5rem; font-weight: bold;">Entering bracket slot **1${grp}** (Winner Group ${grp})</p>
      ${getRankConditionsHtml(analysis, 1)}
    </div>
    <div class="path-timeline-wrapper">
      ${tracePathHtml(winConf.m, winConf.isT1, team)}
    </div>
  `;
  
  // 4. Scenario 2: Group Runner-Up (2nd)
  // Map Runner-up grp letter to R32 Match Number
  const runnerR32Map = {
    "A": { m: 73, isT1: true },
    "B": { m: 73, isT1: false },
    "C": { m: 75, isT1: false },
    "D": { m: 88, isT1: true },
    "E": { m: 78, isT1: true },
    "F": { m: 76, isT1: false },
    "G": { m: 88, isT1: false },
    "H": { m: 86, isT1: false },
    "I": { m: 78, isT1: false },
    "J": { m: 84, isT1: false },
    "K": { m: 83, isT1: true },
    "L": { m: 83, isT1: false }
  };
  
  const runConf = runnerR32Map[grp];
  document.getElementById("path-runner-content").innerHTML = `
    <div style="margin-bottom: 1rem; background-color: var(--bg-secondary); padding: 0.75rem 1rem; border-radius: var(--radius-md); border: 1px solid var(--border-color);">
      <p style="margin-bottom: 0.5rem; font-weight: bold;">Entering bracket slot **2${grp}** (Runner-up Group ${grp})</p>
      ${getRankConditionsHtml(analysis, 2)}
    </div>
    <div class="path-timeline-wrapper">
      ${tracePathHtml(runConf.m, runConf.isT1, team)}
    </div>
  `;
  
  // 5. Scenario 3: Best 3rd Place Finish
  // 3rd place finishes depend on combinations!
  // Find which of the 495 combinations include the group grp in the qualified 3rd place teams
  const possibleMatchups = {};
  
  for (let comboKey in state.annexC) {
    // If the group letter is inside the combination key (e.g. comboKey "ACDFGHKL" contains "A")
    if (comboKey.includes(grp)) {
      const mapping = state.annexC[comboKey].assignments;
      // Find which slot grp's 3rd place team (e.g. "3A") is mapped to
      // mapping contains entries like: "1A": "3E", "1B": "3J"...
      // We look for where value is `3${grp}`
      const targetVal = `3${grp}`;
      for (let slot in mapping) {
        if (mapping[slot] === targetVal) {
          if (!possibleMatchups[slot]) {
            possibleMatchups[slot] = 0;
          }
          possibleMatchups[slot]++;
        }
      }
    }
  }
  
  // Build lookup details for third place slots
  const thirdPlaceSlotDetails = {
    "1A": { m: 79, name: "Winner Group A (1A)", oppGrp: "A" },
    "1B": { m: 85, name: "Winner Group B (1B)", oppGrp: "B" },
    "1D": { m: 81, name: "Winner Group D (1D)", oppGrp: "D" },
    "1E": { m: 74, name: "Winner Group E (1E)", oppGrp: "E" },
    "1G": { m: 82, name: "Winner Group G (1G)", oppGrp: "G" },
    "1I": { m: 77, name: "Winner Group I (1I)", oppGrp: "I" },
    "1K": { m: 87, name: "Winner Group K (1K)", oppGrp: "K" },
    "1L": { m: 80, name: "Winner Group L (1L)", oppGrp: "L" }
  };
  
  const otherGrpConds = getOtherGroupsConditions(team);
  let grpCondsHtml = "";
  if (otherGrpConds && otherGrpConds.conditions && otherGrpConds.conditions.length > 0) {
    const needed = 4 - otherGrpConds.countWorse;
    let qualBannerColor = "";
    let qualBannerBorder = "";
    let qualText = "";
    
    if (otherGrpConds.countBetter >= 8) {
      qualBannerColor = "rgba(230, 57, 70, 0.12)";
      qualBannerBorder = "var(--red-accent)";
      qualText = `<span style="color: var(--red-accent); font-weight: bold; font-size: 0.9rem;">❌ ELIMINATED FROM 3RD PLACE QUALIFICATION</span><br>There are currently **${otherGrpConds.countBetter}** groups guaranteed to finish with a better 3rd-placed record than ${team}. Since only the top 8 third-placed teams qualify, **${team} cannot qualify** from this position.`;
    } else if (otherGrpConds.countWorse >= 4) {
      qualBannerColor = "rgba(46, 196, 182, 0.12)";
      qualBannerBorder = "var(--green-accent)";
      qualText = `<span style="color: var(--green-accent); font-weight: bold; font-size: 0.9rem;">🔒 MATHEMATICALLY GUARANTEED TO QUALIFY</span><br>There are currently **${otherGrpConds.countWorse}** groups guaranteed to finish with a worse 3rd-placed record than ${team}. Since at least 4 groups are worse, **${team} is guaranteed to qualify** in the top 8 third-placed teams!`;
    } else {
      qualBannerColor = "rgba(255, 183, 3, 0.12)";
      qualBannerBorder = "var(--gold-accent)";
      qualText = `<span style="color: var(--gold-accent); font-weight: bold; font-size: 0.9rem;">⚖️ IN CONTENTION FOR QUALIFICATION</span><br>Currently, **${otherGrpConds.countWorse}** groups are guaranteed worse than ${team}, and **${otherGrpConds.countBetter}** groups are guaranteed better. To qualify, **${team} needs at least ${needed} of the remaining ${otherGrpConds.countUndecided} undecided groups** to finish with a worse record than them.`;
    }

    grpCondsHtml = `
      <div style="margin-bottom: 1.5rem; background-color: var(--bg-secondary); padding: 1rem; border-radius: var(--radius-md); border: 1px solid var(--border-color);">
        <h4 style="margin-bottom: 0.6rem; color: var(--teal-accent); font-size: 0.85rem; text-transform: uppercase; letter-spacing: 0.5px;">What ${team} needs from other groups to qualify:</h4>
        
        <!-- Live Qualification Status Banner -->
        <div style="background-color: ${qualBannerColor}; border: 1px solid ${qualBannerBorder}; padding: 0.75rem 1rem; border-radius: var(--radius-md); margin-bottom: 1rem; font-size: 0.8rem; line-height: 1.5; color: #fff;">
          ${qualText}
        </div>
        
        <p style="font-size: 0.8rem; color: var(--color-secondary); margin-bottom: 0.75rem;">
          To qualify in the top 8 of third-placed teams, at least <strong>4 groups</strong> must finish with a 3rd-placed record worse than ${team}'s current stats (${stats.pts} pts, ${stats.gd >= 0 ? '+' + stats.gd : stats.gd} GD, ${stats.gf} GF).
        </p>
        <div style="display: flex; flex-direction: column; gap: 0.6rem; font-size: 0.8rem; max-height: 220px; overflow-y: auto; padding-right: 4px;">
    `;
    otherGrpConds.conditions.forEach(c => {
      grpCondsHtml += `
        <div style="border-left: 2px solid rgba(255, 255, 255, 0.1); padding-left: 0.6rem; line-height: 1.4;">
          <strong>Group ${c.grp}:</strong> ${c.statusText}
        </div>
      `;
    });
    grpCondsHtml += `</div></div>`;
  }
  
  let thirdHtml = `
    <div style="margin-bottom: 1rem; background-color: var(--bg-secondary); padding: 0.75rem 1rem; border-radius: var(--radius-md); border: 1px solid var(--border-color);">
      <p style="margin-bottom: 0.5rem; font-weight: bold;">Entering bracket slot as Best 3rd Place Team</p>
      ${getRankConditionsHtml(analysis, 3)}
    </div>
  `;
  
  if (Object.keys(possibleMatchups).length > 0) {
    thirdHtml += `
      <div class="path-timeline-wrapper">
        ${grpCondsHtml}
        <p style="margin-bottom: 1rem">If **${team}** qualifies as one of the 8 best third-placed teams, their opponent is determined by which other groups qualify. Here are the potential matchups:</p>
        <div class="combo-list">
    `;
    
    // Sort slots by probability/occurrences
    const sortedSlots = Object.keys(possibleMatchups).sort((a, b) => possibleMatchups[b] - possibleMatchups[a]);
    
    sortedSlots.forEach(slot => {
      const count = possibleMatchups[slot];
      const prob = ((count / 330) * 100).toFixed(1); // 330 is the number of combinations containing any single group letter (11 choose 7 = 330)
      const detail = thirdPlaceSlotDetails[slot];
      
      thirdHtml += `
        <div class="combo-item">
          <div class="combo-name">
            Faces <strong>${detail.name}</strong>
          </div>
          <div class="combo-result">
            Plays in **Match ${detail.m}** (Occurs in ${count}/330 configurations, ~${prob}%)
            <br>
            <a href="#" class="view-path-link" data-match="${detail.m}" data-side="false" style="color: var(--teal-accent); text-decoration: none; font-size: 0.75rem;">View Bracket Path ➔</a>
          </div>
        </div>
      `;
    });
    
    thirdHtml += `</div><div id="third-path-trace-container" style="margin-top: 1.5rem; display: none;"></div></div>`;
  } else {
    thirdHtml += `
      <div class="path-timeline-wrapper">
        ${grpCondsHtml}
        <div class="no-path-msg">No third-placed path available.</div>
      </div>
    `;
  }
  
  document.getElementById("path-third-content").innerHTML = thirdHtml;
  
  // Attach listeners to "View Bracket Path" links for the 3rd place potential opponents
  document.querySelectorAll(".view-path-link").forEach(link => {
    link.addEventListener("click", (e) => {
      e.preventDefault();
      const mNum = parseInt(e.target.getAttribute("data-match"));
      const container = document.getElementById("third-path-trace-container");
      container.innerHTML = `
        <h4 style="margin-bottom: 0.75rem; border-top: 1px dashed var(--border-color); padding-top: 1rem; color: var(--green-accent)">Path if playing in Match ${mNum}:</h4>
        ${tracePathHtml(mNum, false, team)}
      `;
      container.style.display = "block";
      container.scrollIntoView({ behavior: "smooth", block: "nearest" });
    });
  });

  // Check mathematical guarantees and render badge if locked
  const guaranteed = calculateGroupGuarantees(grp);
  const guarPos = guaranteed[team];
  if (guarPos) {
    let matchText = "";
    if (guarPos === 1) {
      matchText = `Match ${winR32Map[grp].m} (as Winner Group ${grp})`;
    } else if (guarPos === 2) {
      matchText = `Match ${runnerR32Map[grp].m} (as Runner-up Group ${grp})`;
    } else if (guarPos === 3) {
      matchText = `Round of 32 (as 3rd Place - Opponent TBD)`;
    } else if (guarPos === 4) {
      matchText = `Eliminated`;
    }
    
    const banner = document.createElement("div");
    banner.className = "guarantee-banner";
    banner.style.marginTop = "0.5rem";
    banner.style.padding = "0.4rem";
    banner.style.backgroundColor = "rgba(46, 196, 182, 0.15)";
    banner.style.border = "1px solid var(--green-accent)";
    banner.style.borderRadius = "var(--radius-md)";
    banner.style.fontSize = "0.78rem";
    banner.style.textAlign = "center";
    banner.style.color = "var(--green-accent)";
    banner.style.fontWeight = "600";
    banner.innerHTML = `🔒 Mathematical Guarantee:<br>Finished ${guarPos}${guarPos === 1 ? "st" : guarPos === 2 ? "nd" : guarPos === 3 ? "rd" : "th"}. Plays in ${matchText}.`;
    headerDiv.appendChild(banner);
  }
}

// ==========================================
// RESET SIMULATOR SCORES
// ==========================================
function resetSimulator() {
  // Re-initialize state and matches to original preloaded data
  initData();
  
  lastSidebarGroup = null; // Reset sidebar rendering cache
  
  // Recalculate and re-render everything (brackets, standings, paths)
  calculateAll();
  updateAnalyzer();
}

// ==========================================
// SYNC LIVE SCORES FROM GITHUB
// ==========================================
function performLiveSync(showFeedback = false) {
  const btn = document.getElementById("sync-scores-btn");
  const originalText = btn ? btn.innerHTML : "";
  if (showFeedback && btn) {
    btn.disabled = true;
    btn.innerHTML = `<span class="btn-icon">🔄</span> Syncing...`;
  }
  
  const scoreUrl = "https://raw.githubusercontent.com/openfootball/worldcup.json/master/2026/worldcup.json";
  
  return fetch(scoreUrl)
    .then(res => {
      if (!res.ok) throw new Error("Network response was not ok");
      return res.json();
    })
    .then(ofData => {
      const ofMatches = ofData.matches || [];
      
      // Build group stage lookup mapping (team1, team2) -> Match object in state
      const groupLookup = {};
      const groupMatches = state.matches.filter(m => m.stage === "group-stage");
      groupMatches.forEach(m => {
        groupLookup[`${m.homeTeam}|${m.awayTeam}`] = m;
        groupLookup[`${m.awayTeam}|${m.homeTeam}`] = m;
      });
      
      let updatedGroup = 0;
      let updatedKo = 0;
      
      // 1. Process Group Stage Matches
      ofMatches.slice(0, 72).forEach(om => {
        const t1 = normalize_team(om.team1);
        const t2 = normalize_team(om.team2);
        
        if (om.score && om.score.ft) {
          const key = `${t1}|${t2}`;
          if (groupLookup[key]) {
            const m = groupLookup[key];
            const ft = om.score.ft;
            // Align home/away scores
            if (m.homeTeam === t1) {
              m.homeScore = ft[0];
              m.awayScore = ft[1];
            } else {
              m.homeScore = ft[1];
              m.awayScore = ft[0];
            }
            updatedGroup++;
          }
        }
      });
      
      // Helper mapping for openfootball index to knockout matches in sheet
      function indexToMatchNum(ofIdx) {
        if (ofIdx >= 72 && ofIdx <= 87) return 73 + (ofIdx - 72); // R32
        if (ofIdx >= 88 && ofIdx <= 95) return 89 + (ofIdx - 88); // R16
        if (ofIdx >= 96 && ofIdx <= 99) return 97 + (ofIdx - 96); // QF
        if (ofIdx >= 100 && ofIdx <= 101) return 101 + (ofIdx - 100); // SF
        if (ofIdx === 102) return 103; // Bronze
        if (ofIdx === 103) return 104; // Final
        return null;
      }
      
      // 2. Process Knockout Matches
      ofMatches.slice(72).forEach((om, relativeIdx) => {
        const ofIdx = 72 + relativeIdx;
        const mNum = indexToMatchNum(ofIdx);
        if (mNum && state.knockoutScores[mNum]) {
          const score = state.knockoutScores[mNum];
          if (om.score && om.score.ft) {
            score.score1 = om.score.ft[0];
            score.score2 = om.score.ft[1];
            
            // Handle penalty shootouts
            if (score.score1 === score.score2 && om.score.pso) {
              const pso = om.score.pso;
              const t1 = normalize_team(om.team1);
              const t2 = normalize_team(om.team2);
              score.psoWinner = pso[0] > pso[1] ? t1 : t2;
            } else {
              score.psoWinner = "";
            }
            updatedKo++;
          }
        }
      });
      
      // Recalculate and re-render everything
      calculateAll();
      renderGroupMatches(); // Update match input boxes values
      updateAnalyzer();
      
      if (showFeedback && btn) {
        btn.innerHTML = `<span class="btn-icon">✅</span> Sync Complete!`;
        setTimeout(() => {
          btn.innerHTML = originalText;
          btn.disabled = false;
        }, 2000);
        
        alert(`Sync successful!\n- Updated ${updatedGroup} group stage matches.\n- Updated ${updatedKo} knockout matches.`);
      }
    })
    .catch(err => {
      console.error("Sync error:", err);
      if (showFeedback && btn) {
        btn.innerHTML = `<span class="btn-icon">❌</span> Sync Failed`;
        setTimeout(() => {
          btn.innerHTML = originalText;
          btn.disabled = false;
        }, 2000);
        alert("Failed to sync live scores. Please check your network connection.");
      }
    });
}

function syncLiveScores() {
  performLiveSync(true);
}

// Normalization dictionary for team names
const OF_TO_LOCAL_TEAMS = {
  'Bosnia & Herzegovina': 'Bosnia and Herzegovina',
  'Cape Verde': 'Cabo Verde',
  'Curaçao': 'Curacao',
  'Curaao': 'Curacao',
  'Czech Republic': 'Czechia',
  'DR Congo': 'Congo DR',
  'Iran': 'IR Iran',
  'Ivory Coast': "Cote d'Ivoire",
  'South Korea': 'Korea Republic',
  'Turkey': 'Turkiye',
  'USA': 'United States'
};

function normalize_team(teamName) {
  return OF_TO_LOCAL_TEAMS[teamName] || teamName;
}

// Helper to calculate the set of mathematically possible final ranks for each team in a group stage
// based on simulated outcomes (W/D/L with standard simulated score of 1-0 for wins and 0-0 for draws)
function calculateGroupGuarantees(grp) {
  if (groupGuaranteesCache[grp]) {
    return groupGuaranteesCache[grp];
  }
  
  const groupMatches = state.matches.filter(m => m.stage === "group-stage" && m.group === grp);
  const playedMatches = [];
  const remainingMatches = [];
  
  groupMatches.forEach(m => {
    if (m.homeScore !== undefined && m.awayScore !== undefined) {
      playedMatches.push(m);
    } else {
      remainingMatches.push(m);
    }
  });
  
  const teams = state.groups[grp];
  if (!teams) return {};
  
  const possiblePositions = {};
  teams.forEach(t => {
    possiblePositions[t] = new Set();
  });
  
  let minRecord = null;
  let maxRecord = null;
  
  function compareRecords(r1, r2) {
    if (r1.pts !== r2.pts) return r1.pts - r2.pts;
    if (r1.gd !== r2.gd) return r1.gd - r2.gd;
    return r1.gf - r2.gf;
  }
  
  const N = remainingMatches.length;
  const numScenarios = Math.pow(3, N);
  
  for (let i = 0; i < numScenarios; i++) {
    let temp = i;
    const outcomes = [];
    for (let j = 0; j < N; j++) {
      outcomes.push(temp % 3);
      temp = Math.floor(temp / 3);
    }
    
    // Setup stats for simulation
    const simStats = {};
    teams.forEach(t => {
      simStats[t] = {
        name: t,
        played: 0,
        wins: 0,
        draws: 0,
        losses: 0,
        gf: 0,
        ga: 0,
        gd: 0,
        pts: 0
      };
    });
    
    // 1. Process played matches
    playedMatches.forEach(m => {
      const h = m.homeTeam;
      const a = m.awayTeam;
      simStats[h].played++;
      simStats[a].played++;
      simStats[h].gf += m.homeScore;
      simStats[h].ga += m.awayScore;
      simStats[a].gf += m.awayScore;
      simStats[a].ga += m.homeScore;
      if (m.homeScore > m.awayScore) {
        simStats[h].wins++;
        simStats[a].losses++;
        simStats[h].pts += 3;
      } else if (m.awayScore > m.homeScore) {
        simStats[a].wins++;
        simStats[h].losses++;
        simStats[a].pts += 3;
      } else {
        simStats[h].draws++;
        simStats[a].draws++;
        simStats[h].pts += 1;
        simStats[a].pts += 1;
      }
    });
    
    // 2. Process remaining matches based on outcome code:
    // 0: Home Win (1-0)
    // 1: Draw (0-0)
    // 2: Away Win (0-1)
    remainingMatches.forEach((m, idx) => {
      const h = m.homeTeam;
      const a = m.awayTeam;
      simStats[h].played++;
      simStats[a].played++;
      const res = outcomes[idx];
      if (res === 0) { // Home win
        simStats[h].wins++;
        simStats[a].losses++;
        simStats[h].pts += 3;
        simStats[h].gf += 1;
        simStats[a].ga += 1;
      } else if (res === 2) { // Away win
        simStats[a].wins++;
        simStats[h].losses++;
        simStats[a].pts += 3;
        simStats[a].gf += 1;
        simStats[h].ga += 1;
      } else { // Draw
        simStats[h].draws++;
        simStats[a].draws++;
        simStats[h].pts += 1;
        simStats[a].pts += 1;
      }
    });
    
    // Recalculate goal difference for all teams
    teams.forEach(t => {
      simStats[t].gd = simStats[t].gf - simStats[t].ga;
    });
    
    // Rank teams in this scenario using the same criteria as calculateStandings()
    const sorted = teams.map(t => simStats[t]).sort((a, b) => {
      if (b.pts !== a.pts) return b.pts - a.pts;
      if (b.gd !== a.gd) return b.gd - a.gd;
      if (b.gf !== a.gf) return b.gf - a.gf;
      return a.name.localeCompare(b.name);
    });
    
    // Record the rank (1-indexed) of each team in this scenario
    sorted.forEach((t, idx) => {
      possiblePositions[t.name].add(idx + 1);
    });
    
    // Record the 3rd place record in this scenario
    if (sorted[2]) {
      const rec = {
        pts: sorted[2].pts,
        gd: sorted[2].gd,
        gf: sorted[2].gf
      };
      if (minRecord === null || compareRecords(rec, minRecord) < 0) {
        minRecord = rec;
      }
      if (maxRecord === null || compareRecords(rec, maxRecord) > 0) {
        maxRecord = rec;
      }
    }
  }
  
  // For each team, if the size of possiblePositions set is exactly 1,
  // then that team is guaranteed to finish in that position!
  const guarantees = {};
  teams.forEach(t => {
    if (possiblePositions[t].size === 1) {
      guarantees[t] = possiblePositions[t].values().next().value;
    } else {
      guarantees[t] = null;
    }
  });
  
  if (!state.groupThirdPlaceRanges) {
    state.groupThirdPlaceRanges = {};
  }
  state.groupThirdPlaceRanges[grp] = { min: minRecord, max: maxRecord };
  
  groupPossiblePositions[grp] = possiblePositions;
  groupGuaranteesCache[grp] = guarantees;
  return guarantees;
}

function isRecordBetter(recA, recB) {
  if (!recA || !recB) return false;
  if (recA.pts !== recB.pts) return recA.pts > recB.pts;
  if (recA.gd !== recB.gd) return recA.gd > recB.gd;
  return recA.gf > recB.gf;
}

function updateThirdPlaceAnalysis() {
  const analysisTableBody = document.getElementById("third-place-analysis-body");
  if (!analysisTableBody) return;
  
  // 1. Calculate 3rd place slot statuses (Guaranteed, Eliminated, In Contention)
  const thirdPlaceStatuses = {};
  for (let grp in state.groups) {
    const gRange = state.groupThirdPlaceRanges ? state.groupThirdPlaceRanges[grp] : null;
    if (!gRange || gRange.min === null || gRange.max === null) {
      thirdPlaceStatuses[grp] = "In Contention";
      continue;
    }
    
    let countWorse = 0;
    let countBetter = 0;
    
    for (let otherGrp in state.groups) {
      if (otherGrp === grp) continue;
      const oRange = state.groupThirdPlaceRanges ? state.groupThirdPlaceRanges[otherGrp] : null;
      if (!oRange || oRange.min === null || oRange.max === null) continue;
      
      if (isRecordBetter(gRange.min, oRange.max)) {
        countWorse++;
      }
      if (isRecordBetter(oRange.min, gRange.max)) {
        countBetter++;
      }
    }
    
    if (countWorse >= 4) {
      thirdPlaceStatuses[grp] = "Guaranteed";
    } else if (countBetter >= 8) {
      thirdPlaceStatuses[grp] = "Eliminated";
    } else {
      thirdPlaceStatuses[grp] = "In Contention";
    }
  }
  
  // 2. Render Best 3rd Place analysis table
  analysisTableBody.innerHTML = "";
  if (state.thirdPlaceStandings) {
    state.thirdPlaceStandings.forEach((t, idx) => {
      const isAdvancing = idx < 8;
      const grpStatus = thirdPlaceStatuses[t.group];
      
      let badgeColor = "";
      let badgeText = "";
      if (grpStatus === "Guaranteed") {
        badgeColor = "var(--green-accent)";
        badgeText = "Guaranteed";
      } else if (grpStatus === "Eliminated") {
        badgeColor = "var(--red-accent)";
        badgeText = "Eliminated";
      } else {
        badgeColor = "var(--gold-accent)";
        badgeText = "In Contention";
      }
      
      const trClass = isAdvancing ? "qualify-3rd-active" : "";
      analysisTableBody.innerHTML += `
        <tr class="${trClass}">
          <td>${idx + 1}</td>
          <td style="font-weight: bold; color: var(--teal-accent)">${t.group}</td>
          <td class="text-left team-name">${getTeamFlag(t.name)} ${t.name}</td>
          <td>${t.pts}</td>
          <td>${t.gd >= 0 ? "+" + t.gd : t.gd}</td>
          <td>${t.gf}</td>
          <td><span class="match-status-badge" style="background-color: rgba(255,255,255,0.05); color: ${badgeColor}; border: 1px solid ${badgeColor}40;">${badgeText}</span></td>
        </tr>
      `;
    });
  }
  
  // 3. Classify all 48 teams
  const qualifiedTop2 = [];
  const qualifiedThird = [];
  const inContention = [];
  const eliminated = [];
  
  for (let grp in state.groups) {
    const teams = state.groups[grp];
    const pos = groupPossiblePositions[grp];
    const guarantees = groupGuaranteesCache[grp];
    const grp3rdStatus = thirdPlaceStatuses[grp];
    
    if (!pos || !guarantees) continue;
    
    teams.forEach(t => {
      const pSet = pos[t] || new Set();
      const guarPos = guarantees[t];
      
      const guarTop2 = guarPos === 1 || guarPos === 2 || (!pSet.has(3) && !pSet.has(4) && pSet.size > 0);
      const guarQual = guarTop2 || (!pSet.has(4) && grp3rdStatus === "Guaranteed" && pSet.size > 0);
      
      if (guarTop2) {
        qualifiedTop2.push({ name: t, group: grp });
      } else if (guarQual) {
        qualifiedThird.push({ name: t, group: grp });
      } else {
        const canTop2 = pSet.has(1) || pSet.has(2);
        const canQual3rd = pSet.has(3) && grp3rdStatus !== "Eliminated";
        
        if (canTop2 || canQual3rd) {
          inContention.push({ name: t, group: grp });
        } else {
          eliminated.push({ name: t, group: grp });
        }
      }
    });
  }
  
  // Sort teams alphabetically in each list
  qualifiedTop2.sort((a, b) => a.name.localeCompare(b.name));
  qualifiedThird.sort((a, b) => a.name.localeCompare(b.name));
  inContention.sort((a, b) => a.name.localeCompare(b.name));
  eliminated.sort((a, b) => a.name.localeCompare(b.name));
  
  // 4. Update badge counts
  document.getElementById("count-guaranteed").textContent = qualifiedTop2.length + qualifiedThird.length;
  document.getElementById("count-contention").textContent = inContention.length;
  document.getElementById("count-eliminated").textContent = eliminated.length;
  
  // 5. Render lists
  const listGuaranteed = document.getElementById("list-guaranteed");
  const listContention = document.getElementById("list-contention");
  const listEliminated = document.getElementById("list-eliminated");
  
  listGuaranteed.innerHTML = "";
  listContention.innerHTML = "";
  listEliminated.innerHTML = "";
  
  qualifiedTop2.forEach(t => {
    listGuaranteed.innerHTML += `
      <div class="team-status-chip" title="${t.name} (Guaranteed Top 2 in Group ${t.group})">
        <span>${getTeamFlag(t.name)}</span>
        <span class="team-name-ko" style="max-width: 85px;">${t.name}</span>
        <span style="font-size: 0.65rem; color: var(--color-secondary); margin-left: auto;">Top 2</span>
      </div>
    `;
  });
  
  qualifiedThird.forEach(t => {
    listGuaranteed.innerHTML += `
      <div class="team-status-chip" style="border-color: rgba(46, 196, 182, 0.4);" title="${t.name} (Guaranteed Best 3rd Place)">
        <span>${getTeamFlag(t.name)}</span>
        <span class="team-name-ko" style="max-width: 85px;">${t.name}</span>
        <span style="font-size: 0.65rem; color: var(--green-accent); margin-left: auto;">3rd</span>
      </div>
    `;
  });
  
  if (qualifiedTop2.length === 0 && qualifiedThird.length === 0) {
    listGuaranteed.innerHTML = `<div class="no-path-msg" style="grid-column: 1 / -1; font-size: 0.8rem; padding: 0.5rem 0;">No teams guaranteed yet.</div>`;
  }
  
  inContention.forEach(t => {
    listContention.innerHTML += `
      <div class="team-status-chip" title="${t.name} (Can still qualify from Group ${t.group})">
        <span>${getTeamFlag(t.name)}</span>
        <span class="team-name-ko" style="max-width: 85px;">${t.name}</span>
        <span style="font-size: 0.65rem; color: var(--color-secondary); margin-left: auto;">Grp ${t.group}</span>
      </div>
    `;
  });
  
  if (inContention.length === 0) {
    listContention.innerHTML = `<div class="no-path-msg" style="grid-column: 1 / -1; font-size: 0.8rem; padding: 0.5rem 0;">No active teams in contention.</div>`;
  }
  
  eliminated.forEach(t => {
    listEliminated.innerHTML += `
      <div class="team-status-chip" style="opacity: 0.55;" title="${t.name} (Mathematically eliminated)">
        <span>${getTeamFlag(t.name)}</span>
        <span class="team-name-ko" style="max-width: 85px;">${t.name}</span>
        <span style="font-size: 0.65rem; color: var(--red-accent); margin-left: auto;">Out</span>
      </div>
    `;
  });
  
  if (eliminated.length === 0) {
    listEliminated.innerHTML = `<div class="no-path-msg" style="grid-column: 1 / -1; font-size: 0.8rem; padding: 0.5rem 0;">No teams eliminated yet.</div>`;
  }
}

function getOtherGroupsConditions(teamName) {
  const stats = state.teamsStats[teamName];
  if (!stats) return null;
  
  const targetRecord = {
    pts: stats.pts,
    gd: stats.gd,
    gf: stats.gf
  };
  
  const teamGrp = stats.group;
  const conditions = [];
  let totalWorse = 0;
  let totalBetter = 0;
  
  for (let grp in state.groups) {
    if (grp === teamGrp) continue;
    
    const groupMatches = state.matches.filter(m => m.stage === "group-stage" && m.group === grp);
    const playedMatches = groupMatches.filter(m => m.homeScore !== undefined && m.awayScore !== undefined);
    const remainingMatches = groupMatches.filter(m => m.homeScore === undefined || m.awayScore === undefined);
    const teams = state.groups[grp];
    
    const N = remainingMatches.length;
    const numScenarios = Math.pow(3, N);
    
    let scenarioWorseCount = 0;
    let totalCount = 0;
    const worseOutcomes = [];
    
    for (let i = 0; i < numScenarios; i++) {
      let temp = i;
      const outcomes = [];
      for (let j = 0; j < N; j++) {
        outcomes.push(temp % 3);
        temp = Math.floor(temp / 3);
      }
      
      const simStats = {};
      teams.forEach(t => {
        simStats[t] = { name: t, played: 0, wins: 0, draws: 0, losses: 0, gf: 0, ga: 0, gd: 0, pts: 0 };
      });
      
      playedMatches.forEach(m => {
        const h = m.homeTeam;
        const a = m.awayTeam;
        simStats[h].played++;
        simStats[a].played++;
        simStats[h].gf += m.homeScore;
        simStats[h].ga += m.awayScore;
        simStats[a].gf += m.awayScore;
        simStats[a].ga += m.homeScore;
        if (m.homeScore > m.awayScore) {
          simStats[h].wins++;
          simStats[a].losses++;
          simStats[h].pts += 3;
        } else if (m.awayScore > m.homeScore) {
          simStats[a].wins++;
          simStats[h].losses++;
          simStats[a].pts += 3;
        } else {
          simStats[h].draws++;
          simStats[a].draws++;
          simStats[h].pts += 1;
          simStats[a].pts += 1;
        }
      });
      
      remainingMatches.forEach((m, idx) => {
        const h = m.homeTeam;
        const a = m.awayTeam;
        simStats[h].played++;
        simStats[a].played++;
        const res = outcomes[idx];
        if (res === 0) {
          simStats[h].wins++;
          simStats[a].losses++;
          simStats[h].pts += 3;
          simStats[h].gf += 1;
          simStats[a].ga += 1;
        } else if (res === 2) {
          simStats[a].wins++;
          simStats[h].losses++;
          simStats[a].pts += 3;
          simStats[a].gf += 1;
          simStats[h].ga += 1;
        } else {
          simStats[h].draws++;
          simStats[a].draws++;
          simStats[h].pts += 1;
          simStats[a].pts += 1;
        }
      });
      
      teams.forEach(t => {
        simStats[t].gd = simStats[t].gf - simStats[t].ga;
      });
      
      const sorted = teams.map(t => simStats[t]).sort((a_team, b_team) => {
        if (b_team.pts !== a_team.pts) return b_team.pts - a_team.pts;
        if (b_team.gd !== a_team.gd) return b_team.gd - a_team.gd;
        if (b_team.gf !== a_team.gf) return b_team.gf - a_team.gf;
        return a_team.name.localeCompare(b_team.name);
      });
      
      const thirdPlaceTeam = sorted[2];
      const isWorse = thirdPlaceTeam.pts < targetRecord.pts ||
        (thirdPlaceTeam.pts === targetRecord.pts && thirdPlaceTeam.gd < targetRecord.gd) ||
        (thirdPlaceTeam.pts === targetRecord.pts && thirdPlaceTeam.gd === targetRecord.gd && thirdPlaceTeam.gf < targetRecord.gf);
      
      if (isWorse) {
        scenarioWorseCount++;
        const outcomeDescs = [];
        remainingMatches.forEach((m, idx) => {
          const res = outcomes[idx];
          if (res === 0) {
            outcomeDescs.push(`${m.homeTeam} beats ${m.awayTeam}`);
          } else if (res === 2) {
            outcomeDescs.push(`${m.awayTeam} beats ${m.homeTeam}`);
          } else {
            outcomeDescs.push(`${m.homeTeam} & ${m.awayTeam} Draw`);
          }
        });
        worseOutcomes.push(outcomeDescs.length > 0 ? outcomeDescs.join(" AND ") : "Default outcomes");
      }
      totalCount++;
    }
    
    let statusText = "";
    if (scenarioWorseCount === totalCount) {
      statusText = `<span style="color: var(--green-accent); font-weight: 600;">🔒 Guaranteed worse</span> (Group ${grp}'s 3rd place cannot beat ${stats.pts} pts)`;
      totalWorse++;
    } else if (scenarioWorseCount === 0) {
      statusText = `<span style="color: var(--red-accent); font-weight: 600;">❌ Guaranteed better</span> (Group ${grp}'s 3rd place will definitely beat ${stats.pts} pts)`;
      totalBetter++;
    } else {
      const pct = ((scenarioWorseCount / totalCount) * 100).toFixed(0);
      if (N <= 2) {
        const uniqueOutcomes = [...new Set(worseOutcomes)];
        const outcomeList = uniqueOutcomes.map(o => `<span style="color: #fff; font-weight: 500;">${o}</span>`).join(" <span style='color: var(--color-secondary); font-size: 0.75rem;'>OR</span> ");
        statusText = `<span style="color: var(--gold-accent); font-weight: 600;">⚖️ In Contention</span> (Worse in ${pct}% of scenarios)<br><span style="font-size: 0.75rem; color: var(--color-secondary); padding-left: 0.8rem; display: block; margin-top: 0.2rem; line-height: 1.4;">➔ Requires: ${outcomeList}</span>`;
      } else {
        statusText = `<span style="color: var(--gold-accent); font-weight: 600;">⚖️ In Contention</span> (Worse in ${pct}% of scenarios, requires specific outcomes)`;
      }
    }
    
    conditions.push({ grp, statusText });
  }
  
  return {
    conditions,
    countBetter: totalBetter,
    countWorse: totalWorse,
    countUndecided: 11 - totalBetter - totalWorse
  };
}

