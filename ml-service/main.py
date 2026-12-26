
from fastapi import FastAPI, HTTPException
from pydantic import BaseModel, Field
from typing import List
from sklearn.ensemble import RandomForestClassifier
import numpy as np
import httpx
import json
import logging

logging.basicConfig(level=logging.INFO)
logger = logging.getLogger("decision-helper")

app = FastAPI(
    title="Decision Helper AI Service",
    description="AI-powered decision exploration and analysis",
    version="2.0.1"
)

# Use IPv4 explicitly to avoid localhost resolution issues on Windows.
OLLAMA_URL = "http://127.0.0.1:11434/api/generate"
OLLAMA_MODEL = "qwen2.5:1.5b"

# Experimental ML model. Uses synthetic demonstration data only.
X = np.array([
    [8, 8, 7], [7, 9, 8], [3, 4, 5],
    [4, 3, 4], [9, 7, 8], [2, 3, 2],
    [8, 9, 9], [3, 5, 3], [6, 7, 8],
    [4, 4, 5], [9, 9, 7], [2, 2, 3]
])

y = np.array([1, 1, 0, 0, 1, 0, 1, 0, 1, 0, 1, 0])

model = RandomForestClassifier(
    n_estimators=100,
    random_state=42
)
model.fit(X, y)


class PredictionRequest(BaseModel):
    cost: float = Field(ge=0, le=10)
    quality: float = Field(ge=0, le=10)
    feasibility: float = Field(ge=0, le=10)


class PossibilityRequest(BaseModel):
    situation: str = Field(min_length=10, max_length=2000)
    existing_options: List[str] = Field(
        default_factory=list,
        max_length=10
    )
    goals: str = Field(default="", max_length=1000)
    constraints: str = Field(default="", max_length=1000)


@app.get("/")
def home():
    return {
        "message": "Decision Helper AI Service is running"
    }


@app.get("/health")
def health():
    return {"status": "healthy"}


@app.get("/health/ollama")
async def ollama_health():
    try:
        async with httpx.AsyncClient(timeout=10.0) as client:
            response = await client.get(
                "http://127.0.0.1:11434/api/tags"
            )
            response.raise_for_status()

            models = response.json().get("models", [])
            available = any(
                item.get("name", "").split(":")[0]
                == OLLAMA_MODEL.split(":")[0]
                and item.get("name") == OLLAMA_MODEL
                for item in models
            )

            return {
                "status": "connected",
                "model": OLLAMA_MODEL,
                "model_available": available
            }

    except httpx.ConnectError:
        raise HTTPException(
            status_code=503,
            detail="Cannot connect to Ollama at 127.0.0.1:11434."
        )

    except httpx.HTTPError as exc:
        logger.exception("Ollama health check failed")
        raise HTTPException(
            status_code=502,
            detail="Ollama health check failed."
        )


@app.post("/predict")
def predict(request: PredictionRequest):
    features = np.array([[
        request.cost,
        request.quality,
        request.feasibility
    ]])

    prediction = int(model.predict(features)[0])
    probabilities = model.predict_proba(features)[0]

    return {
        "prediction": (
            "Favorable demo pattern"
            if prediction == 1
            else "Unfavorable demo pattern"
        ),
        "class": prediction,
        "confidence": round(
            float(max(probabilities)) * 100, 2
        ),
        "model": "Random Forest Classifier",
        "dataNote": (
            "Experimental model trained on synthetic "
            "demonstration data. Not validated for real decisions."
        )
    }


@app.post("/possibilities/generate")
async def generate_possibilities(request: PossibilityRequest):

    options_text = (
        ", ".join(request.existing_options)
        if request.existing_options
        else "The user has not provided any options."
    )

    prompt = f"""
You are Decision Helper, an impartial AI decision guide.

Understand the user's situation and suggest realistic possibilities.

USER SITUATION:
{request.situation}

EXISTING OPTIONS:
{options_text}

USER GOALS:
{request.goals or "Not specified"}

USER CONSTRAINTS:
{request.constraints or "Not specified"}

Instructions:
1. Suggest 4 to 6 distinct possibilities.
2. Include existing options when relevant.
3. Generate alternatives the user may not have considered.
4. Include a hybrid option when realistic.
5. Explain each option simply.
6. Include advantages, disadvantages, requirements and risks.
7. Do not invent facts or guarantee outcomes.
8. Identify assumptions and uncertainties.
9. Never make the final decision for the user.

Return ONLY valid JSON in this structure:

{{
  "understanding": "Understanding of the situation",
  "possibilities": [
    {{
      "name": "Option name",
      "description": "What this option means",
      "reason": "Why consider it",
      "advantages": ["Advantage 1"],
      "disadvantages": ["Disadvantage 1"],
      "requirements": ["Requirement 1"],
      "risks": ["Risk 1"]
    }}
  ],
  "additional_thoughts": ["Useful consideration"],
  "questions_to_consider": ["Question for the user"],
  "uncertainties": ["Information to verify"]
}}
"""

    payload = {
        "model": OLLAMA_MODEL,
        "prompt": prompt,
        "stream": False,
        "format": "json"
    }

    try:
        async with httpx.AsyncClient(timeout=180.0) as client:
            response = await client.post(
                OLLAMA_URL,
                json=payload
            )
            response.raise_for_status()
            result = response.json()

        generated_text = result.get("response", "")

        if not generated_text:
            raise ValueError("Ollama returned an empty response")

        data = json.loads(generated_text)

        if not isinstance(data, dict):
            raise ValueError("AI response must be a JSON object")

        if not isinstance(data.get("possibilities"), list):
            raise ValueError("Missing possibilities list")

        return {
            "success": True,
            "model": OLLAMA_MODEL,
            "data": data,
            "notice": (
                "AI-generated suggestions are possibilities "
                "to explore, not guaranteed outcomes."
            )
        }

    except httpx.ConnectError as exc:
        logger.exception("Cannot connect to Ollama")
        raise HTTPException(
            status_code=503,
            detail="Cannot connect to Ollama. Check that it is running."
        )

    except httpx.TimeoutException:
        logger.exception("Ollama request timed out")
        raise HTTPException(
            status_code=504,
            detail="AI response timed out. Please try again."
        )

    except httpx.HTTPStatusError:
        logger.exception("Ollama returned an HTTP error")
        raise HTTPException(
            status_code=502,
            detail="Ollama returned an unsuccessful response."
        )

    except (ValueError, json.JSONDecodeError):
        logger.exception("Invalid AI response")
        raise HTTPException(
            status_code=502,
            detail="AI returned an invalid response. Please try again."
        )

    except httpx.HTTPError:
        logger.exception("Unexpected HTTP communication error")
        raise HTTPException(
            status_code=502,
            detail="Communication with Ollama failed."
        )
