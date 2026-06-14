import json

def test_signup_successful(client):
    payload = {
        "email": "test@linksphere.app",
        "password": "SecurePassword123",
        "name": "Test User"
    }
    response = client.post("/api/auth/signup", 
                           data=json.dumps(payload),
                           content_type="application/json")
    
    assert response.status_code == 201
    data = json.loads(response.data)
    assert data["msg"] == "User signed up successfully"
    assert "user_id" in data

def test_signup_missing_payload(client):
    payload = {
        "email": "test@linksphere.app"
    }
    response = client.post("/api/auth/signup", 
                           data=json.dumps(payload),
                           content_type="application/json")
    
    assert response.status_code == 400
    data = json.loads(response.data)
    assert data["error"] == "bad_request"

def test_login_successful(client):
    # First sign up
    signup_payload = {
        "email": "login@linksphere.app",
        "password": "SecurePassword123",
        "name": "Login User"
    }
    client.post("/api/auth/signup", 
                data=json.dumps(signup_payload),
                content_type="application/json")

    # Login
    login_payload = {
        "email": "login@linksphere.app",
        "password": "SecurePassword123"
    }
    response = client.post("/api/auth/login", 
                           data=json.dumps(login_payload),
                           content_type="application/json")
    
    assert response.status_code == 200
    data = json.loads(response.data)
    assert "access_token" in data
    assert "refresh_token" in data
    assert data["user"]["email"] == "login@linksphere.app"

def test_login_invalid_credentials(client):
    login_payload = {
        "email": "fake@linksphere.app",
        "password": "wrong_password"
    }
    response = client.post("/api/auth/login", 
                           data=json.dumps(login_payload),
                           content_type="application/json")
    
    assert response.status_code == 401
    data = json.loads(response.data)
    assert data["error"] == "unauthorized"
