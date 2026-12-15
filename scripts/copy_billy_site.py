"""Copy billy's public website from the billy repo's main branch into this repo.

abilli.app stays as it is (the apps use it for verified app links and sign-in).
This makes abillygoat.com serve the same public pages.

What it copies: only files a visitor can reach. It starts at the home page and
the standard public files, then follows every link, image, script, stylesheet
and font the pages use, and any file the site's scripts name. Notes (.md),
.sql and anything else no page reaches are left out.

What it changes in the copies: rel=canonical, og:url and og:image point at
abillygoat.com; any noindex tag is removed; sitemap.xml and robots.txt name
abillygoat.com. Links into the apps (b/, v/, n/, parley/) and the business
portal (business/, whose sign-in is set up for abilli.app) point at abilli.app.
Store links are left alone.

What it keeps here: CNAME, lil-i/, scripts/, .git.

Run:  python scripts/copy_billy_site.py [path to billy repo] [--ref origin/main]
"""
import re
import subprocess
import sys
from pathlib import Path, PurePosixPath

HERE = Path(__file__).resolve().parent.parent
KEEP = {"CNAME", "lil-i", "scripts", ".git", "README.md"}
SEEDS = ["index.html", "ideas.html", "404.html", "robots.txt", "sitemap.xml", "llms.txt",
         "favicon.ico", "favicon.png", "apple-touch-icon.png", "words.txt", ".nojekyll"]
PUBLIC_EXT = {".html", ".css", ".js", ".png", ".jpg", ".jpeg", ".svg", ".webp", ".gif",
              ".ico", ".txt", ".xml", ".json", ".woff", ".woff2", ".ttf", ".mp4", ".webm", ""}
# app-link paths stay on abilli.app only
# business/ signs people in and returns them to the page they came from; sign-in is set up for abilli.app,
# so those pages stay there and links to them point at abilli.app.
APP_ONLY = ("b/", "v/", "n/", "parley/", ".well-known/", "business/")
# Pages Jason has not made part of this site (Lead Crucible, Dec 14): not copied;
# links to them point at abilli.app so nothing breaks.
SKIP = ("freedom.html", "prosper.html")
OLD, NEW = "https://abilli.app", "https://abillygoat.com"


def git(repo, *args, binary=False):
    out = subprocess.run(["git", "-C", str(repo), *args], capture_output=True, check=True)
    return out.stdout if binary else out.stdout.decode("utf-8", "replace")


def main():
    args = [a for a in sys.argv[1:] if not a.startswith("--")]
    billy = Path(args[0]) if args else Path("C:/Users/jason/economic_influence")
    ref = sys.argv[sys.argv.index("--ref") + 1] if "--ref" in sys.argv else "origin/main"
    files = set(git(billy, "ls-tree", "-r", "--name-only", ref, "docs/").split("\n"))
    files = {f[5:] for f in files if f.startswith("docs/")}

    def exists(p):
        return p in files

    todo = [s for s in SEEDS if exists(s)]
    seen = set()
    ref_pat = re.compile(r'''(?:href|src|data-src|poster)\s*=\s*["']([^"'#?]+)''', re.I)
    srcset_pat = re.compile(r'''srcset\s*=\s*["']([^"']+)''', re.I)
    css_pat = re.compile(r'''url\(\s*["']?([^"')#?]+)''', re.I)
    str_pat = re.compile(r'''["'`]([\w./-]+\.(?:txt|json|js|css|png|jpg|jpeg|svg|webp|woff2?|html))["'`]''')

    while todo:
        p = todo.pop()
        if p in seen or not exists(p):
            continue
        seen.add(p)
        ext = PurePosixPath(p).suffix.lower()
        if ext not in {".html", ".css", ".js"}:
            continue
        text = git(billy, "show", f"{ref}:docs/{p}")
        found = ref_pat.findall(text) + css_pat.findall(text)
        for s in srcset_pat.findall(text):
            found += [x.strip().split(" ")[0] for x in s.split(",")]
        if ext == ".js":
            found += str_pat.findall(text)
        base = PurePosixPath(p).parent
        for link in found:
            link = link.strip()
            if not link or re.match(r"^[a-z]+:", link, re.I) or link.startswith("//"):
                continue
            if link.startswith("/"):
                target = PurePosixPath(link.lstrip("/"))
            else:
                target = base / link
            parts = []
            for part in target.parts:
                if part == "..":
                    if parts:
                        parts.pop()
                elif part != ".":
                    parts.append(part)
            t = "/".join(parts)
            if t.endswith("/") or (t and not PurePosixPath(t).suffix and exists(t + "/index.html")):
                t = t.rstrip("/") + "/index.html"
            if t.startswith(APP_ONLY) or t in SKIP:
                continue
            if exists(t) and PurePosixPath(t).suffix.lower() in PUBLIC_EXT:
                todo.append(t)

    # clear old copies (everything but KEEP), then write
    for item in HERE.iterdir():
        if item.name in KEEP:
            continue
        if item.is_dir():
            import shutil
            shutil.rmtree(item)
        else:
            item.unlink()
    for p in sorted(seen):
        data = git(billy, "show", f"{ref}:docs/{p}", binary=True)
        ext = PurePosixPath(p).suffix.lower()
        if ext == ".html":
            t = data.decode("utf-8")
            t = re.sub(r'<meta\s+name=["\']robots["\']\s+content=["\'][^"\']*noindex[^"\']*["\']\s*/?>\s*', "", t, flags=re.I)
            t = re.sub(r'(<link\s+rel=["\']canonical["\']\s+href=["\'])' + re.escape(OLD), r"\g<1>" + NEW, t, flags=re.I)
            t = re.sub(r'(<meta\s+property=["\']og:(?:url|image)["\']\s+content=["\'])' + re.escape(OLD), r"\g<1>" + NEW, t, flags=re.I)
            t = re.sub(r'("(?:url|logo|@id)":\s*")' + re.escape(OLD) + r'(/(?![bvn]/|parley/))', r"\g<1>" + NEW + r"\g<2>", t)
            t = re.sub(r'((?:href|src)=["\'])/?((?:' + "|".join(re.escape(a) for a in APP_ONLY + SKIP) + r')[^"\']*)', r"\g<1>" + OLD + r"/\g<2>", t)
            data = t.encode("utf-8")
        elif p in ("sitemap.xml", "robots.txt"):
            data = data.decode("utf-8").replace(OLD, NEW).encode("utf-8")
        out = HERE / p
        out.parent.mkdir(parents=True, exist_ok=True)
        out.write_bytes(data)
    print(f"copied {len(seen)} files from {ref}")
    for p in sorted(seen):
        print("  " + p)


if __name__ == "__main__":
    main()
