from pathlib import Path

PROMPT_DIR = Path("app/prompts")


def load_prompt(filename: str):

    with open(PROMPT_DIR / filename, "r", encoding="utf-8") as file:
        return file.read()