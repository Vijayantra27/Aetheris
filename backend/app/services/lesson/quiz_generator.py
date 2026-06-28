from app.services.ai.prompt_loader import load_prompt
from app.services.ai.llm_service import generate_response


def generate_quiz(topic: str):

    prompt = load_prompt("quiz.txt")

    prompt = prompt.replace("{topic}", topic)

    return generate_response(prompt)