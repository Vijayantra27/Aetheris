from secrets import token_urlsafe


def generate_secret_key():
    """
    Generate a secure random secret key.
    """

    return token_urlsafe(32)