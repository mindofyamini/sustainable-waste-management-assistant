const fs = require('fs');
const path = require('path');

const baseDir = path.join(__dirname, 'backend');

const files = {
    'requirements.txt': `Flask==3.0.0
Flask-Cors==4.0.0
python-dotenv==1.0.0
groq==0.4.2
firebase-admin==6.4.0
requests==2.31.0
`,

    '.env': `# API Keys
GROQ_API_KEY=your_groq_api_key_here
FLASK_ENV=development
FLASK_APP=run.py
`,

    'run.py': `from app import create_app

app = create_app()

if __name__ == '__main__':
    app.run(debug=True, host='0.0.0.0', port=5000)
`,

    'app/__init__.py': `from flask import Flask
from flask_cors import CORS
from app.config.settings import Config
from app.routes.scan_routes import scan_bp
from app.routes.history_routes import history_bp
from app.routes.analytics_routes import analytics_bp
from app.routes.centers_routes import centers_bp
from app.utils.errors import register_error_handlers

def create_app(config_class=Config):
    app = Flask(__name__)
    app.config.from_object(config_class)
    
    CORS(app)
    
    # Register Blueprints
    app.register_blueprint(scan_bp, url_prefix='/api')
    app.register_blueprint(history_bp, url_prefix='/api')
    app.register_blueprint(analytics_bp, url_prefix='/api')
    app.register_blueprint(centers_bp, url_prefix='/api')
    
    # Register Error Handlers
    register_error_handlers(app)
    
    return app
`,

    'app/config/__init__.py': "",
    'app/config/settings.py': `import os
from dotenv import load_dotenv

load_dotenv()

class Config:
    SECRET_KEY = os.environ.get('SECRET_KEY') or 'super-secret-key-for-dev'
    GROQ_API_KEY = os.environ.get('GROQ_API_KEY')
    FIREBASE_CREDENTIALS = os.environ.get('FIREBASE_CREDENTIALS_PATH')
`,

    'app/routes/__init__.py': "",
    
    'app/routes/scan_routes.py': `from flask import Blueprint, request, jsonify
from app.services.ai_service import AIService

scan_bp = Blueprint('scan', __name__)
ai_service = AIService()

@scan_bp.route('/scan', methods=['POST'])
def scan_waste():
    if 'image' not in request.files:
        return jsonify({"error": "No image provided"}), 400
        
    file = request.files['image']
    
    try:
        # In a real implementation, you would save/upload the file and pass the URL to AI
        result = ai_service.analyze_waste_image(file)
        return jsonify(result), 200
    except Exception as e:
        return jsonify({"error": str(e)}), 500
`,

    'app/routes/history_routes.py': `from flask import Blueprint, request, jsonify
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
    if not data:
        return jsonify({"error": "Invalid payload"}), 400
        
    try:
        record_id = db_service.add_history_record(data)
        return jsonify({"message": "Record added", "id": record_id}), 201
    except Exception as e:
        return jsonify({"error": str(e)}), 500
`,

    'app/routes/analytics_routes.py': `from flask import Blueprint, jsonify
from app.services.db_service import DBService

analytics_bp = Blueprint('analytics', __name__)
db_service = DBService()

@analytics_bp.route('/analytics', methods=['GET'])
def get_analytics():
    try:
        stats = db_service.get_global_analytics()
        return jsonify(stats), 200
    except Exception as e:
        return jsonify({"error": str(e)}), 500
`,

    'app/routes/centers_routes.py': `from flask import Blueprint, jsonify

centers_bp = Blueprint('centers', __name__)

@centers_bp.route('/collection-centers', methods=['GET'])
def get_collection_centers():
    # Mock data for collection centers (would usually come from DB or external API)
    centers = [
        {"id": 1, "lat": 40.7128, "lng": -74.0060, "name": "Downtown Recycling Center", "type": "All Recyclables"},
        {"id": 2, "lat": 40.7282, "lng": -73.9942, "name": "E-Waste Dropoff NY", "type": "Electronics"},
        {"id": 3, "lat": 40.7112, "lng": -73.9599, "name": "Green Organic Composting", "type": "Organic"},
    ]
    return jsonify({"centers": centers}), 200
`,

    'app/services/__init__.py': "",
    
    'app/services/ai_service.py': `import os
# from groq import Groq

class AIService:
    def __init__(self):
        self.api_key = os.environ.get("GROQ_API_KEY")
        # self.client = Groq(api_key=self.api_key) if self.api_key else None

    def analyze_waste_image(self, image_file):
        # Implementation using Groq API llama-3.3-70b-versatile
        # Example pseudo-code:
        # prompt = "Identify this waste item and give disposal instructions."
        # response = self.client.chat.completions.create(
        #     model="llama-3.3-70b-versatile",
        #     messages=[{"role": "user", "content": prompt}]
        # )
        
        # Mocking the response for now until API key is provided
        return {
            "itemName": "Detected Item (Mock)",
            "category": "Recyclable",
            "instructions": "Please place in the recycling bin.",
            "impact": "Reduces carbon footprint by 2kg."
        }
`,

    'app/services/db_service.py': `# import firebase_admin
# from firebase_admin import credentials, firestore

class DBService:
    def __init__(self):
        # Initialize Firebase App
        # cred = credentials.Certificate(os.environ.get('FIREBASE_CREDENTIALS'))
        # firebase_admin.initialize_app(cred)
        # self.db = firestore.client()
        pass

    def get_user_history(self, user_id):
        # return [doc.to_dict() for doc in self.db.collection('history').where('user_id', '==', user_id).stream()]
        return [
            {"id": "1", "item": "Plastic Bottle", "status": "Recyclable", "date": "2026-07-08"},
            {"id": "2", "item": "Banana Peel", "status": "Compostable", "date": "2026-07-07"}
        ]

    def add_history_record(self, data):
        # _, doc_ref = self.db.collection('history').add(data)
        # return doc_ref.id
        return "mock_id_123"

    def get_global_analytics(self):
        # Aggregate data from Firestore
        return {
            "total_items_scanned": 142,
            "accuracy_rate": 94,
            "energy_saved_kwh": 320
        }
`,

    'app/models/__init__.py': "",
    'app/models/schemas.py': `# Placeholder for Marshmallow or Pydantic schemas for data validation
class WasteRecordSchema:
    pass
`,

    'app/utils/__init__.py': "",
    'app/utils/helpers.py': `def format_response(data, status=200):
    return {"data": data, "status": status}
`,

    'app/utils/errors.py': `from flask import jsonify

def register_error_handlers(app):
    @app.errorhandler(404)
    def not_found_error(error):
        return jsonify({"error": "Resource not found"}), 404

    @app.errorhandler(500)
    def internal_error(error):
        return jsonify({"error": "Internal server error"}), 500
`
};

const ensureDirectoryExists = (filePath) => {
  const dirname = path.dirname(filePath);
  if (fs.existsSync(dirname)) {
    return true;
  }
  ensureDirectoryExists(dirname);
  fs.mkdirSync(dirname);
};

Object.entries(files).forEach(([filepath, content]) => {
  const fullPath = path.join(baseDir, filepath);
  ensureDirectoryExists(fullPath);
  fs.writeFileSync(fullPath, content.trim() + '\n');
  console.log('Created ' + filepath);
});
