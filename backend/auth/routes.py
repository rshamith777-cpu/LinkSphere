from flask import Blueprint, request, jsonify
from flask_jwt_extended import (
    create_access_token,
    create_refresh_token,
    jwt_required,
    get_jwt_identity
)
from werkzeug.security import generate_password_hash, check_password_hash
from backend.models.database import db_instance
import datetime

auth_bp = Blueprint("auth", __name__)
users_col = db_instance.get_collection("users")
audit_col = db_instance.get_collection("audit_logs")

def log_audit(user_id, action_type, text):
    audit_col.insert_one({
        "time": datetime.datetime.utcnow().strftime("%Y-%m-%d %H:%M:%S"),
        "type": action_type,
        "text": text,
        "user_id": user_id
    })

@auth_bp.route("/signup", methods=["POST"])
def signup():
    data = request.get_json() or {}
    email = data.get("email")
    password = data.get("password")
    name = data.get("name", "User")
    
    if not email or not password:
        return jsonify({"msg": "Missing email or password", "error": "bad_request"}), 400
        
    if users_col.find_one({"email": email}):
        return jsonify({"msg": "Email already registered", "error": "email_exists"}), 400
        
    hashed_pwd = generate_password_hash(password)
    new_user = {
        "email": email,
        "password": hashed_pwd,
        "name": name,
        "role": "Editor",  # Default role
        "created_at": datetime.datetime.utcnow().isoformat()
    }
    
    res = users_col.insert_one(new_user)
    user_id = str(res.inserted_id)
    
    log_audit(user_id, "AUTH", f"User {name} ({email}) signed up successfully.")
    
    return jsonify({"msg": "User signed up successfully", "user_id": user_id}), 201

@auth_bp.route("/login", methods=["POST"])
def login():
    data = request.get_json() or {}
    email = data.get("email")
    password = data.get("password")
    
    if not email or not password:
        return jsonify({"msg": "Missing email or password", "error": "bad_request"}), 400
        
    user = users_col.find_one({"email": email})
    if not user or not check_password_hash(user["password"], password):
        return jsonify({"msg": "Invalid email or password", "error": "unauthorized"}), 401
        
    user_id = str(user["_id"])
    access_token = create_access_token(identity=user_id, expires_delta=datetime.timedelta(hours=1))
    refresh_token = create_refresh_token(identity=user_id)
    
    log_audit(user_id, "AUTH", f"User logged in from API client. Session started.")
    
    return jsonify({
        "access_token": access_token,
        "refresh_token": refresh_token,
        "user": {
            "name": user["name"],
            "email": user["email"],
            "role": user.get("role", "Editor")
        }
    }), 200

@auth_bp.route("/refresh", methods=["POST"])
@jwt_required(refresh=True)
def refresh():
    current_user = get_jwt_identity()
    new_access_token = create_access_token(identity=current_user, expires_delta=datetime.timedelta(hours=1))
    return jsonify({"access_token": new_access_token}), 200

@auth_bp.route("/profile", methods=["GET"])
@jwt_required()
def profile():
    current_user_id = get_jwt_identity()
    user = users_col.find_one({"_id": current_user_id})
    
    if not user:
        # Check if ID might be dynamic string from mock db fallback
        user = users_col.find_one({"_id": str(current_user_id)})
        
    if not user:
        return jsonify({"msg": "User not found", "error": "not_found"}), 404
        
    return jsonify({
        "id": str(user["_id"]),
        "name": user["name"],
        "email": user["email"],
        "role": user.get("role", "Editor")
    }), 200
