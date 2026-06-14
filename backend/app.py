import os
from flask import Flask, jsonify
from flask_cors import CORS
from flask_jwt_extended import JWTManager
from dotenv import load_dotenv

# Load environment variables
load_dotenv()

def create_app():
    app = Flask(__name__)
    
    # Configuration settings
    app.config["SECRET_KEY"] = os.getenv("SECRET_KEY", "linksphere-super-secret-key-1337")
    app.config["JWT_SECRET_KEY"] = os.getenv("JWT_SECRET_KEY", "jwt-linksphere-token-security-key")
    app.config["MONGO_URI"] = os.getenv("MONGO_URI", "mongodb://localhost:27017/linksphere")
    
    # Initialize extensions
    CORS(app, resources={r"/api/*": {"origins": "*"}})
    jwt = JWTManager(app)
    
    # Register JWT callbacks
    @jwt.expired_token_loader
    def expired_token_callback(jwt_header, jwt_payload):
        return jsonify({"msg": "Token has expired", "error": "token_expired"}), 401

    @jwt.invalid_token_loader
    def invalid_token_callback(error):
        return jsonify({"msg": "Signature verification failed", "error": "invalid_token"}), 401

    @jwt.unauthorized_loader
    def missing_token_callback(error):
        return jsonify({"msg": "Request does not contain an access token", "error": "authorization_required"}), 401

    # Import and register blueprints
    from backend.auth.routes import auth_bp
    from backend.links.routes import links_bp
    from backend.analytics.routes import analytics_bp
    from backend.ai.routes import ai_bp
    from backend.qr.routes import qr_bp
    from backend.journeys.routes import journeys_bp
    from backend.health.routes import health_bp
    from backend.api_keys.routes import keys_bp

    app.register_blueprint(auth_bp, url_prefix="/api/auth")
    app.register_blueprint(links_bp, url_prefix="/api/links")
    app.register_blueprint(analytics_bp, url_prefix="/api/analytics")
    app.register_blueprint(ai_bp, url_prefix="/api/ai")
    app.register_blueprint(qr_bp, url_prefix="/api/qr")
    app.register_blueprint(journeys_bp, url_prefix="/api/journeys")
    app.register_blueprint(health_bp, url_prefix="/api/health")
    app.register_blueprint(keys_bp, url_prefix="/api/api-keys")

    # Global Error Handlers
    @app.errorhandler(404)
    def not_found(e):
        return jsonify({"msg": "Resource not found", "error": "not_found"}), 404

    @app.errorhandler(500)
    def server_error(e):
        return jsonify({"msg": "Internal server error occurred", "error": "server_error"}), 500

    # Base endpoint
    @app.route("/")
    def index():
        return jsonify({
            "name": "LinkSphere Link Intelligence API Core",
            "version": "1.1.0",
            "status": "online",
            "tagline": "Your Links. Your Universe."
        })

    return app

app = create_app()

if __name__ == "__main__":
    host = os.getenv("HOST", "0.0.0.0")
    port = int(os.getenv("PORT", 5000))
    app.run(host=host, port=port, debug=True)
