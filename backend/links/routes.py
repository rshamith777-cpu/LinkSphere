import datetime
import validators
from flask import Blueprint, request, jsonify
from flask_jwt_extended import jwt_required, get_jwt_identity
from backend.models.database import db_instance

links_bp = Blueprint("links", __name__)
links_col = db_instance.get_collection("links")
audit_col = db_instance.get_collection("audit_logs")

def log_audit(user_id, action_type, text):
    audit_col.insert_one({
        "time": datetime.datetime.utcnow().strftime("%Y-%m-%d %H:%M:%S"),
        "type": action_type,
        "text": text,
        "user_id": user_id
    })

@links_bp.route("/", methods=["POST"])
@jwt_required(optional=True)
def create_link():
    user_id = get_jwt_identity() or "anonymous"
    data = request.get_json() or {}
    
    original_url = data.get("original_url")
    alias = data.get("alias")
    expiration = data.get("expiration")  # ISO string or datetime
    password = data.get("password")
    is_temporary = data.get("is_temporary", False)
    campaign = data.get("campaign", "Organic")

    # Input sanitization and validation
    if not original_url:
        return jsonify({"msg": "Original URL is required", "error": "bad_request"}), 400
        
    if not validators.url(original_url):
        return jsonify({"msg": "Invalid URL structure", "error": "invalid_url"}), 400

    # Clean script tags for XSS protection
    original_url = original_url.replace("<script>", "").replace("</script>", "")

    if alias:
        alias = alias.strip().replace(" ", "-")
        # Check uniqueness
        if links_col.find_one({"alias": alias}):
            return jsonify({"msg": "Custom alias already taken", "error": "alias_exists"}), 400
    else:
        # Generate random unique alias
        import string
        import random
        attempts = 0
        while attempts < 10:
            alias = "".join(random.choices(string.ascii_lowercase + string.digits, k=6))
            if not links_col.find_one({"alias": alias}):
                break
            attempts += 1

    # Setup expiration
    expire_at = None
    if expiration:
        try:
            expire_at = datetime.datetime.fromisoformat(expiration.replace("Z", "+00:00"))
        except ValueError:
            return jsonify({"msg": "Invalid expiration date format", "error": "bad_request"}), 400

    new_link = {
        "original_url": original_url,
        "alias": alias,
        "user_id": user_id,
        "created_at": datetime.datetime.utcnow().strftime("%Y-%m-%d %H:%M:%S"),
        "expire_at": expire_at.strftime("%Y-%m-%d %H:%M:%S") if expire_at else None,
        "password": password if password else None,
        "is_temporary": is_temporary,
        "campaign": campaign,
        "clicks": 0,
        "status": "200 OK"
    }

    links_col.insert_one(new_link)
    log_audit(user_id, "ENGINE", f"Created short link mapping: /{alias} -> {original_url}")
    
    return jsonify({
        "msg": "Short link created",
        "short_url": f"linksphere.app/{alias}",
        "link": {
            "alias": alias,
            "original_url": original_url,
            "campaign": campaign,
            "is_temporary": is_temporary
        }
    }), 201

@links_bp.route("/<alias>", methods=["GET"])
def redirect_link(alias):
    link = links_col.find_one({"alias": alias})
    if not link:
        return jsonify({"msg": "Short URL not found", "error": "not_found"}), 404

    # Check expiration
    if link.get("expire_at"):
        expire_time = datetime.datetime.strptime(link["expire_at"], "%Y-%m-%d %H:%M:%S")
        if datetime.datetime.utcnow() > expire_time:
            links_col.update_one({"alias": alias}, {"$set": {"status": "Expired"}})
            return jsonify({"msg": "Short URL has expired", "error": "expired"}), 410

    # Password validation request
    pwd_provided = request.args.get("password")
    if link.get("password") and link["password"] != pwd_provided:
        return jsonify({
            "msg": "Password required for redirection", 
            "error": "password_required", 
            "password_protected": True
        }), 403

    # One-time use deletion
    if link.get("is_temporary"):
        links_col.delete_one({"alias": alias})
        log_audit(link.get("user_id", "anonymous"), "SECURITY", f"Temporary link /{alias} destroyed after redirection.")
    else:
        # Increment click metrics
        links_col.update_one({"alias": alias}, {"$inc": {"clicks": 1}})

    # Log analytics data (IP, referrer)
    analytics_col = db_instance.get_collection("analytics")
    analytics_col.insert_one({
        "alias": alias,
        "ip": request.remote_addr,
        "user_agent": request.headers.get("User-Agent"),
        "referrer": request.referrer or "Direct",
        "timestamp": datetime.datetime.utcnow().strftime("%Y-%m-%d %H:%M:%S")
    })

    return jsonify({
        "msg": "Redirect authorized",
        "original_url": link["original_url"]
    }), 200

@links_bp.route("/user", methods=["GET"])
@jwt_required()
def get_user_links():
    user_id = get_jwt_identity()
    user_links = links_col.find({"user_id": user_id})
    # Parse ObjectIds
    serialized = []
    for l in user_links:
        serialized.append({
            "alias": l["alias"],
            "original_url": l["original_url"],
            "clicks": l.get("clicks", 0),
            "status": l.get("status", "200 OK"),
            "campaign": l.get("campaign", "Organic"),
            "created_at": l["created_at"]
        })
    return jsonify(serialized), 200

@links_bp.route("/<alias>", methods=["DELETE"])
@jwt_required()
def delete_link(alias):
    user_id = get_jwt_identity()
    link = links_col.find_one({"alias": alias})
    
    if not link:
        return jsonify({"msg": "Link not found", "error": "not_found"}), 404
        
    if link.get("user_id") != user_id:
        return jsonify({"msg": "Unauthorized operation", "error": "unauthorized"}), 403

    links_col.delete_one({"alias": alias})
    log_audit(user_id, "DATABASE", f"Removed short link mapping: /{alias}")
    
    return jsonify({"msg": "Link deleted successfully"}), 200
