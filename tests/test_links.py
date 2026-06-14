import json

def test_create_link_successful(client):
    payload = {
        "original_url": "https://github.com/sumith-r/linksphere",
        "alias": "repo-link",
        "campaign": "GitHubReadme"
    }
    response = client.post("/api/links/", 
                           data=json.dumps(payload),
                           content_type="application/json")
    
    assert response.status_code == 201
    data = json.loads(response.data)
    assert data["short_url"] == "linksphere.app/repo-link"
    assert data["link"]["alias"] == "repo-link"

def test_create_link_invalid_url(client):
    payload = {
        "original_url": "not-a-valid-url-format",
        "alias": "bad-link"
    }
    response = client.post("/api/links/", 
                           data=json.dumps(payload),
                           content_type="application/json")
    
    assert response.status_code == 400
    data = json.loads(response.data)
    assert data["error"] == "invalid_url"

def test_redirect_link_successful(client):
    # Register link
    payload = {
        "original_url": "https://github.com/sumith-r/linksphere",
        "alias": "redirect-link"
    }
    client.post("/api/links/", 
                data=json.dumps(payload),
                content_type="application/json")

    # Access redirect route
    response = client.get("/api/links/redirect-link")
    
    assert response.status_code == 200
    data = json.loads(response.data)
    assert data["original_url"] == "https://github.com/sumith-r/linksphere"

def test_redirect_temporary_link_deletion(client):
    # Register temporary link
    payload = {
        "original_url": "https://github.com/sumith-r/linksphere",
        "alias": "temp-redirect",
        "is_temporary": True
    }
    client.post("/api/links/", 
                data=json.dumps(payload),
                content_type="application/json")

    # Redirect 1st time
    response_first = client.get("/api/links/temp-redirect")
    assert response_first.status_code == 200

    # Redirect 2nd time (should fail as it was temporary and destroyed)
    response_second = client.get("/api/links/temp-redirect")
    assert response_second.status_code == 404
