#!/usr/bin/env python3
"""Check the question bank and lessons before publishing.

Usage:  python3 tools/validate.py          (from the repo root or anywhere)

It checks:
  * every question: unique id, known topic, 4 distinct options, valid answer index,
    an explanation, a why_wrong line for each wrong option and a lesson link that resolves;
  * numeric questions with a "check": the expression recomputes to the marked option only;
  * Python questions with a "run": the code really prints that output (or raises that error);
  * every topic lesson: each section has the required parts, every self-check has an answer,
    and internal links point at lessons and sections that exist;
  * guide.json: lesson files exist, and the simulation's per-topic counts add up to 40.

Exits with status 1 if anything fails. Standard library only.
"""
import json
import math
import re
import subprocess
import sys
from fractions import Fraction
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
CONTENT = ROOT / "content"
SIM_TOTAL = 40
SKIP_SECTIONS = {"introduction", "lesson-overview", "assignment", "knowledge-check",
                 "additional-resources", "sources"}
REQUIRED_PARTS = ["In 30 seconds", "Spot it", "Worked example", "Quick self-check"]

errors, warnings = [], []
err = errors.append
warn = warnings.append


def slug(s):
    return re.sub(r"(^-|-$)", "", re.sub(r"[^a-z0-9]+", "-", s.lower()))


def strip_md(s):
    """Heading text as the browser sees it (no markdown emphasis or code ticks)."""
    s = re.sub(r"`([^`]*)`", r"\1", s)
    s = re.sub(r"\*\*([^*]+)\*\*|\*([^*]+)\*", lambda m: m.group(1) or m.group(2), s)
    s = re.sub(r"\[([^\]]+)\]\([^)]*\)", r"\1", s)
    return s.strip()


def without_code(md):
    return re.sub(r"```.*?```", "", md, flags=re.S)


# ---------- guide and lessons ----------
guide = json.loads((CONTENT / "guide.json").read_text())
lessons = {l["id"]: l for l in guide["lessons"]}
anchors = {}            # lesson id -> set of h3 slugs
texts = {}
for lid, l in lessons.items():
    f = CONTENT / l["file"]
    if not f.exists():
        err(f"guide.json: {lid} points at missing file {l['file']}")
        continue
    md = f.read_text()
    texts[lid] = md
    anchors[lid] = {slug(strip_md(h)) for h in re.findall(r"^### (.+)$", without_code(md), re.M)}

topic_lessons = {l["topic"]: l for l in guide["lessons"] if l.get("topic")}
TOPICS = set(topic_lessons)

sim = sum(l.get("sim", 0) for l in guide["lessons"])
if sim != SIM_TOTAL:
    err(f"guide.json: simulation counts add up to {sim}, expected {SIM_TOTAL}")


def check_link(where, href):
    m = re.match(r"#/lessons/([a-z0-9-]+)(?:/([a-z0-9-]+))?$", href)
    if m:
        lid, anchor = m.groups()
        if lid not in lessons:
            err(f"{where}: link to unknown lesson {href}")
        elif anchor and anchor not in anchors.get(lid, set()):
            err(f"{where}: link to unknown section {href}")
    elif href.startswith("#/"):
        if not re.match(r"#/(quiz(/.*)?|formulas)?$", href):
            err(f"{where}: unknown route {href}")


for lid, md in texts.items():
    body = without_code(md)
    where = lessons[lid]["file"]
    for href in re.findall(r"\]\((#[^)\s]*)\)", body):
        if href.startswith("#/"):
            check_link(where, href)
        elif slug(href[1:]) != href[1:] or href[1:] not in anchors[lid]:
            err(f"{where}: in-page link {href} has no matching section")
    if not lessons[lid].get("topic"):
        continue
    # split into H3 sections and check each topic section
    parts = re.split(r"^### (.+)$", body, flags=re.M)
    for title, sec in zip(parts[1::2], parts[2::2]):
        if slug(strip_md(title)) in SKIP_SECTIONS:
            continue
        h4 = [strip_md(h) for h in re.findall(r"^#### (.+)$", sec, re.M)]
        for need in REQUIRED_PARTS:
            if need not in h4:
                err(f"{where} › {title}: missing '#### {need}'")
        if "Quick self-check" in h4:
            sc = sec.split("#### Quick self-check", 1)[1]
            asked = re.sub(r"<details.*?</details>", "", sc, flags=re.S)   # numbered steps inside answers don't count
            items = re.findall(r"^(?:\d+\. |\*\*Q\d+\.\*\*)", asked, re.M)
            answers = sc.count("<details")
            if not items:
                err(f"{where} › {title}: self-check has no questions")
            elif answers < len(items):
                err(f"{where} › {title}: {len(items)} self-check items but {answers} answers")
            if "*Exam level.*" not in sc:
                warn(f"{where} › {title}: no '*Exam level.*' self-check item")

# ---------- questions ----------
questions = json.loads((CONTENT / "questions.json").read_text())
seen = set()
PREFIX = re.compile(r"^[a-z]+-\d{3}$")


def close(a, b):
    """Options often show rounded values ("about 32.6%"), so allow 0.6% relative error."""
    return a is not None and b is not None and abs(a - b) <= 0.006 * max(abs(a), abs(b), 1e-9)


SAFE = {"math": math, "Fraction": Fraction, "comb": math.comb, "perm": math.perm,
        "factorial": math.factorial, "sqrt": math.sqrt, "pi": math.pi, "e": math.e,
        "exp": math.exp, "log": math.log, "log2": math.log2, "sin": math.sin, "cos": math.cos,
        "tan": math.tan, "abs": abs, "round": round, "sum": sum, "min": min, "max": max,
        "range": range, "len": len, "pow": pow, "any": any, "all": all,
        "int": int, "float": float, "zip": zip, "map": map, "sorted": sorted, "list": list}

ran = 0
for i, q in enumerate(questions):
    qid = q.get("id") or f"#{i}"
    w = f"questions.json {qid}"
    if not PREFIX.match(qid):
        err(f"{w}: id must look like 'la-001'")
    if qid in seen:
        err(f"{w}: duplicate id")
    seen.add(qid)
    if q.get("topic") not in TOPICS:
        err(f"{w}: unknown topic {q.get('topic')!r}")
    opts = q.get("options", [])
    if len(opts) != 4:
        err(f"{w}: has {len(opts)} options, expected 4")
    if len(set(map(str.strip, opts))) != len(opts):
        err(f"{w}: options are not distinct")
    a = q.get("answer")
    if not isinstance(a, int) or not 0 <= a < len(opts):
        err(f"{w}: answer index {a!r} is out of range")
        continue
    if not str(q.get("explain", "")).strip():
        err(f"{w}: missing explanation")
    ww = q.get("why_wrong")
    if ww is None:
        err(f"{w}: missing why_wrong")
    elif len(ww) != len(opts) or ww[a] is not None or any(not x for j, x in enumerate(ww) if j != a):
        err(f"{w}: why_wrong needs one line per option and null at the answer index")
    elif any(re.search(r"\b(option|answer) [A-D]\b|(?<![A-Za-z])\([A-D]\)", x) for x in ww if x):
        err(f"{w}: why_wrong mentions an option letter (options are shuffled)")
    link = q.get("lesson")
    if not link:
        err(f"{w}: missing lesson link")
    else:
        check_link(w, f"#/lessons/{link}")
        lid = link.split("/")[0]
        if lid in lessons and lessons[lid].get("topic") != q.get("topic"):
            warn(f"{w}: topic {q.get('topic')!r} links to lesson {lid}")

    chk = q.get("check")
    if chk:
        try:
            got = float(eval(chk["expr"], {"__builtins__": {}, **SAFE}))
        except Exception as e:  # noqa: BLE001
            err(f"{w}: check expression failed: {e}")
        else:
            vals = chk.get("values", [])
            if len(vals) != len(opts):
                err(f"{w}: check.values needs one value per option")
            elif not close(got, vals[a]):
                err(f"{w}: check computes {got:g}, but the marked option is {vals[a]}")
            elif any(close(got, v) for j, v in enumerate(vals) if j != a):
                err(f"{w}: check value {got:g} also matches another option")

    run = q.get("run")
    if run:
        if not q.get("code"):
            err(f"{w}: has 'run' but no code")
            continue
        ran += 1
        try:
            p = subprocess.run([sys.executable, "-I", "-c", q["code"]], capture_output=True,
                               text=True, timeout=10)
        except subprocess.TimeoutExpired:
            err(f"{w}: code timed out")
            continue
        if "error" in run:
            last = (p.stderr.strip().splitlines() or [""])[-1]
            if p.returncode == 0 or not last.startswith(run["error"]):
                err(f"{w}: expected {run['error']}, got {last or 'no error'}")
        elif p.returncode != 0:
            err(f"{w}: code raised {(p.stderr.strip().splitlines() or ['?'])[-1]}")
        elif p.stdout.rstrip() != run["stdout"].rstrip():
            err(f"{w}: code prints {p.stdout.rstrip()!r}, expected {run['stdout'].rstrip()!r}")

# enough questions for the simulation's per-topic draw
by_topic = {}
for q in questions:
    by_topic[q.get("topic")] = by_topic.get(q.get("topic"), 0) + 1
for t, l in topic_lessons.items():
    if by_topic.get(t, 0) < l.get("sim", 0):
        err(f"topic {t!r} has {by_topic.get(t, 0)} questions but the simulation draws {l['sim']}")

code_qs = [q for q in questions if q.get("code")]
unchecked = [q.get("id") for q in code_qs if not q.get("run") and q.get("topic") in ("Python", "DSA", "OOP, logic & CS")]

# ---------- report ----------
for m in warnings:
    print(f"warning: {m}")
for m in errors:
    print(f"error:   {m}")
print(f"\n{len(questions)} questions, {len(lessons)} lessons. Ran {ran} code questions; "
      f"{sum(1 for q in questions if q.get('check'))} numeric answers recomputed.")
if unchecked:
    print(f"Code questions without 'run' (pseudocode or not standalone, check by hand): {', '.join(unchecked)}")
print(f"{len(errors)} errors, {len(warnings)} warnings.")
sys.exit(1 if errors else 0)
