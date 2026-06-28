import uuid


def generate_id() -> str:
    """
    Generate a unique ID.
    """
    return str(uuid.uuid4())


def clean_text(text: str) -> str:
    """
    Remove unwanted spaces.
    """
    return text.strip()