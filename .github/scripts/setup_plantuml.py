"""Install the PlantUML jar used by MkDocs."""

import hashlib
import shutil
from pathlib import Path
from tempfile import NamedTemporaryFile
from urllib.request import urlopen


VERSION = "1.2026.10"
SHA256 = "71972b58fe9208a78bbed614c806042b8404ca5f24022581d986bd9a1cc9463e"
MAVEN_URL = "https://repo.maven.apache.org/maven2/net/sourceforge/plantuml/plantuml"


def digest(path):
    with path.open("rb") as file:
        return hashlib.file_digest(file, "sha256").hexdigest()


def install():
    jar = Path(__file__).resolve().parents[2] / ".cache/plantuml.jar"
    if jar.is_file() and digest(jar) == SHA256:
        return

    jar.parent.mkdir(exist_ok=True)
    with NamedTemporaryFile(dir=jar.parent, delete=False) as file:
        download = Path(file.name)
    try:
        url = f"{MAVEN_URL}/{VERSION}/plantuml-{VERSION}.jar"
        with urlopen(url, timeout=60) as response, download.open("wb") as file:
            shutil.copyfileobj(response, file)
        if digest(download) != SHA256:
            raise RuntimeError(f"PlantUML {VERSION} failed SHA256 verification")
        download.replace(jar)
    finally:
        download.unlink(missing_ok=True)


if __name__ == "__main__":
    install()
