import datetime
import secrets
from flask import Blueprint, jsonify, request
from flask_jwt_extended import jwt_required, get_jwt_identity
from backend.models.database import db_instance

keys_bp = Blueprint("api_keys", __name__)
keys_col = db_instance.get_collection("api_keys")
audit_col = db_instance.get_collection("audit_logs")

@keys_bp.route("/generate", methods=["POST"])
@jwt_required()
def generate_api_key():
    user_id = get_jwt_identity()
    
    # Generate secure random token
    raw_token = "ls_live_" + secrets.token_hex(16)
    
    new_key = {
        "key_hash": raw_token,  # Storing key directly for mock consistency checks
        "user_id": user_id,
        "name": request.json.get("name", "Default Integration Server"),
        "created_at": datetime.datetime.utcnow().isoformat(),
        "last_used": None
    }
    
    keys_col.insert_one(new_key)
    
    # Log audit action
    audit_col.insert_one({
        "time": datetime.datetime.utcnow().strftime("%Y-%m-%d %H:%M:%S"),
        "type": "AUTH",
        "text": f"Developer issued a new API credential token. Label: {new_key['name']}.",
        "user_id": user_id
    })
    
    return jsonify({
        "msg": "Active developer API key created",
        "api_key": raw_token,
        "created_at": new_key["created_at"]
    }), 201

@keys_bp.route("/verify", methods=["POST"])
def verify_api_key():
    data = request.get_json() or {}
    token = data.get("api_key")
    
    if not token or not token.startswith("ls_live_"):
        return jsonify({"msg": "Malformed or missing API Key credentials", "valid": False}), 400
        
    key_record = keys_col.find_one({"key_hash": token})
    if not key_record:
        return jsonify({"msg": "Invalid API Key credentials", "valid": False}), 401
        
    # Update last used timestamp
    keys_col.update_one(
        {"key_hash": token}, 
        {"$set": {"last_used": datetime.datetime.utcnow().isoformat()}}
    )
    
    return jsonify({
        "valid": true,
        "user_id": key_record["user_id"],
        "name": key_record["name"]
    }), 200
