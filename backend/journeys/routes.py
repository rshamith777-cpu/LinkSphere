import datetime
from flask import Blueprint, jsonify, request
from flask_jwt_extended import jwt_required
from backend.models.database import db_instance

journeys_bp = Blueprint("journeys", __name__)
journeys_col = db_instance.get_collection("journeys")

@journeys_bp.route("/", methods=["GET"])
@jwt_required(optional=True)
def get_journeys():
    # Fetch active click-stream timeline journals
    records = list(journeys_col.find())
    
    # Serialized mock sessions for consistent startup
    if not records:
        records = [
            {
                "id": "SESSION #291",
                "ip": "106.51.78.120",
                "location": "Bangalore, India",
                "device": "Mobile (Android)",
                "browser": "Chrome Mobile",
                "events": [
                    { "time": "10:03:02 AM", "action": "Clicked redirect URL linksphere.app/linksphere-ai" },
                    { "time": "10:03:04 AM", "action": "WAF Rate limiter check: authorized" },
                    { "time": "10:03:05 AM", "action": "SSL Handshake verification complete" },
                    { "time": "10:03:06 AM", "action": "Redirected to destination Github Repo" },
                    { "time": "10:05:40 AM", "action": "Triggered UTM Conversion Target: Joined Waitlist" }
                ]
            },
            {
                "id": "SESSION #290",
                "ip": "172.56.21.90",
                "location": "California, USA",
                "device": "Desktop (macOS)",
                "browser": "Safari Desktop",
                "events": [
                    { "time": "09:44:11 AM", "action": "Clicked redirect URL linksphere.app/sumith-profile" },
                    { "time": "09:44:13 AM", "action": "Password verification check required" },
                    { "time": "09:44:20 AM", "action": "Password validated successfully" },
                    { "time": "09:44:21 AM", "action": "Redirected to destination LinkedIn Profile" }
                ]
            }
        ]
        
    return jsonify(records), 200

@journeys_bp.route("/log", methods=["POST"])
def log_journey_event():
    data = request.get_json() or {}
    session_id = data.get("session_id")
    event_text = data.get("event")
    
    if not session_id or not event_text:
        return jsonify({"msg": "Session ID and event text are required", "error": "bad_request"}), 400
        
    time_str = datetime.datetime.now().strftime("%I:%M:%S %p")
    
    # Append event to session log
    session = journeys_col.find_one({"id": session_id})
    if session:
        events = session.get("events", [])
        events.append({"time": time_str, "action": event_text})
        journeys_col.update_one({"id": session_id}, {"$set": {"events": events}})
    else:
        new_session = {
            "id": session_id,
            "ip": request.remote_addr,
            "location": "Unknown Location",
            "device": "Unknown Device",
            "browser": request.user_agent.browser or "Unknown Browser",
            "events": [{"time": time_str, "action": event_text}]
        }
        journeys_col.insert_one(new_session)
        
    return jsonify({"msg": "Journey event logged successfully"}), 201
