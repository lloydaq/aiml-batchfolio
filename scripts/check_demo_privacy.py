"""Fail if the public demo build contains anything from the real student records.

Usage: python scripts/check_demo_privacy.py frontend/out
Prints only counts and file names, never the matched values.
"""
import json
import re
import sys
from datetime import datetime
from pathlib import Path

repo = Path(__file__).resolve().parent.parent
site = Path(sys.argv[1])
records_file = repo / "backend" / "student_details.json"
records = json.loads(records_file.read_text(encoding="utf8")) if records_file.exists() else []

needles = {"4MT24AI", "4MT25AI", "MITE", "Mangalore", "Sunil Kumar", "ARTIFERA"}
for record in records:
    name = str(record.get("name", "")).strip()
    # Single short names can occur inside ordinary words; full names are what identify someone.
    if " " in name or len(name) >= 8:
        needles.add(name)
    if record.get("mobile"):
        needles.add(str(record["mobile"]))
    if record.get("usn"):
        needles.add(str(record["usn"]))
    if record.get("dob"):
        born = datetime.strptime(record["dob"], "%d/%m/%Y")
        needles.update({record["dob"], born.strftime("%Y-%m-%d"), born.strftime("%d%m%Y")})

pattern = re.compile("|".join(rf"(?<![A-Za-z0-9]){re.escape(n)}(?![a-z])" for n in sorted(needles, key=len, reverse=True)), re.IGNORECASE)
# MITE must match exactly: lower-case "mite" appears inside minified identifiers.
bad = []
photos = [p for p in site.rglob("*") if p.suffix.lower() in {".webp", ".jpg", ".jpeg", ".png"}]
for path in site.rglob("*"):
    if not path.is_file() or path.suffix.lower() not in {".html", ".js", ".txt", ".json", ".css", ".rsc", ".pdf", ".svg"}:
        continue
    hits = [m for m in pattern.findall(path.read_text(encoding="utf8", errors="ignore")) if not (m.lower() == "mite" and m != "MITE")]
    if hits:
        bad.append((path.relative_to(site).as_posix(), len(hits)))

for name, count in bad[:20]:
    print(f"real data in {name}: {count} match(es)")
for photo in photos:
    print(f"photo in demo: {photo.relative_to(site).as_posix()}")
if bad or photos or not records:
    sys.exit("Privacy check failed" if records else "Privacy check could not read the student records")
print(f"Privacy check passed: no match for {len(needles)} real values, no photos.")
