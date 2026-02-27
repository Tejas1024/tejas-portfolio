import httpx, re, logging
from app.core.config import settings
from app.core.resume import get_system_prompt

logger = logging.getLogger(__name__)

FREE_MODELS = [
    "stepfun/step-3.5-flash:free",
    "liquid/lfm-2.5-1.2b-instruct:free",
    "nvidia/nemotron-nano-9b-v2:free",
]
OPENROUTER_URL = "https://openrouter.ai/api/v1/chat/completions"

def _clean(text: str) -> str:
    return re.sub(r"<think>.*?</think>", "", text, flags=re.DOTALL).strip()

async def get_ai_response(message: str, history: list) -> tuple:
    if not settings.openrouter_api_key or "xxx" in settings.openrouter_api_key:
        return ("Hi! The AI assistant isn't configured yet. Add your OpenRouter API key to backend/.env", "none")

    messages = [{"role": "system", "content": get_system_prompt()}]
    messages.extend(history[-6:])
    messages.append({"role": "user", "content": message})

    headers = {
        "Authorization": f"Bearer {settings.openrouter_api_key}",
        "Content-Type": "application/json",
        "HTTP-Referer": "https://tejas-portfolio.dev",
        "X-Title": "Tejas Gowda Portfolio",
    }

    for model in FREE_MODELS:
        try:
            async with httpx.AsyncClient(timeout=30.0) as client:
                resp = await client.post(
                    OPENROUTER_URL,
                    json={"model": model, "messages": messages, "max_tokens": 400, "temperature": 0.7},
                    headers=headers,
                )
            if resp.status_code == 200:
                content = resp.json()["choices"][0]["message"]["content"]
                return _clean(content), model
            elif resp.status_code == 429:
                logger.warning(f"Rate limited on {model}, trying next...")
        except Exception as e:
            logger.error(f"Error on {model}: {e}")

    return "I'm having trouble connecting right now. Please try again in a moment!", "error"