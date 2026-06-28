def validate_topic(topic: str) -> bool:

    if not topic:
        return False

    if len(topic.strip()) < 2:
        return False

    return True