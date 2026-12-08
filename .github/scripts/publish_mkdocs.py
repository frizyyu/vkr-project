"""Update one documentation deployment in the gh-pages branch."""

import argparse
import re
import shutil
import subprocess
import tempfile
import time
from pathlib import Path


PAGES_REF = "refs/heads/gh-pages"
PREVIEW_DIRECTORY = re.compile(r"![1-9][0-9]*")
RESERVED = {".git", ".github", ".nojekyll", "CNAME"}


def git(directory, *arguments, check=True):
    return subprocess.run(
        ["git", *arguments], cwd=directory, check=check, text=True,
        stdout=subprocess.PIPE,
    )


def remove(path):
    if path.is_dir() and not path.is_symlink():
        shutil.rmtree(path)
    else:
        path.unlink(missing_ok=True)


def update_files(pages, site, prefix, operation):
    if prefix:
        destination = pages / prefix
        remove(destination)
        if operation == "publish":
            shutil.copytree(site, destination)
    else:
        for path in pages.iterdir():
            if path.name not in RESERVED and not PREVIEW_DIRECTORY.fullmatch(path.name):
                remove(path)
        shutil.copytree(site, pages, dirs_exist_ok=True)
    (pages / ".nojekyll").touch()


def publish(remote, site, prefix, operation):
    if prefix and not PREVIEW_DIRECTORY.fullmatch(prefix):
        raise ValueError("Expected a preview directory of the form !123")
    if operation == "delete" and not prefix:
        raise ValueError("The main site cannot be deleted")
    if operation == "publish":
        if not (site / "index.html").is_file():
            raise ValueError("The documentation build is missing index.html")
        for path in site.iterdir():
            if path.name in RESERVED or PREVIEW_DIRECTORY.fullmatch(path.name):
                raise ValueError(f"Reserved site path: {path.name}")
        if any(path.is_symlink() for path in site.rglob("*")):
            raise ValueError("The documentation build contains symbolic links")

    # Concurrent PR builds may race on the branch tip. Retry against the new
    # tip so every commit preserves other previews and uses a normal push.
    for attempt in range(5):
        with tempfile.TemporaryDirectory(prefix="mkdocs-pages-") as directory:
            pages = Path(directory)
            git(pages, "init", "--initial-branch=gh-pages")
            git(pages, "remote", "add", "origin", remote)
            existing = git(pages, "ls-remote", "origin", PAGES_REF).stdout.strip()
            if existing:
                git(pages, "fetch", "--depth=1", "origin", PAGES_REF)
                git(pages, "checkout", "-B", "gh-pages", "FETCH_HEAD")
            elif operation == "delete":
                return

            update_files(pages, site, prefix, operation)
            git(pages, "add", "-A")
            changed = git(pages, "diff", "--cached", "--quiet", check=False)
            if changed.returncode == 0:
                return
            if changed.returncode != 1:
                changed.check_returncode()
            git(
                pages, "-c", "user.name=github-actions[bot]", "-c",
                "user.email=41898282+github-actions[bot]@users.noreply.github.com",
                "commit", "-m", f"{operation.capitalize()} documentation {prefix or 'main'}",
            )
            result = git(pages, "push", "origin", f"HEAD:{PAGES_REF}", check=False)
            if result.returncode == 0:
                return
            latest = git(pages, "ls-remote", "origin", PAGES_REF).stdout.strip()
            if latest == existing:
                result.check_returncode()
        time.sleep(attempt + 1)
    raise RuntimeError("The gh-pages branch changed during each publishing attempt")


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("remote")
    parser.add_argument("site", type=Path)
    parser.add_argument("prefix")
    parser.add_argument("operation", choices=("publish", "delete"))
    args = parser.parse_args()
    publish(args.remote, args.site.resolve(), args.prefix, args.operation)
