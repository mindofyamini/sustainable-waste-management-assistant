from flask import Blueprint, request, jsonify
from app.services.ai_service import AIService

scan_bp = Blueprint('scan', __name__)
ai_service = AIService()

@scan_bp.route('/scan', methods=['POST'])
def scan_waste():
    data = request.json
    if not data or 'item' not in data:
        return jsonify({"error": "No item provided in the request payload. Expected {'item': '...'}."}), 400
        
    item_name = data['item']
    
    try:
        result = ai_service.analyze_waste_item(item_name)
        return jsonify(result), 200
    except Exception as e:
        return jsonify({"error": str(e)}), 500
