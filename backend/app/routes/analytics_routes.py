from flask import Blueprint, jsonify
from app.services.db_service import DBService

analytics_bp = Blueprint('analytics', __name__)
db_service = DBService()

@analytics_bp.route('/analytics', methods=['GET'])
def get_analytics():
    try:
        stats = db_service.get_analytics()
        return jsonify(stats), 200
    except Exception as e:
        return jsonify({"error": str(e)}), 500
