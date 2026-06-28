from pathlib import Path


def read_text_file(file_path: str) -> str:
    """
    Read a text file and return its contents.
    """
    path = Path(file_path)

    if not path.exists():
        raise FileNotFoundError(f"{file_path} not found.")

    return path.read_text(encoding="utf-8")