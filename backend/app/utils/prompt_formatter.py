def format_prompt(prompt: str, **kwargs) -> str:
    """
    Replace placeholders inside prompt.
    Example:
    {topic} -> Machine Learning
    """
    return prompt.format(**kwargs)