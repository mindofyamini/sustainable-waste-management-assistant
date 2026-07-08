import os
import json
from groq import Groq

class AIService:
    def __init__(self):
        self.api_key = os.environ.get("GROQ_API_KEY")
        self.client = Groq(api_key=self.api_key) if self.api_key else None

    def analyze_waste_item(self, item_name):
        if not self.client:
            raise Exception("Groq API key is not configured.")

        prompt = f"""
You are an expert environmental scientist and sustainable waste management assistant.
The user will provide a waste item. You must analyze it and return ONLY a valid JSON object.
Do NOT wrap the JSON in markdown code blocks. Do NOT include any conversational text.

The JSON must exactly match this structure:
{{
  "name": "string (the standardized name of the item)",
  "category": "string (e.g., Recyclable, Compostable, E-Waste, Landfill, Hazardous)",
  "isRecyclable": boolean,
  "hazardLevel": "string (e.g., None, Low, Medium, High)",
  "disposalSteps": ["string", "string"],
  "recyclingSteps": ["string", "string"],
  "ecoSuggestion": "string",
  "warning": "string (optional, leave empty if none)"
}}

Waste item to analyze: {item_name}
"""
        try:
            response = self.client.chat.completions.create(
                model="llama-3.3-70b-versatile",
                messages=[{"role": "user", "content": prompt}],
                temperature=0.1,
                response_format={"type": "json_object"}
            )
            
            # Parse the JSON response
            raw_content = response.choices[0].message.content
            return json.loads(raw_content)
            
        except json.JSONDecodeError:
            raise Exception("The AI returned a malformed response that could not be parsed as JSON.")
        except Exception as e:
            raise Exception(f"Failed to communicate with Groq API: {str(e)}")
