from flask import Blueprint, request, jsonify
from app.services.db_service import DBService

history_bp = Blueprint('history', __name__)
db_service = DBService()

@history_bp.route('/history', methods=['GET'])
def get_history():
    user_id = request.args.get('user_id', 'anonymous')
    try:
        records = db_service.get_user_history(user_id)
        return jsonify({"history": records}), 200
    except Exception as e:
        return jsonify({"error": str(e)}), 500

@history_bp.route('/history', methods=['POST'])
def add_history():
    data = request.json
    if not data or 'user_id' not in data or 'scan_result' not in data:
        return jsonify({"error": "Invalid payload, must contain user_id and scan_result"}), 400
        
    try:
        record_id = db_service.add_scan_history(data['user_id'], data['scan_result'])
        return jsonify({"message": "Record added", "id": record_id}), 201
    except Exception as e:
        return jsonify({"error": str(e)}), 500
