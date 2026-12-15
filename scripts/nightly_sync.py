"""Nightly: copy billy's public site (billy repo main) to abillygoat.com.

Fetches billy's origin/main, runs copy_billy_site.py from it, and if any file
changed, commits on main here and pushes. Nothing changed: does nothing.
Log: C:/Users/jason/abillygoat/.git/nightly_sync.log (last 200 runs kept).
Set up Dec 14 2026 (Lead Crucible, Jason: "you do it all").
"""
import datetime
import pathlib
import subprocess
import sys

HERE = pathlib.Path(__file__).resolve().parent.parent
BILLY = pathlib.Path("C:/Users/jason/economic_influence")
# Inside .git: never committed, and the copy (which rewrites .gitignore) never touches it.
LOG = HERE / ".git" / "nightly_sync.log"


def run(cmd, cwd):
    r = subprocess.run(cmd, cwd=cwd, capture_output=True, text=True,
                       encoding="utf-8", errors="replace", timeout=600)
    if r.returncode != 0:
        raise RuntimeError(f"{' '.join(cmd)} failed: {r.stderr.strip()[-400:]}")
    return r.stdout.strip()


def log(msg):
    lines = LOG.read_text(encoding="utf-8").splitlines() if LOG.exists() else []
    lines.append(f"{datetime.datetime.now():%Y-%m-%d %H:%M} {msg}")
    LOG.write_text("\n".join(lines[-200:]) + "\n", encoding="utf-8")


def main():
    try:
        if run(["git", "branch", "--show-current"], HERE) != "main":
            log("skipped: abillygoat checkout is not on main")
            return 0
        if run(["git", "status", "--porcelain"], HERE):
            log("skipped: abillygoat has unsaved changes")
            return 0
        run(["git", "pull", "--ff-only", "-q"], HERE)
        run(["git", "fetch", "-q", "origin", "main"], BILLY)
        ref = run(["git", "rev-parse", "--short", "origin/main"], BILLY)
        run([sys.executable, "scripts/copy_billy_site.py", str(BILLY), "--ref", "origin/main"], HERE)
        if not run(["git", "status", "--porcelain"], HERE):
            log(f"no change (billy main {ref})")
            return 0
        run(["git", "add", "-A"], HERE)
        run(["git", "commit", "-q", "-m", f"nightly copy from billy main {ref}"], HERE)
        run(["git", "push", "-q", "origin", "main"], HERE)
        log(f"copied and pushed (billy main {ref})")
        return 0
    except Exception as e:  # logged, never silent
        log(f"FAILED: {e}")
        return 1


if __name__ == "__main__":
    sys.exit(main())
