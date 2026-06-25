# FIFA World Cup 2026 Simulator - Web Version Plan

We are building a premium, highly interactive Single-Page Application (SPA) to simulate the 2026 FIFA World Cup. The application will run entirely in the browser and dynamically calculate standings, third-place rankings, and knockout brackets in real time.

---

## 🎨 Design System & Aesthetics
* **Theme**: Modern dark mode with deep navy blues (`#0B132B`, `#1C2541`), teal accents (`#48CAE4`, `#0077B6`), and gold highlights (`#FFD700`).
* **Typography**: Clean sans-serif via Google Fonts (Inter or Outfit).
* **Glassmorphism**: Use semi-transparent background panels with blur filters (`backdrop-filter: blur(10px)`) to create a sleek, premium card design.
* **Micro-animations**: Smooth hover transitions, scale-up effects on cards, and tab-sliding animations.

---

## 🛠️ Key Features

### 1. Dashboard View (Group Stage)
* **Matches Panel**: Scrollable list of 72 group stage matches with input boxes to edit scores. Includes a **"Sync Live Scores"** button to fetch completed match scores from the live GitHub repository instantly.
* **Groups Grid**: A responsive grid containing all 12 group tables. Standing tables automatically sort dynamically when match scores change.
* **Best Third-Placed Table**: A dedicated ranking table containing the 12 third-placed teams. The top 8 qualifying slots are highlighted in light green, indicating advancement.

### 2. Knockout Bracket View
* **Visual Tree**: A node-based bracket layout connecting the Round of 32, Round of 16, Quarter-finals, Semi-finals, and Final.
* **Interactive Nodes**: Each node displays the match number, the teams, and input boxes for scores. 
* **Dynamic Resolution**: Opponents for matches involving third-place teams are resolved automatically by:
  1. Extracting the 8 qualifying groups.
  2. Sorting them alphabetically.
  3. Querying the pre-loaded Annex C matrix.
  4. Pulling the corresponding team name.
* **Shootout Winner Selector**: If a knockout match is a draw, an interactive radio button or button appears to let the user select the penalty shootout winner, immediately advancing them to the next node.

### 3. Team Path Analyzer
* **Interactive Dropdown**: Select any of the 48 teams.
* **Path Visualizer**: Dynamically displays:
  * **Current Standing**: The team's current points, goal difference, and placement.
  * **If 1st Place**: Shows their R32 opponent and their bracket branch (e.g., "Will face 3rd place of C/E/F/H/I in Match 79. Winner plays Match 80 winner in R16...").
  * **If 2nd Place**: Shows their R32 opponent and path.
  * **If 3rd Place**: Shows their **probability mapping**. Since 3rd place opponents depend on Annex C, we list all possible combinations where Group X's 3rd place team qualifies, showing which group winner they would face under each combination! (e.g., "If Group A, B, C, D, F qualify, you face Group E Winner in Match 74").

---

## 📂 File Structure in `web/`
We will create a self-contained, high-performance web structure under `web/`:
* 📁 `web/`
  * 📄 `index.html` — The main structure and layout.
  * 📄 `index.css` — Core styling, typography, animations, and layouts.
  * 📄 `app.js` — All calculations, live score syncing, bracket generation, and Path Analyzer logic.
  * 📄 `data.js` — Preloaded `world_cup_2026.json` data compiled in Python, exported as a JS module.
  * 📄 `PLAN.md` — This planning document.
