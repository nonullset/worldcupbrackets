import json
import os

try:
    import openpyxl
    from openpyxl.styles import Font, PatternFill, Alignment, Border, Side
    from openpyxl.utils import get_column_letter
except ImportError:
    import subprocess
    import sys
    print("openpyxl is not installed. Installing it via pip...")
    subprocess.check_call([sys.executable, "-m", "pip", "install", "openpyxl"])
    import openpyxl
    from openpyxl.styles import Font, PatternFill, Alignment, Border, Side
    from openpyxl.utils import get_column_letter

dataset_path = r"C:\Users\mugeeth\Documents\code\worldcupbrackets\data\world_cup_2026.json"
excel_path = r"C:\Users\mugeeth\Documents\code\worldcupbrackets\world_cup_2026_simulator.xlsx"

# 1. Load dataset
with open(dataset_path, "r", encoding="utf-8") as f:
    data = json.load(f)

wb = openpyxl.Workbook()

# Setup sheets
ws_instr = wb.active
ws_instr.title = "Instructions"
ws_matches = wb.create_sheet(title="Group Stage Matches")
ws_calcs = wb.create_sheet(title="Group Calculations")
ws_standings = wb.create_sheet(title="Group Standings")
ws_lookup = wb.create_sheet(title="Annex C Lookup")
ws_knockout = wb.create_sheet(title="Knockout Brackets")

# --- STYLING DEFINITIONS ---
font_family = "Segoe UI"
font_title = Font(name=font_family, size=16, bold=True, color="1F497D")
font_section = Font(name=font_family, size=12, bold=True, color="1F497D")
font_header = Font(name=font_family, size=11, bold=True, color="FFFFFF")
font_bold = Font(name=font_family, size=10, bold=True)
font_regular = Font(name=font_family, size=10)
font_italic = Font(name=font_family, size=9, italic=True, color="595959")

fill_header = PatternFill(start_color="1F497D", end_color="1F497D", fill_type="solid")
fill_subheader = PatternFill(start_color="DCE6F1", end_color="DCE6F1", fill_type="solid")
fill_zebra = PatternFill(start_color="F2F5F8", end_color="F2F5F8", fill_type="solid")
fill_accent = PatternFill(start_color="E9EDF4", end_color="E9EDF4", fill_type="solid")
fill_qualify_gold = PatternFill(start_color="EBF1DE", end_color="EBF1DE", fill_type="solid") # soft light green for qualify

thin_border_side = Side(border_style="thin", color="D3D3D3")
thin_border = Border(left=thin_border_side, right=thin_border_side, top=thin_border_side, bottom=thin_border_side)
thick_bottom = Border(bottom=Side(border_style="medium", color="1F497D"))
double_bottom = Border(bottom=Side(border_style="double", color="1F497D"), top=thin_border_side)

align_center = Alignment(horizontal="center", vertical="center")
align_left = Alignment(horizontal="left", vertical="center")
align_right = Alignment(horizontal="right", vertical="center")

# ==========================================
# 1. INSTRUCTIONS SHEET
# ==========================================
ws_instr.views.sheetView[0].showGridLines = True
ws_instr['A1'] = "FIFA World Cup 2026 Group Stage & Knockout Simulator"
ws_instr['A1'].font = font_title
ws_instr.row_dimensions[1].height = 30

instructions = [
    "",
    "Welcome to the 2026 FIFA World Cup Simulator spreadsheet!",
    "This sheet has been pre-configured with formulas to calculate group standings and knockout bracket matchups dynamically.",
    "",
    "📂 Structure of this Workbook:",
    "  1. Group Stage Matches: Enter scores here. Standings recalculate automatically.",
    "  2. Group Standings: View standings for Groups A to L and the 'Best 3rd Placed Teams' in real time.",
    "  3. Knockout Brackets: Dynamic bracket displaying the Round of 32, Round of 16, Quarter-finals, etc.",
    "  4. Group Calculations (Backend): Compiles team points, ranks group teams, and ranks 3rd place teams.",
    "  5. Annex C Lookup (Backend): Preloaded mapping of the 495 combinations for 3rd place matchups.",
    "",
    "🛠️ How to use:",
    "  - Go to the 'Group Stage Matches' tab. Fill in the 'Home Score' and 'Away Score'.",
    "  - The 'Group Standings' tab will update and sort the tables instantly.",
    "  - The top 8 third-placed teams will automatically be calculated and ranked in the Best 3rd Placed table.",
    "  - Go to 'Knockout Brackets' to see the exact matchups created dynamically based on your group stage inputs.",
    "  - Input scores in the Knockout Brackets tab to advance teams through to the Final!",
    "",
]

for idx, line in enumerate(instructions):
    cell = ws_instr.cell(row=idx+2, column=1)
    cell.value = line
    cell.font = font_regular if not line.startswith("📂") and not line.startswith("🛠️") else font_bold

ws_instr.column_dimensions['A'].width = 100

# ==========================================
# 2. GROUP STAGE MATCHES SHEET
# ==========================================
ws_matches.views.sheetView[0].showGridLines = True
ws_matches.row_dimensions[1].height = 25

headers_matches = ["Match", "Group", "Date", "Stadium", "City", "Home Team", "Home Score", "Away Score", "Away Team"]
for col_idx, h in enumerate(headers_matches):
    cell = ws_matches.cell(row=1, column=col_idx+1, value=h)
    cell.font = font_header
    cell.fill = fill_header
    cell.alignment = align_center

group_matches = [m for m in data["matches"] if m["stage"] == "group-stage"]

for row_idx, match in enumerate(group_matches):
    r = row_idx + 2
    ws_matches.cell(row=r, column=1, value=match["matchNumber"]).alignment = align_center
    ws_matches.cell(row=r, column=2, value=match["group"]).alignment = align_center
    ws_matches.cell(row=r, column=3, value=match["date"]).alignment = align_center
    ws_matches.cell(row=r, column=4, value=match["stadium"]).alignment = align_left
    ws_matches.cell(row=r, column=5, value=match["hostCity"]).alignment = align_left
    
    # Home Team
    c_home = ws_matches.cell(row=r, column=6, value=match["homeTeam"])
    c_home.font = font_bold
    c_home.alignment = align_right
    
    # Scores (Left blank for user input)
    ws_matches.cell(row=r, column=7, value="").alignment = align_center
    ws_matches.cell(row=r, column=8, value="").alignment = align_center
    
    # Away Team
    c_away = ws_matches.cell(row=r, column=9, value=match["awayTeam"])
    c_away.font = font_bold
    c_away.alignment = align_left
    
    # Borders
    for col in range(1, 10):
        ws_matches.cell(row=r, column=col).border = thin_border
        
    # Alternate row colors
    if r % 2 == 1:
        for col in range(1, 10):
            ws_matches.cell(row=r, column=col).fill = fill_zebra

# Set column widths for matches
col_widths_matches = [8, 8, 12, 25, 18, 20, 12, 12, 20]
for idx, w in enumerate(col_widths_matches):
    ws_matches.column_dimensions[get_column_letter(idx+1)].width = w

# ==========================================
# 3. ANNEX C LOOKUP SHEET (PRELOAD)
# ==========================================
ws_lookup.views.sheetView[0].showGridLines = True
headers_lookup = ["CombinationKey", "1A", "1B", "1D", "1E", "1G", "1I", "1K", "1L"]
for col_idx, h in enumerate(headers_lookup):
    ws_lookup.cell(row=1, column=col_idx+1, value=h).font = font_bold

# Sort combination keys to write to sheet
sorted_combos = sorted(list(data["annex_c"].keys()))
for idx, key in enumerate(sorted_combos):
    r = idx + 2
    ws_lookup.cell(row=r, column=1, value=key).alignment = align_center
    mapping = data["annex_c"][key]["assignments"]
    for col_idx, col_header in enumerate(headers_lookup[1:]):
        ws_lookup.cell(row=r, column=col_idx+2, value=mapping[col_header]).alignment = align_center

# Column widths
for col in range(1, 10):
    ws_lookup.column_dimensions[get_column_letter(col)].width = 16

# ==========================================
# 4. GROUP CALCULATIONS SHEET
# ==========================================
ws_calcs.views.sheetView[0].showGridLines = True
ws_calcs.row_dimensions[1].height = 25

headers_calcs = ["Team Name", "Group", "Pl", "W", "D", "L", "GF", "GA", "GD", "Pts", "Sorting Score", "Rank"]
for col_idx, h in enumerate(headers_calcs):
    cell = ws_calcs.cell(row=1, column=col_idx+1, value=h)
    cell.font = font_header
    cell.fill = fill_header
    cell.alignment = align_center

# Layout all 48 teams (12 groups * 4 teams)
row_num = 2
group_ranges = {} # Keep track of start and end row for each group

for grp, teams in sorted(data["groups"].items()):
    start_row = row_num
    for team in sorted(teams):
        ws_calcs.cell(row=row_num, column=1, value=team).font = font_bold
        ws_calcs.cell(row=row_num, column=2, value=grp).alignment = align_center
        
        # Pl (Played)
        ws_calcs.cell(row=row_num, column=3, value=f'=COUNTIFS(\'Group Stage Matches\'!$F$2:$F$73, A{row_num}, \'Group Stage Matches\'!$G$2:$G$73, "<>") + COUNTIFS(\'Group Stage Matches\'!$I$2:$I$73, A{row_num}, \'Group Stage Matches\'!$H$2:$H$73, "<>")').alignment = align_center
        
        # W (Wins)
        ws_calcs.cell(row=row_num, column=4, value=f'=SUMPRODUCT((\'Group Stage Matches\'!$F$2:$F$73=A{row_num})*(\'Group Stage Matches\'!$G$2:$G$73<>"")*(\'Group Stage Matches\'!$H$2:$H$73<>"")*(\'Group Stage Matches\'!$G$2:$G$73>\'Group Stage Matches\'!$H$2:$H$73)) + SUMPRODUCT((\'Group Stage Matches\'!$I$2:$I$73=A{row_num})*(\'Group Stage Matches\'!$G$2:$G$73<>"")*(\'Group Stage Matches\'!$H$2:$H$73<>"")*(\'Group Stage Matches\'!$H$2:$H$73>\'Group Stage Matches\'!$G$2:$G$73))').alignment = align_center
        
        # D (Draws)
        ws_calcs.cell(row=row_num, column=5, value=f'=SUMPRODUCT((\'Group Stage Matches\'!$F$2:$F$73=A{row_num})*(\'Group Stage Matches\'!$G$2:$G$73<>"")*(\'Group Stage Matches\'!$H$2:$H$73<>"")*(\'Group Stage Matches\'!$G$2:$G$73=\'Group Stage Matches\'!$H$2:$H$73)) + SUMPRODUCT((\'Group Stage Matches\'!$I$2:$I$73=A{row_num})*(\'Group Stage Matches\'!$G$2:$G$73<>"")*(\'Group Stage Matches\'!$H$2:$H$73<>"")*(\'Group Stage Matches\'!$H$2:$H$73=\'Group Stage Matches\'!$G$2:$G$73))').alignment = align_center
        
        # L (Losses)
        ws_calcs.cell(row=row_num, column=6, value=f'=SUMPRODUCT((\'Group Stage Matches\'!$F$2:$F$73=A{row_num})*(\'Group Stage Matches\'!$G$2:$G$73<>"")*(\'Group Stage Matches\'!$H$2:$H$73<>"")*(\'Group Stage Matches\'!$G$2:$G$73<\'Group Stage Matches\'!$H$2:$H$73)) + SUMPRODUCT((\'Group Stage Matches\'!$I$2:$I$73=A{row_num})*(\'Group Stage Matches\'!$G$2:$G$73<>"")*(\'Group Stage Matches\'!$H$2:$H$73<>"")*(\'Group Stage Matches\'!$H$2:$H$73<\'Group Stage Matches\'!$G$2:$G$73))').alignment = align_center
        
        # GF (Goals For)
        ws_calcs.cell(row=row_num, column=7, value=f'=SUMIFS(\'Group Stage Matches\'!$G$2:$G$73, \'Group Stage Matches\'!$F$2:$F$73, A{row_num}) + SUMIFS(\'Group Stage Matches\'!$H$2:$H$73, \'Group Stage Matches\'!$I$2:$I$73, A{row_num})').alignment = align_center
        
        # GA (Goals Against)
        ws_calcs.cell(row=row_num, column=8, value=f'=SUMIFS(\'Group Stage Matches\'!$H$2:$H$73, \'Group Stage Matches\'!$F$2:$F$73, A{row_num}) + SUMIFS(\'Group Stage Matches\'!$G$2:$G$73, \'Group Stage Matches\'!$I$2:$I$73, A{row_num})').alignment = align_center
        
        # GD (Goal Difference)
        ws_calcs.cell(row=row_num, column=9, value=f'=G{row_num}-H{row_num}').alignment = align_center
        
        # Pts (Points)
        ws_calcs.cell(row=row_num, column=10, value=f'=D{row_num}*3+E{row_num}').alignment = align_center
        
        # Sorting Score: Pts + (GD+100)*0.001 + GF*0.00001 - ROW()*0.00000001
        ws_calcs.cell(row=row_num, column=11, value=f'=J{row_num}+(I{row_num}+100)*0.001+G{row_num}*0.00001-ROW()*0.00000001').alignment = align_center
        
        # Border
        for col in range(1, 13):
            ws_calcs.cell(row=row_num, column=col).border = thin_border
            ws_calcs.cell(row=row_num, column=col).font = font_regular
            
        row_num += 1
    
    end_row = row_num - 1
    group_ranges[grp] = (start_row, end_row)

# Now set Rank formula
for grp, (start, end) in group_ranges.items():
    for r in range(start, end + 1):
        ws_calcs.cell(row=r, column=12, value=f'=RANK(K{r}, $K${start}:$K${end})').alignment = align_center

# ---------------------------------------------
# 3rd PLACE CALCULATIONS TABLE (Rows 52 to 63)
# ---------------------------------------------
# Row 51: Header
ws_calcs.cell(row=51, column=1, value="3rd Place Candidates").font = font_bold

# We extract the Rank 3 team of each of the 12 groups A to L
for grp_idx, grp in enumerate(sorted(data["groups"].keys())):
    r = 52 + grp_idx
    start_calc, end_calc = group_ranges[grp]
    
    # A (Team Name)
    ws_calcs.cell(row=r, column=1, value=f"=INDEX(A${start_calc}:A${end_calc}, MATCH(3, L${start_calc}:L${end_calc}, 0))").font = font_bold
    # B (Group)
    ws_calcs.cell(row=r, column=2, value=grp).alignment = align_center
    
    # Stats (VLOOKUP from main calc sheet table)
    for col_offset in range(3, 11): # columns C to J (Pl to Pts)
        col_letter = get_column_letter(col_offset)
        ws_calcs.cell(row=r, column=col_offset, value=f"=VLOOKUP(A{r}, $A$2:$J$49, {col_offset}, FALSE)").alignment = align_center
        
    # K (Sorting Score): recalculate based on stats so we can rank across all groups
    ws_calcs.cell(row=r, column=11, value=f"=J{r}+(I{r}+100)*0.001+G{r}*0.00001-ROW()*0.00000001").alignment = align_center
    
    # L (3rd Place Rank): rank across all 12 teams (rows 52 to 63)
    ws_calcs.cell(row=r, column=12, value=f"=RANK(K{r}, $K$52:$K$63)").alignment = align_center
    
    for col in range(1, 13):
        ws_calcs.cell(row=r, column=col).border = thin_border
        ws_calcs.cell(row=r, column=col).font = font_regular

# ---------------------------------------------
# 3rd PLACE SUMMARY BY GROUP (Rows 66 to 77)
# ---------------------------------------------
# A quick flat lookup table of [Group, Team] for the 3rd place finishers to make brackets lookup simple
ws_calcs.cell(row=65, column=1, value="3rd Place summary mapping").font = font_bold
for grp_idx, grp in enumerate(sorted(data["groups"].keys())):
    r = 66 + grp_idx
    ws_calcs.cell(row=r, column=1, value=grp).alignment = align_center
    start_calc, end_calc = group_ranges[grp]
    ws_calcs.cell(row=r, column=2, value=f"=INDEX(A${start_calc}:A${end_calc}, MATCH(3, L${start_calc}:L${end_calc}, 0))").font = font_bold
    ws_calcs.cell(row=r, column=1).border = thin_border
    ws_calcs.cell(row=r, column=2).border = thin_border

# ---------------------------------------------
# ANNEX C SORTED COMBINATION KEY (Row 80)
# ---------------------------------------------
# Cell A80 contains the formula to build the sorted combination key of the 8 qualifying third-place groups
ws_calcs.cell(row=79, column=1, value="Annex C Combination Key").font = font_bold

# Check if each group letter is present in the top 8 (Ranks 1 to 8 in the third-place standings)
# Standings sheet AJ5:AJ12 contains the groups of the top 8 third-place teams
concat_formula = "="
for grp in sorted(data["groups"].keys()):
    concat_formula += f'IF(COUNTIF(\'Group Standings\'!$AJ$5:$AJ$12, "{grp}")>0, "{grp}", "") & '
concat_formula = concat_formula[:-3] # Remove last ' & '
ws_calcs.cell(row=80, column=1, value=concat_formula).alignment = align_left
ws_calcs.cell(row=80, column=1).font = font_bold
ws_calcs.cell(row=80, column=1).border = thin_border

# Column widths for calculations sheet
for col in range(1, 13):
    ws_calcs.column_dimensions[get_column_letter(col)].width = 15
ws_calcs.column_dimensions['A'].width = 25

# ==========================================
# 5. GROUP STANDINGS SHEET
# ==========================================
ws_standings.views.sheetView[0].showGridLines = True

# Standard Group Tables (Groups A to L)
group_coords = [
    # Table Row 1
    ("A", 3, 2),  # Grp, row, col_start
    ("B", 3, 13),
    ("C", 3, 24),
    # Table Row 2
    ("D", 11, 2),
    ("E", 11, 13),
    ("F", 11, 24),
    # Table Row 3
    ("G", 19, 2),
    ("H", 19, 13),
    ("I", 19, 24),
    # Table Row 4
    ("J", 27, 2),
    ("K", 27, 13),
    ("L", 27, 24)
]

for grp, r_start, c_start in group_coords:
    ws_standings.merge_cells(start_row=r_start, start_column=c_start, end_row=r_start, end_column=c_start+9)
    header_cell = ws_standings.cell(row=r_start, column=c_start, value=f"GROUP {grp}")
    header_cell.font = font_header
    header_cell.fill = fill_header
    header_cell.alignment = align_center
    
    for col in range(c_start, c_start + 10):
        ws_standings.cell(row=r_start, column=col).border = thin_border
        
    subheaders = ["Pos", "Team", "Pl", "W", "D", "L", "GF", "GA", "GD", "Pts"]
    ws_standings.row_dimensions[r_start+1].height = 20
    for idx, sh in enumerate(subheaders):
        cell = ws_standings.cell(row=r_start+1, column=c_start+idx, value=sh)
        cell.font = font_bold
        cell.fill = fill_subheader
        cell.alignment = align_center
        cell.border = thin_border
        
    start_calc, end_calc = group_ranges[grp]
    for pos in range(1, 5):
        r_dest = r_start + 1 + pos
        ws_standings.row_dimensions[r_dest].height = 18
        
        # Pos
        c_pos = ws_standings.cell(row=r_dest, column=c_start, value=pos)
        c_pos.font = font_bold
        c_pos.alignment = align_center
        
        # Team
        team_formula = f"=INDEX('Group Calculations'!$A${start_calc}:$A${end_calc}, MATCH({pos}, 'Group Calculations'!$L${start_calc}:$L${end_calc}, 0))"
        c_team = ws_standings.cell(row=r_dest, column=c_start+1, value=team_formula)
        c_team.font = font_bold
        c_team.alignment = align_left
        
        team_cell_ref = f"{get_column_letter(c_start+1)}{r_dest}"
        for stat_idx, col_offset in enumerate(range(2, 10)):
            vlookup_formula = f"=VLOOKUP({team_cell_ref}, 'Group Calculations'!$A$2:$J$49, {stat_idx+3}, FALSE)"
            c_stat = ws_standings.cell(row=r_dest, column=c_start+col_offset, value=vlookup_formula)
            c_stat.alignment = align_center
            c_stat.font = font_bold if subheaders[col_offset] in ["GD", "Pts"] else font_regular
                
        for col in range(c_start, c_start+10):
            cell = ws_standings.cell(row=r_dest, column=col)
            cell.border = thin_border
            if pos <= 2:
                cell.fill = fill_accent

# ---------------------------------------------
# BEST THIRD-PLACED TEAMS TABLE (Columns AI to AS)
# ---------------------------------------------
r_start_3rd = 3
c_start_3rd = 35 # Column AI

ws_standings.merge_cells(start_row=r_start_3rd, start_column=c_start_3rd, end_row=r_start_3rd, end_column=c_start_3rd+10)
header_3rd = ws_standings.cell(row=r_start_3rd, column=c_start_3rd, value="BEST THIRD-PLACED TEAMS")
header_3rd.font = font_header
header_3rd.fill = PatternFill(start_color="31859C", end_color="31859C", fill_type="solid") # Dark Teal
header_3rd.alignment = align_center

for col in range(c_start_3rd, c_start_3rd + 11):
    ws_standings.cell(row=r_start_3rd, column=col).border = thin_border

subheaders_3rd = ["Pos", "Group", "Team", "Pl", "W", "D", "L", "GF", "GA", "GD", "Pts"]
ws_standings.row_dimensions[r_start_3rd+1].height = 20
for idx, sh in enumerate(subheaders_3rd):
    cell = ws_standings.cell(row=r_start_3rd+1, column=c_start_3rd+idx, value=sh)
    cell.font = font_bold
    cell.fill = PatternFill(start_color="D2E9F2", end_color="D2E9F2", fill_type="solid") # Light Teal
    cell.alignment = align_center
    cell.border = thin_border

for pos in range(1, 13):
    r_dest = r_start_3rd + 1 + pos
    ws_standings.row_dimensions[r_dest].height = 18
    
    # Pos
    ws_standings.cell(row=r_dest, column=c_start_3rd, value=pos).font = font_bold
    ws_standings.cell(row=r_dest, column=c_start_3rd).alignment = align_center
    
    # Group
    grp_formula = f"=INDEX('Group Calculations'!$B$52:$B$63, MATCH({pos}, 'Group Calculations'!$L$52:$L$63, 0))"
    c_grp = ws_standings.cell(row=r_dest, column=c_start_3rd+1, value=grp_formula)
    c_grp.font = font_bold
    c_grp.alignment = align_center
    
    # Team Name
    team_formula = f"=INDEX('Group Calculations'!$A$52:$A$63, MATCH({pos}, 'Group Calculations'!$L$52:$L$63, 0))"
    c_team = ws_standings.cell(row=r_dest, column=c_start_3rd+2, value=team_formula)
    c_team.font = font_bold
    c_team.alignment = align_left
    
    # Stats (VLOOKUP by team name in calculations sheet)
    team_cell_ref = f"{get_column_letter(c_start_3rd+2)}{r_dest}"
    for stat_idx, col_offset in enumerate(range(3, 11)):
        vlookup_formula = f"=VLOOKUP({team_cell_ref}, 'Group Calculations'!$A$2:$J$49, {stat_idx+3}, FALSE)"
        c_stat = ws_standings.cell(row=r_dest, column=c_start_3rd+col_offset, value=vlookup_formula)
        c_stat.alignment = align_center
        c_stat.font = font_bold if subheaders_3rd[col_offset] in ["GD", "Pts"] else font_regular
        
    for col in range(c_start_3rd, c_start_3rd+11):
        cell = ws_standings.cell(row=r_dest, column=col)
        cell.border = thin_border
        # Highlight top 8 advancing teams with soft green
        if pos <= 8:
            cell.fill = fill_qualify_gold

# Format Column widths for standings
for col in range(1, 47):
    col_letter = get_column_letter(col)
    if col in [1, 12, 23, 34]: # Spacers
        ws_standings.column_dimensions[col_letter].width = 3
    else:
        ws_standings.column_dimensions[col_letter].width = 6

ws_standings.column_dimensions['C'].width = 18
ws_standings.column_dimensions['N'].width = 18
ws_standings.column_dimensions['Y'].width = 18
ws_standings.column_dimensions['AQ'].width = 18 # Best 3rd place team name col

# ==========================================
# 6. KNOCKOUT BRACKETS SHEET
# ==========================================
ws_knockout.views.sheetView[0].showGridLines = True
ws_knockout['B2'] = "FIFA World Cup 2026 Knockout Bracket"
ws_knockout['B2'].font = font_title
ws_knockout.row_dimensions[2].height = 25

headers_ko = ["Match", "Stage", "Team 1", "Score 1", "Score 2", "Team 2", "Pen Winner (if Draw)", "Match Winner"]
ws_knockout.row_dimensions[4].height = 22
for col_idx, h in enumerate(headers_ko):
    cell = ws_knockout.cell(row=4, column=col_idx+2, value=h)
    cell.font = font_header
    cell.fill = fill_header
    cell.alignment = align_center
    cell.border = thin_border

# Round of 32 configurations (Rows 5 to 20)
# Structure of formula for 3rd place matchup:
# =VLOOKUP(RIGHT(VLOOKUP('Group Calculations'!$A$80, 'Annex C Lookup'!$A$2:$I$496, ColIdx, FALSE), 1), 'Group Calculations'!$A$66:$B$77, 2, FALSE)
r32_configs = [
    (73, "R32", "=INDEX('Group Calculations'!$A$2:$A$5, MATCH(2, 'Group Calculations'!$L$2:$L$5, 0))", "=INDEX('Group Calculations'!$A$6:$A$9, MATCH(2, 'Group Calculations'!$L$6:$L$9, 0))"),
    (74, "R32", "=INDEX('Group Calculations'!$A$18:$A$21, MATCH(1, 'Group Calculations'!$L$18:$L$21, 0))", "=VLOOKUP(RIGHT(VLOOKUP('Group Calculations'!$A$80, 'Annex C Lookup'!$A$2:$I$496, 5, FALSE), 1), 'Group Calculations'!$A$66:$B$77, 2, FALSE)"),
    (75, "R32", "=INDEX('Group Calculations'!$A$22:$A$25, MATCH(1, 'Group Calculations'!$L$22:$L$25, 0))", "=INDEX('Group Calculations'!$A$10:$A$13, MATCH(2, 'Group Calculations'!$L$10:$L$13, 0))"),
    (76, "R32", "=INDEX('Group Calculations'!$A$10:$A$13, MATCH(1, 'Group Calculations'!$L$10:$L$13, 0))", "=INDEX('Group Calculations'!$A$22:$A$25, MATCH(2, 'Group Calculations'!$L$22:$L$25, 0))"),
    (77, "R32", "=INDEX('Group Calculations'!$A$34:$A$37, MATCH(1, 'Group Calculations'!$L$34:$L$37, 0))", "=VLOOKUP(RIGHT(VLOOKUP('Group Calculations'!$A$80, 'Annex C Lookup'!$A$2:$I$496, 7, FALSE), 1), 'Group Calculations'!$A$66:$B$77, 2, FALSE)"),
    (78, "R32", "=INDEX('Group Calculations'!$A$18:$A$21, MATCH(2, 'Group Calculations'!$L$18:$L$21, 0))", "=INDEX('Group Calculations'!$A$34:$A$37, MATCH(2, 'Group Calculations'!$L$34:$L$37, 0))"),
    (79, "R32", "=INDEX('Group Calculations'!$A$2:$A$5, MATCH(1, 'Group Calculations'!$L$2:$L$5, 0))", "=VLOOKUP(RIGHT(VLOOKUP('Group Calculations'!$A$80, 'Annex C Lookup'!$A$2:$I$496, 2, FALSE), 1), 'Group Calculations'!$A$66:$B$77, 2, FALSE)"),
    (80, "R32", "=INDEX('Group Calculations'!$A$46:$A$49, MATCH(1, 'Group Calculations'!$L$46:$L$49, 0))", "=VLOOKUP(RIGHT(VLOOKUP('Group Calculations'!$A$80, 'Annex C Lookup'!$A$2:$I$496, 9, FALSE), 1), 'Group Calculations'!$A$66:$B$77, 2, FALSE)"),
    (81, "R32", "=INDEX('Group Calculations'!$A$14:$A$17, MATCH(1, 'Group Calculations'!$L$14:$L$17, 0))", "=VLOOKUP(RIGHT(VLOOKUP('Group Calculations'!$A$80, 'Annex C Lookup'!$A$2:$I$496, 4, FALSE), 1), 'Group Calculations'!$A$66:$B$77, 2, FALSE)"),
    (82, "R32", "=INDEX('Group Calculations'!$A$26:$A$29, MATCH(1, 'Group Calculations'!$L$26:$L$29, 0))", "=VLOOKUP(RIGHT(VLOOKUP('Group Calculations'!$A$80, 'Annex C Lookup'!$A$2:$I$496, 6, FALSE), 1), 'Group Calculations'!$A$66:$B$77, 2, FALSE)"),
    (83, "R32", "=INDEX('Group Calculations'!$A$42:$A$45, MATCH(2, 'Group Calculations'!$L$42:$L$45, 0))", "=INDEX('Group Calculations'!$A$46:$A$49, MATCH(2, 'Group Calculations'!$L$46:$L$49, 0))"),
    (84, "R32", "=INDEX('Group Calculations'!$A$30:$A$33, MATCH(1, 'Group Calculations'!$L$30:$L$33, 0))", "=INDEX('Group Calculations'!$A$38:$A$41, MATCH(2, 'Group Calculations'!$L$38:$L$41, 0))"),
    (85, "R32", "=INDEX('Group Calculations'!$A$6:$A$9, MATCH(1, 'Group Calculations'!$L$6:$L$9, 0))", "=VLOOKUP(RIGHT(VLOOKUP('Group Calculations'!$A$80, 'Annex C Lookup'!$A$2:$I$496, 3, FALSE), 1), 'Group Calculations'!$A$66:$B$77, 2, FALSE)"),
    (86, "R32", "=INDEX('Group Calculations'!$A$38:$A$41, MATCH(1, 'Group Calculations'!$L$38:$L$41, 0))", "=INDEX('Group Calculations'!$A$30:$A$33, MATCH(2, 'Group Calculations'!$L$30:$L$33, 0))"),
    (87, "R32", "=INDEX('Group Calculations'!$A$42:$A$45, MATCH(1, 'Group Calculations'!$L$42:$L$45, 0))", "=VLOOKUP(RIGHT(VLOOKUP('Group Calculations'!$A$80, 'Annex C Lookup'!$A$2:$I$496, 8, FALSE), 1), 'Group Calculations'!$A$66:$B$77, 2, FALSE)"),
    (88, "R32", "=INDEX('Group Calculations'!$A$14:$A$17, MATCH(2, 'Group Calculations'!$L$14:$L$17, 0))", "=INDEX('Group Calculations'!$A$26:$A$29, MATCH(2, 'Group Calculations'!$L$26:$L$29, 0))")
]

# Write Round of 32 Matches
for idx, (m_num, stage, t1_f, t2_f) in enumerate(r32_configs):
    r = 5 + idx
    ws_knockout.cell(row=r, column=2, value=m_num).alignment = align_center
    ws_knockout.cell(row=r, column=3, value=stage).alignment = align_center
    
    # Teams
    ws_knockout.cell(row=r, column=4, value=t1_f).alignment = align_right
    ws_knockout.cell(row=r, column=4).font = font_bold
    
    ws_knockout.cell(row=r, column=7, value=t2_f).alignment = align_left
    ws_knockout.cell(row=r, column=7).font = font_bold
    
    # Scores (empty)
    ws_knockout.cell(row=r, column=5, value="").alignment = align_center
    ws_knockout.cell(row=r, column=6, value="").alignment = align_center
    
    # Penalty winner cell (empty)
    ws_knockout.cell(row=r, column=8, value="").alignment = align_center
    ws_knockout.cell(row=r, column=8).font = font_italic
    
    # Winner formula
    winner_formula = f'=IF(OR(E{r}<>"", F{r}<>""), IF(E{r}>F{r}, D{r}, IF(F{r}>E{r}, G{r}, H{r})), "")'
    c_win = ws_knockout.cell(row=r, column=9, value=winner_formula)
    c_win.alignment = align_center
    c_win.font = font_bold
    c_win.fill = fill_accent
    
    # Styles
    for col in range(2, 10):
        ws_knockout.cell(row=r, column=col).border = thin_border

# ---------------------------------------------
# KNOCKOUT STAGES (R16 to Final)
# ---------------------------------------------
# We write the remaining matches dynamically, referencing the winner cells of the previous rounds!
ko_configs = [
    # R16 (Rows 22 to 29)
    (89, "R16", "=I6", "=I9"),    # W74 vs W77 (Matches 74 is row 6, 77 is row 9)
    (90, "R16", "=I5", "=I7"),    # W73 vs W75 (Matches 73 is row 5, 75 is row 7)
    (91, "R16", "=I8", "=I10"),   # W76 vs W78 (Matches 76 is row 8, 78 is row 10)
    (92, "R16", "=I11", "=I12"),  # W79 vs W80 (Matches 79 is row 11, 80 is row 12)
    (93, "R16", "=I15", "=I16"),  # W83 vs W84 (Matches 83 is row 15, 84 is row 16)
    (94, "R16", "=I13", "=I14"),  # W81 vs W82 (Matches 81 is row 13, 82 is row 14)
    (95, "R16", "=I18", "=I20"),  # W86 vs W88 (Matches 86 is row 18, 88 is row 20)
    (96, "R16", "=I17", "=I19"),  # W85 vs W87 (Matches 85 is row 17, 87 is row 19)
    
    # Quarterfinals (Rows 31 to 34)
    (97, "QF", "=I22", "=I23"),   # W89 vs W90
    (98, "QF", "=I26", "=I27"),   # W93 vs W94
    (99, "QF", "=I24", "=I25"),   # W91 vs W92
    (100, "QF", "=I28", "=I29"),  # W95 vs W96
    
    # Semifinals (Rows 36 to 37)
    (101, "SF", "=I31", "=I32"),  # W97 vs W98
    (102, "SF", "=I33", "=I34"),  # W99 vs W100
    
    # Third place match (Row 39)
    # Loser formulas: If SF1 winner is Team A, loser is Team B, etc.
    (103, "Bronze", 
     "=IF(I36=D36, G36, D36)", # Loser SF1
     "=IF(I37=D37, G37, D37)"), # Loser SF2
     
    # Final (Row 41)
    (104, "Final", "=I36", "=I37") # Winner SF1 vs Winner SF2
]

# Write R16, QF, SF, 3rd, Final
row_offset = 22
for grp_idx, (m_num, stage, t1_f, t2_f) in enumerate(ko_configs):
    # Determine correct row to write
    if stage == "R16":
        r = 22 + (m_num - 89)
    elif stage == "QF":
        r = 31 + (m_num - 97)
    elif stage == "SF":
        r = 36 + (m_num - 101)
    elif stage == "Bronze":
        r = 39
    elif stage == "Final":
        r = 41
        
    ws_knockout.cell(row=r, column=2, value=m_num).alignment = align_center
    ws_knockout.cell(row=r, column=3, value=stage).alignment = align_center
    
    ws_knockout.cell(row=r, column=4, value=t1_f).alignment = align_right
    ws_knockout.cell(row=r, column=4).font = font_bold
    
    ws_knockout.cell(row=r, column=7, value=t2_f).alignment = align_left
    ws_knockout.cell(row=r, column=7).font = font_bold
    
    # Scores (empty)
    ws_knockout.cell(row=r, column=5, value="").alignment = align_center
    ws_knockout.cell(row=r, column=6, value="").alignment = align_center
    
    # Penalty winner cell (empty)
    ws_knockout.cell(row=r, column=8, value="").alignment = align_center
    ws_knockout.cell(row=r, column=8).font = font_italic
    
    # Winner formula
    winner_formula = f'=IF(OR(E{r}<>"", F{r}<>""), IF(E{r}>F{r}, D{r}, IF(F{r}>E{r}, G{r}, H{r})), "")'
    c_win = ws_knockout.cell(row=r, column=9, value=winner_formula)
    c_win.alignment = align_center
    c_win.font = font_bold
    
    # Highlight final match winner cell differently
    if stage == "Final":
        c_win.fill = PatternFill(start_color="FFD700", end_color="FFD700", fill_type="solid") # Gold
    else:
        c_win.fill = fill_accent
        
    # Styles
    for col in range(2, 10):
        ws_knockout.cell(row=r, column=col).border = thin_border

# Section Dividers for readability
ws_knockout.cell(row=21, column=2, value="ROUND OF 16").font = font_section
ws_knockout.cell(row=30, column=2, value="QUARTER-FINALS").font = font_section
ws_knockout.cell(row=35, column=2, value="SEMI-FINALS").font = font_section
ws_knockout.cell(row=38, column=2, value="BRONZE FINAL").font = font_section
ws_knockout.cell(row=40, column=2, value="GOLD FINAL").font = font_section

# Column widths for knockouts
col_widths_ko = [4, 8, 12, 25, 10, 10, 25, 20, 25]
for idx, w in enumerate(col_widths_ko):
    ws_knockout.column_dimensions[get_column_letter(idx+1)].width = w

# Save the workbook
wb.save(excel_path)
print(f"Excel workbook successfully updated and saved to: {excel_path}")
