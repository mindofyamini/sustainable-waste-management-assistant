from flask import Blueprint, jsonify, request
from app.services.db_service import DBService

centers_bp = Blueprint('centers', __name__)
db_service = DBService()

@centers_bp.route('/collection-centers', methods=['GET'])
def get_collection_centers():
    try:
        centers = db_service.get_collection_centers()
        return jsonify({"centers": centers}), 200
    except Exception as e:
        return jsonify({"error": str(e)}), 500

@centers_bp.route('/collection-centers', methods=['POST'])
def add_collection_center():
    data = request.json
    if not data:
        return jsonify({"error": "Invalid payload"}), 400
        
    try:
        center_id = db_service.add_collection_center(data)
        return jsonify({"message": "Collection center added", "id": center_id}), 201
    except Exception as e:
        return jsonify({"error": str(e)}), 500
