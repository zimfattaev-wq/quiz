"""Кроссворды для TSUE QUIZ: генератор сетки, API и рейтинг.

Данные — crossword.json: [{"id", "title", "icon", "words": [[СЛОВО, подсказка], ...]}].
Сетка строится один раз при запуске (детерминированно), клиенту отдаются клетки,
номера и подсказки. Лучшие результаты хранятся в STATE["users"][uid]["cw"][id].
"""
import os
import json
import time
import random
import logging

import quiz_core as C
import quiz_web as W

log = logging.getLogger("quiz.cw")
HERE = os.path.dirname(os.path.abspath(__file__))
MAX = 16          # максимальный размер сетки по любой стороне
TRIES = 400       # попыток раскладки на кроссворд


def _norm(w):
    return w.upper().replace("Ё", "Е").replace(" ", "").replace("-", "")


def _layout(words, seed):
    """Жадная раскладка с пересечениями. Возвращает список (word, clue, r, c, dir)."""
    rnd = random.Random(seed)
    order = sorted(words, key=lambda x: -len(x[0]))
    first, rest = order[0], order[1:]
    rnd.shuffle(rest)
    rest.sort(key=lambda x: -len(x[0]) + rnd.random() * 6)   # в основном длинные первыми
    grid = {}
    placed = []

    def put(w, r, c, d):
        for i, ch in enumerate(w):
            grid[(r + (i if d else 0), c + (0 if d else i))] = ch

    def bounds(extra=()):
        cells = list(grid) + list(extra)
        rs = [p[0] for p in cells]
        cs = [p[1] for p in cells]
        return min(rs), max(rs), min(cs), max(cs)

    def fits(w, r, c, d):
        dr, dc = (1, 0) if d else (0, 1)
        # клетки до и после слова должны быть пусты
        if (r - dr, c - dc) in grid or (r + dr * len(w), c + dc * len(w)) in grid:
            return -1
        cross = 0
        cells = []
        for i, ch in enumerate(w):
            p = (r + dr * i, c + dc * i)
            cells.append(p)
            g = grid.get(p)
            if g is not None:
                if g != ch:
                    return -1
                # нельзя идти вдоль уже стоящего слова в том же направлении
                for (pw, pr, pc, pd) in placed:
                    if pd == d:
                        L = len(pw)
                        if (d and pc == p[1] and pr <= p[0] < pr + L) or (not d and pr == p[0] and pc <= p[1] < pc + L):
                            return -1
                cross += 1
            else:
                # соседи сбоку должны быть пусты
                a = (p[0] + dc, p[1] + dr)
                b = (p[0] - dc, p[1] - dr)
                if a in grid or b in grid:
                    return -1
        if not cross:
            return -1
        r0, r1, c0, c1 = bounds(cells)
        if r1 - r0 + 1 > MAX or c1 - c0 + 1 > MAX:
            return -1
        return cross

    put(first[0], 0, 0, 0)
    placed.append((first[0], 0, 0, 0))
    out = [(first[0], first[1], 0, 0, 0)]
    def _try(w, clue):
        best = None
        for (gr, gc), ch in list(grid.items()):
            for i, wc in enumerate(w):
                if wc != ch:
                    continue
                for d in (0, 1):
                    r, c = (gr - i, gc) if d else (gr, gc - i)
                    cr = fits(w, r, c, d)
                    if cr < 0:
                        continue
                    r0, r1, c0, c1 = bounds([(r + (k if d else 0), c + (0 if d else k)) for k in range(len(w))])
                    area = (r1 - r0 + 1) * (c1 - c0 + 1)
                    score = cr * 40 - area + rnd.random() * 8
                    if best is None or score > best[0]:
                        best = (score, r, c, d)
        if not best:
            return False
        _, r, c, d = best
        put(w, r, c, d)
        placed.append((w, r, c, d))
        out.append((w, clue, r, c, d))
        return True

    queue = list(rest)
    for _round in range(3):          # следующие круги — для слов, которым не нашлось места сразу
        left = [(w, cl) for w, cl in queue if not _try(w, cl)]
        if not left or len(left) == len(queue):
            break
        queue = left

    return out


def build(topic):
    if topic.get("fixed"):      # готовая раскладка (например, из присланного PDF) — как есть
        items = [dict(x, a=_norm(x["a"])) for x in topic["words"]]
        h = max(x["r"] + (len(x["a"]) if x["d"] == "down" else 1) for x in items)
        wd = max(x["c"] + (len(x["a"]) if x["d"] == "across" else 1) for x in items)
        items.sort(key=lambda x: (x["d"] != "across", x["n"]))
        return {"id": topic["id"], "title": topic["title"], "icon": topic.get("icon", "🧩"),
                "h": h, "w": wd, "words": items}
    words = []
    seen = set()
    for w, clue in topic["words"]:
        n = _norm(w)
        if n and n not in seen:
            seen.add(n)
            words.append((n, clue))
    best = None
    for s in range(TRIES):
        lay = _layout(words, f'{topic["id"]}-{s}')
        rs = [r + (len(w) - 1 if d else 0) for w, _, r, c, d in lay] + [r for _, _, r, _, _ in lay]
        cs = [c + (0 if d else len(w) - 1) for w, _, r, c, d in lay] + [c for _, _, _, c, _ in lay]
        h, wd = max(rs) - min(rs) + 1, max(cs) - min(cs) + 1
        # больше слов → лучше; затем ближе к квадрату и плотнее
        score = len(lay) * 1000 - h * wd - abs(h - wd) * 6
        if best is None or score > best[0]:
            best = (score, lay, min(rs), min(cs), h, wd)
        if len(lay) == len(words) and s > 120:
            break
    _, lay, r0, c0, h, wd = best
    lay = [(w, cl, r - r0, c - c0, d) for w, cl, r, c, d in lay]
    starts = sorted({(r, c) for _, _, r, c, _ in lay})
    num = {p: i + 1 for i, p in enumerate(starts)}
    items = [{"n": num[(r, c)], "a": w, "q": cl, "r": r, "c": c, "d": "down" if d else "across"}
             for w, cl, r, c, d in lay]
    items.sort(key=lambda x: (x["d"] != "across", x["n"]))
    missed = [w for w, _ in words if w not in {x["a"] for x in items}]
    if missed:
        log.warning("Кроссворд %s: не поместились слова %s", topic["id"], ", ".join(missed))
    return {"id": topic["id"], "title": topic["title"], "icon": topic.get("icon", "🧩"),
            "h": h, "w": wd, "words": items}


CW = []


def load():
    global CW
    try:
        with open(os.path.join(HERE, "crossword.json"), encoding="utf-8") as f:
            data = json.load(f)
    except Exception:
        log.exception("crossword.json не прочитан")
        data = []
    t = time.time()
    CW = [build(x) for x in data]
    log.info("Кроссворды: %d шт. за %.1f с (%s)", len(CW), time.time() - t,
             ", ".join(f'{c["id"]}:{len(c["words"])}сл {c["w"]}×{c["h"]}' for c in CW))


# ================== результаты ==================
def _name(uid):
    u = C.STATE["users"].get(uid, {})
    return u.get("name") or u.get("tg_name") or "—"


def top(cid, n=30):
    rows = []
    for uid, u in C.STATE["users"].items():
        r = (u.get("cw") or {}).get(cid)
        if r and r.get("sec"):
            rows.append({"uid": uid, "name": _name(uid), "av": u.get("avatar"),
                         "sec": r["sec"], "hints": r.get("hints", 0), "at": r.get("at", 0)})
    rows.sort(key=lambda x: (x["hints"], x["sec"], x["at"]))
    for i, x in enumerate(rows, 1):
        x["place"] = i
    return rows[:n], rows


def done(uid, body):
    cid = str(body.get("id", ""))
    if not any(c["id"] == cid for c in CW):
        return {"ok": False, "error": "no_cw"}
    try:
        sec = max(1, min(int(body.get("sec", 0)), 24 * 3600))
        hints = max(0, min(int(body.get("hints", 0)), 999))
    except (TypeError, ValueError):
        return {"ok": False, "error": "bad"}
    u = C.user(uid)
    mine = u.setdefault("cw", {})
    old = mine.get(cid)
    better = not old or (hints, sec) < (old.get("hints", 0), old.get("sec", 10 ** 9))
    if better:
        mine[cid] = {"sec": sec, "hints": hints, "at": int(time.time())}
    u.setdefault("cw_runs", {})[cid] = u.get("cw_runs", {}).get(cid, 0) + 1
    C.save()
    t, allr = top(cid)
    me = next((x for x in allr if x["uid"] == uid), None)
    return {"ok": True, "best": better, "me": me, "top": t, "total": len(allr)}


def mine(uid):
    u = C.STATE["users"].get(uid, {})
    return u.get("cw") or {}


# ================== API ==================
_prev_handle = W.handle


def handle(method, path, query, body, user):
    if path.startswith("/api/cw"):
        uid = str(user["id"]) if user else ""
        if path == "/api/cw":
            return {"ok": True, "items": CW, "mine": mine(uid)}
        if path == "/api/cwtop":
            t, allr = top(str(query.get("id", "")))
            me = next((x for x in allr if x["uid"] == uid), None)
            return {"ok": True, "top": t, "me": me, "total": len(allr)}
        if path == "/api/cwdone" and method == "POST" and uid:
            return done(uid, body)
    return _prev_handle(method, path, query, body, user)


W.handle = handle
load()

with open(os.path.join(HERE, "quiz_cw.js"), encoding="utf-8") as _f:
    W.ADMIN_JS = W.ADMIN_JS + "\n" + _f.read()
