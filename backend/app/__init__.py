from flask import Flask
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
