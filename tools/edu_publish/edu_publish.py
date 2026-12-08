#!/usr/bin/env python3
"""edu_publish: prepare a finished video for Google Drive + Zernio (TikTok).

Claude runs this after every finished video, then performs the Drive and
Zernio steps through its connectors exactly as the generated plan says.
No API keys are used or stored here: Drive and Zernio are reached through
the signed-in connectors, and the Zernio upload URL is a one-hour presigned URL.

Commands
  prepare   check the video, build names + metadata + plan  (status DRAFT)
  put       upload a file to a Zernio presigned URL, with retries
  record    store Drive ids / Zernio post id / status in the ledger, log it
  show      print one ledger entry;  list  prints all entries

Ledger + activity log live in $EDU_PUBLISH_HOME (default:
/mnt/project-files/publish-system) so every thread shares them.
"""
import argparse, datetime as dt, hashlib, json, os, re, shutil, subprocess, sys, time, unicodedata

HERE = os.path.dirname(os.path.abspath(__file__))
HOME = os.environ.get("EDU_PUBLISH_HOME", "/mnt/project-files/publish-system")
REGISTRY = os.path.join(HERE, "registry.json")
# Drive uploads by file reference only work from /home/claude, not the shared mount
STAGING = os.environ.get("EDU_PUBLISH_STAGING", "/home/claude/edu_publish_staging")
STATES = ["DRAFT", "READY FOR APPROVAL", "APPROVED / SCHEDULED", "PUBLISHED", "FAILED", "RETRY REQUIRED", "REVIEW REQUIRED"]
TZ = dt.timezone(dt.timedelta(hours=8))  # Malaysia time
CAPTION_MAX = 2200  # TikTok caption limit (characters)


def now():
    return dt.datetime.now(TZ).strftime("%Y-%m-%d %H:%M:%S %z")


def load(path, default):
    try:
        with open(path) as f:
            return json.load(f)
    except FileNotFoundError:
        return default


def save(path, data):
    os.makedirs(os.path.dirname(path), exist_ok=True)
    tmp = path + ".tmp"
    with open(tmp, "w") as f:
        json.dump(data, f, indent=1, ensure_ascii=False)
    os.replace(tmp, path)


def log(msg):
    os.makedirs(HOME, exist_ok=True)
    with open(os.path.join(HOME, "ACTIVITY_LOG.md"), "a") as f:
        f.write(f"- {now()} | {msg}\n")


def ledger_path():
    return os.path.join(HOME, "ledger.json")


def slug(text):
    t = unicodedata.normalize("NFKD", text).encode("ascii", "ignore").decode()
    t = re.sub(r"[^A-Za-z0-9]+", "_", t).strip("_").upper()
    return t[:40].rstrip("_") or "TANPA_TAJUK"


def sha256(path):
    h = hashlib.sha256()
    with open(path, "rb") as f:
        for b in iter(lambda: f.read(1 << 20), b""):
            h.update(b)
    return h.hexdigest()


def probe(path):
    out = subprocess.run(["ffprobe", "-v", "error", "-show_entries",
                          "format=duration:stream=codec_type,codec_name,width,height",
                          "-of", "json", path], capture_output=True, text=True, check=True).stdout
    d = json.loads(out)
    v = next((s for s in d["streams"] if s.get("codec_type") == "video"), None)
    a = next((s for s in d["streams"] if s.get("codec_type") == "audio"), None)
    return {"duration": float(d["format"]["duration"]), "width": v and v["width"], "height": v and v["height"],
            "vcodec": v and v["codec_name"], "acodec": a and a["codec_name"]}


def moov_first(path):
    """True when the moov atom comes before mdat (fast start)."""
    with open(path, "rb") as f:
        pos = 0
        size = os.path.getsize(path)
        while pos < size:
            f.seek(pos)
            hdr = f.read(16)
            if len(hdr) < 8:
                return False
            n = int.from_bytes(hdr[:4], "big")
            kind = hdr[4:8]
            if n == 1:
                n = int.from_bytes(hdr[8:16], "big")
            if kind == b"moov":
                return True
            if kind == b"mdat":
                return False
            if n < 8:
                return False
            pos += n
    return False


def resolve(reg, brand, tingkatan, bab):
    """Return (brand_info, tingkatan_info, bab_info, problems)."""
    problems = []
    b = reg["brands"].get((brand or "").upper())
    if not b:
        return None, None, None, [f"jenama '{brand}' tidak dikenali (TS/RM/SB)"]
    t = b["tingkatan"].get(str(tingkatan)) if tingkatan else None
    if not t:
        problems.append(f"Tingkatan '{tingkatan}' tidak sah")
        return b, None, None, problems
    c = t["bab"].get(str(int(bab))) if bab else None
    if not c:
        problems.append(f"Bab '{bab}' tiada dalam Tingkatan {tingkatan} {b['subject']}")
    return b, t, c, problems


def cmd_prepare(a):
    reg = load(REGISTRY, None)
    ledger = load(ledger_path(), {"entries": {}})
    problems = []
    if not os.path.isfile(a.video):
        sys.exit(f"video not found: {a.video}")
    b, t, c, p = resolve(reg, a.brand, a.tingkatan, a.bab)
    problems += p
    if a.unsure:
        problems.append("ditanda tidak pasti oleh pengeluar: " + a.unsure)

    info = probe(a.video)
    w, h = info["width"], info["height"]
    if not w or not h:
        problems.append("tiada strim video")
    aspect = f"{w}x{h} ({'9:16' if w and abs(w / h - 9 / 16) < 0.01 else 'BUKAN 9:16'})"
    checks = []
    if w and abs(w / h - 9 / 16) >= 0.01:
        problems.append(f"nisbah aspek {w}x{h} bukan 9:16 (TikTok)")
    if w and (w > 1080 or h > 1920):
        checks.append("resolusi > 1080x1920: draf TikTok mungkin gagal")
    if not (3 <= info["duration"] <= 600):
        problems.append(f"tempoh {info['duration']:.1f}s di luar 3 s-10 min (TikTok)")

    caption = open(a.caption_file).read().strip() if a.caption_file else (a.caption or "").strip()
    tags = [x if x.startswith("#") else "#" + x for x in re.split(r"[\s,]+", a.hashtags or "") if x.strip("#")]
    full_caption = (caption + ("\n\n" + " ".join(tags) if tags else "")).strip()
    if not caption:
        problems.append("tiada kapsyen TikTok")
    if len(full_caption) > CAPTION_MAX:
        problems.append(f"kapsyen {len(full_caption)} aksara > {CAPTION_MAX}")
    if not a.thumbnail or not os.path.isfile(a.thumbnail):
        problems.append("tiada thumbnail")

    digest = sha256(a.video)
    for key, e in ledger["entries"].items():
        if e.get("sha256") == digest:
            sys.exit(f"DUPLICATE: this exact video is already in the ledger as {key} "
                     f"(status {e.get('status')}). Nothing prepared. Use 'show {key}'.")

    review = bool(problems)
    br = (a.brand or "XX").upper()
    if c:
        base = f"{br}_T{a.tingkatan}_BAB{int(a.bab):02d}_EP{int(a.episode):02d}_{slug(a.topic)}"
    else:
        base = f"{br}_T{a.tingkatan or 'X'}_BAB{(a.bab or 'XX')}_EP{(a.episode or 'XX')}_{slug(a.topic or 'TANPA_TAJUK')}"
    # never overwrite: bump version if the name is taken by a different file
    taken = {e["base"] for e in ledger["entries"].values()} | set(a.existing or [])
    version, key = 1, base
    while key in taken:
        version += 1
        key = f"{base}_V{version}"
    vtype = slug(a.type or "VIDEO")

    stage = os.path.join(a.out or STAGING, key)
    os.makedirs(stage, exist_ok=True)
    names = {"video": f"{key}_{vtype}.mp4", "thumbnail": f"{key}_THUMBNAIL.png", "metadata": f"{key}_METADATA.md"}
    vid_out = os.path.join(stage, names["video"])
    if moov_first(a.video):
        shutil.copyfile(a.video, vid_out)
        checks.append("fast start: OK")
    else:
        subprocess.run(["ffmpeg", "-y", "-v", "error", "-i", a.video, "-c", "copy", "-movflags", "+faststart", vid_out], check=True)
        checks.append("fast start: dibetulkan (remux, kandungan sama)")
    thumb_out = os.path.join(stage, names["thumbnail"])
    if a.thumbnail and os.path.isfile(a.thumbnail):
        subprocess.run(["ffmpeg", "-y", "-v", "error", "-i", a.thumbnail, "-vf",
                        "scale=1080:1920:force_original_aspect_ratio=decrease,pad=1080:1920:(ow-iw)/2:(oh-ih)/2",
                        "-frames:v", "1", thumb_out], check=True)

    status = "REVIEW REQUIRED" if review else "DRAFT"
    entry = {
        "key": key, "base": base, "version": version, "status": status, "sha256": digest,
        "brand": br, "brand_name": b and b["name"], "subject": b and b["subject"],
        "tingkatan": a.tingkatan, "bab": a.bab and int(a.bab), "chapter_title": c and c["title"],
        "episode": a.episode and int(a.episode), "topic": a.topic, "video_type": vtype,
        "title": a.title or a.topic, "caption": caption, "hashtags": tags, "full_caption": full_caption,
        "aspect": aspect, "duration_s": round(info["duration"], 2), "codec": f"{info['vcodec']}/{info['acodec']}",
        "created": now(), "source_video": os.path.abspath(a.video), "staging": stage, "files": names,
        "drive_folder_id": (c["folder_id"] if (c and not review) else reg["review_folder_id"]),
        "drive_folder_path": ("EDUCATIONAL CONTENT/" + b["drive_name"] + f"/TINGKATAN {a.tingkatan}/BAB {int(a.bab):02d} - {c['title']}")
                             if (c and not review) else "EDUCATIONAL CONTENT/REVIEW REQUIRED",
        "tiktok_account": b and b["tiktok_username"], "zernio_account_id": b and b["zernio_account_id"],
        "problems": problems, "checks": checks, "drive_file_ids": {}, "zernio_post_id": None,
        "scheduled_for": a.schedule, "tiktok_url": None, "history": [[now(), status]],
    }
    if not review and not entry["zernio_account_id"]:
        entry["checks"].append(f"akaun TikTok {b['name']} belum disambung ke Zernio: Drive sahaja, Zernio ditangguh")
    write_metadata(entry)
    ledger["entries"][key] = entry
    save(ledger_path(), ledger)
    log(f"{key} | prepare | {status} | {entry['drive_folder_path']}" + (f" | masalah: {'; '.join(problems)}" if problems else ""))
    print(json.dumps(plan(entry), indent=1, ensure_ascii=False))


def write_metadata(e):
    path = os.path.join(e["staging"], e["files"]["metadata"])
    rows = [("Brand", e["brand_name"]), ("Subject", e["subject"]), ("Tingkatan", e["tingkatan"]),
            ("Bab", e["bab"]), ("Chapter title", e["chapter_title"]), ("Episode number", e["episode"]),
            ("Video title", e["title"]), ("Video type", e["video_type"]), ("Video aspect ratio", e["aspect"]),
            ("Video duration", f"{e['duration_s']} s"), ("Creation date", e["created"]),
            ("Publishing status", e["status"]), ("Target TikTok account", e["tiktok_account"] or "BELUM DISAMBUNG"),
            ("Scheduled for", e.get("scheduled_for") or "-"), ("Zernio publishing ID", e.get("zernio_post_id") or "-"),
            ("TikTok post URL", e.get("tiktok_url") or "-"), ("Drive folder", e["drive_folder_path"]),
            ("SHA-256 (video)", e["sha256"])]
    md = [f"# {e['key']}", "", "| Field | Value |", "|---|---|"]
    md += [f"| {k} | {'' if v is None else str(v).replace('|', '/')} |" for k, v in rows]
    md += ["", "## TikTok caption", "", e["caption"] or "-", "", "## Hashtags", "", " ".join(e["hashtags"]) or "-", ""]
    if e["problems"]:
        md += ["## REVIEW REQUIRED", ""] + [f"- {p}" for p in e["problems"]] + [""]
    md += ["## Checks", ""] + [f"- {x}" for x in e["checks"]] + ["", "## Status history", ""]
    md += [f"- {t}: {s}" for t, s in e["history"]] + [""]
    md += ["_Live status after upload is also written to this file's Drive description._", ""]
    with open(path, "w") as f:
        f.write("\n".join(md))
    return path


def plan(e):
    st = e["staging"]
    return {
        "key": e["key"], "status": e["status"], "problems": e["problems"], "checks": e["checks"],
        "drive": {"parentId": e["drive_folder_id"], "path": e["drive_folder_path"], "uploads": [
            {"title": e["files"][k], "local": os.path.join(st, e["files"][k]), "contentMimeType": m,
             "disableConversionToGoogleType": True}
            for k, m in (("video", "video/mp4"), ("thumbnail", "image/png"), ("metadata", "text/markdown"))]},
        "zernio": None if (e["problems"] or not e["zernio_account_id"]) else {
            "account_id": e["zernio_account_id"], "tiktok_account": e["tiktok_account"],
            "external_id": e["key"], "idempotency_key": "edu-" + e["sha256"][:32],
            "content": e["full_caption"], "requires_approval": True,
            "scheduled_for": e.get("scheduled_for") or "SET A FUTURE TIME (ISO, +08:00)",
            "timezone": "Asia/Kuala_Lumpur"},
    }


def cmd_put(a):
    for attempt in range(1, 5):
        r = subprocess.run(["curl", "-sS", "-m", "900", "-T", a.file, "-H", f"Content-Type: {a.content_type}",
                            a.url, "-w", "%{http_code}", "-o", "/dev/null"], capture_output=True, text=True)
        code = r.stdout.strip()
        if code == "200":
            print("OK 200")
            return
        print(f"attempt {attempt}: HTTP {code} {r.stderr.strip()}", file=sys.stderr)
        time.sleep(5 * attempt)
    log(f"{os.path.basename(a.file)} | zernio upload | FAILED after 4 attempts")
    sys.exit(1)


def cmd_record(a):
    ledger = load(ledger_path(), {"entries": {}})
    e = ledger["entries"].get(a.key) or sys.exit(f"unknown key {a.key}")
    if a.status:
        if a.status not in STATES:
            sys.exit(f"status must be one of {STATES}")
        e["status"] = a.status
        e["history"].append([now(), a.status + (f" ({a.note})" if a.note else "")])
    for kv in a.drive or []:
        k, v = kv.split("=", 1)
        e["drive_file_ids"][k] = v
    for field in ("zernio_post_id", "tiktok_url", "scheduled_for"):
        v = getattr(a, field)
        if v:
            e[field] = v
    if e.get("staging") and os.path.isdir(e["staging"]):
        write_metadata(e)
    save(ledger_path(), ledger)
    log(f"{a.key} | record | {e['status']}" + (f" | {a.note}" if a.note else ""))
    print(drive_description(e))


def drive_description(e):
    return (f"STATUS: {e['status']} | Zernio: {e.get('zernio_post_id') or '-'} | "
            f"Jadual: {e.get('scheduled_for') or '-'} | TikTok: {e.get('tiktok_url') or '-'} | "
            f"Akaun: {e.get('tiktok_account') or '-'} | Dikemas kini: {now()}")


def cmd_show(a):
    e = load(ledger_path(), {"entries": {}})["entries"].get(a.key) or sys.exit("unknown key")
    print(json.dumps(e, indent=1, ensure_ascii=False))


def cmd_list(a):
    for k, e in sorted(load(ledger_path(), {"entries": {}})["entries"].items()):
        print(f"{e['status']:<22} {k}  {e.get('zernio_post_id') or ''} {e.get('tiktok_url') or ''}")


def main():
    p = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    s = p.add_subparsers(dest="cmd", required=True)
    q = s.add_parser("prepare")
    q.add_argument("--brand", required=True, help="TS, RM or SB")
    q.add_argument("--tingkatan", required=True)
    q.add_argument("--bab", required=True)
    q.add_argument("--episode", required=True)
    q.add_argument("--topic", required=True, help="short topic, becomes part of the filename")
    q.add_argument("--title", help="video title (defaults to topic)")
    q.add_argument("--type", default="VIDEO")
    q.add_argument("--video", required=True)
    q.add_argument("--thumbnail")
    q.add_argument("--caption")
    q.add_argument("--caption-file")
    q.add_argument("--hashtags", default="")
    q.add_argument("--schedule", help="ISO time with +08:00, e.g. 2026-12-10T20:00:00+08:00")
    q.add_argument("--unsure", help="reason the subject/form/chapter is not certain -> REVIEW REQUIRED")
    q.add_argument("--existing", nargs="*", help="base names already in the Drive folder (from a Drive search)")
    q.add_argument("--out")
    q.set_defaults(f=cmd_prepare)
    q = s.add_parser("put")
    q.add_argument("url"); q.add_argument("file"); q.add_argument("content_type")
    q.set_defaults(f=cmd_put)
    q = s.add_parser("record")
    q.add_argument("key")
    q.add_argument("--status")
    q.add_argument("--note")
    q.add_argument("--drive", nargs="*", help="video=<id> thumbnail=<id> metadata=<id>")
    q.add_argument("--zernio-post-id", dest="zernio_post_id")
    q.add_argument("--tiktok-url", dest="tiktok_url")
    q.add_argument("--scheduled-for", dest="scheduled_for")
    q.set_defaults(f=cmd_record)
    q = s.add_parser("show"); q.add_argument("key"); q.set_defaults(f=cmd_show)
    q = s.add_parser("list"); q.set_defaults(f=cmd_list)
    a = p.parse_args()
    a.f(a)


if __name__ == "__main__":
    main()
