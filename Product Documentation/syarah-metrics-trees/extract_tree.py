"""Extract the metric-tree nodes from company-tree.html into company-tree.csv.

The CSV becomes the source of truth for the diagram. Re-import it into
Lucidchart / Miro / Whimsical / draw.io after edits.
"""

from html import unescape
from pathlib import Path
import csv
import re

HERE = Path(__file__).parent
HTML_PATH = HERE / "company-tree.html"
CSV_PATH = HERE / "company-tree.csv"

TEAM_LABELS = {
    "shopping": "Shopping",
    "sales": "Sales",
    "financing": "Financing",
    "content": "Content",
    "purchasing": "Purchasing",
    "warehouse": "Warehouse",
    "workshop": "Workshop",
    "logistics": "Logistics",
    "operations": "Operations",
    "cs": "Customer Service",
    "returns-warranty": "Returns & Warranty",
    "marketing": "Marketing",
    "seo": "SEO",
    "accounting": "Accounting",
}


NODE_OPEN_RE = re.compile(
    r'<div class="node tier-(l\d)"\s+'
    r'data-id="([^"]+)"\s+'
    r'data-parents="([^"]*)"\s+'
    r'data-teams="([^"]*)">'
)
TITLE_RE = re.compile(r'<span class="node-title">([^<]+)</span>')
ICON_RE = re.compile(r'<span class="node-icon">([^<]+)</span>')
FORMULA_RE = re.compile(r'<div class="node-formula">([^<]+)</div>')
VALUE_RE = re.compile(r'<div class="node-value">([^<]+)</div>')


def parse_nodes(html: str):
    """Find each node-div opening tag, then read forward by depth-tracking
    until the matching closing </div>. Regex alone is too brittle because
    `<div class="node-formula"` would be confused with `<div class="node`.
    """
    rows = []
    for m in NODE_OPEN_RE.finditer(html):
        tier, node_id, parents, teams = m.groups()
        body, _end = _read_balanced_div(html, m.end())

        title = (TITLE_RE.search(body).group(1) if TITLE_RE.search(body) else "")
        icon = (ICON_RE.search(body).group(1) if ICON_RE.search(body) else "")
        formula = (FORMULA_RE.search(body).group(1) if FORMULA_RE.search(body) else "")
        value = (VALUE_RE.search(body).group(1) if VALUE_RE.search(body) else "")

        team_keys = teams.split() if teams else []
        team_names = [TEAM_LABELS.get(k, k) for k in team_keys]

        rows.append({
            "id": node_id,
            "name": unescape(title.strip()),
            "tier": tier.upper(),
            "icon": icon.strip(),
            "formula": unescape(formula.strip()),
            "value": unescape(value.strip()),
            "parents": ", ".join(parents.split()) if parents else "",
            "teams": ", ".join(team_names),
        })
    return rows


def _read_balanced_div(html: str, start: int):
    """Read forward from `start` (just after a <div ...> opening tag),
    tracking <div>/</div> depth, and return (inner_text, end_index_after_close).
    """
    depth = 1
    i = start
    open_re = re.compile(r"<div\b")
    close_re = re.compile(r"</div>")
    while i < len(html) and depth > 0:
        next_open = open_re.search(html, i)
        next_close = close_re.search(html, i)
        if next_close is None:
            raise ValueError("Unbalanced <div> in HTML")
        if next_open and next_open.start() < next_close.start():
            depth += 1
            i = next_open.end()
        else:
            depth -= 1
            if depth == 0:
                return html[start:next_close.start()], next_close.end()
            i = next_close.end()
    raise ValueError("Unbalanced <div> in HTML")


def main():
    html = HTML_PATH.read_text(encoding="utf-8")
    rows = parse_nodes(html)
    if not rows:
        raise SystemExit("No nodes found — check the regex against the HTML structure.")

    fieldnames = ["id", "name", "tier", "icon", "formula", "value", "parents", "teams"]
    with CSV_PATH.open("w", encoding="utf-8", newline="") as f:
        writer = csv.DictWriter(f, fieldnames=fieldnames)
        writer.writeheader()
        writer.writerows(rows)

    print(f"Extracted {len(rows)} nodes -> {CSV_PATH.relative_to(HERE.parent)}")
    by_tier = {}
    for r in rows:
        by_tier.setdefault(r["tier"], 0)
        by_tier[r["tier"]] += 1
    for tier in sorted(by_tier):
        print(f"  {tier}: {by_tier[tier]} nodes")


if __name__ == "__main__":
    main()
