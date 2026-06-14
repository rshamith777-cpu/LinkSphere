import pytest
import sys
import os

# Append project root to sys path
sys.path.append(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))

from backend.app import create_app
from backend.models.database import db_instance

@pytest.fixture
def app():
    # Force Mock database mode for tests
    db_instance.mock_mode = True
    db_instance.mock_store = {
        "users": [],
        "links": [],
        "clicks": [],
        "qr_codes": [],
        "audit_logs": [],
        "predictions": []
    }
    
    app = create_app()
    app.config.update({
        "TESTING": True,
        "JWT_SECRET_KEY": "test-jwt-secret-key-1234"
    })
    
    yield app

@pytest.fixture
def client(app):
    return app.test_client()
