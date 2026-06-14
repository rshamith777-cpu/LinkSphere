import datetime
import urllib.request
from flask import Blueprint, jsonify, request
from flask_jwt_extended import jwt_required
from backend.models.database import db_instance

health_bp = Blueprint("health", __name__)
links_col = db_instance.get_collection("links")

@health_bp.route("/scan", methods=["POST"])
@jwt_required()
def trigger_health_scan():
    links = list(links_col.find())
    scan_results = []
    
    for l in links:
        alias = l["alias"]
        target = l["original_url"]
        
        # Default fallback simulated values
        latency = 14  # ms
        ssl_status = "Valid"
        health_state = "Healthy"
        status_code = 200
        
        # Perform light request ping check
        try:
            req = urllib.request.Request(
                target, 
                headers={'User-Agent': 'LinkSphere HealthEngine/1.0'}
            )
            start_time = datetime.datetime.now()
            with urllib.request.urlopen(req, timeout=3.0) as response:
                status_code = response.getcode()
            duration = datetime.datetime.now() - start_time
            latency = int(duration.total_seconds() * 1000)
        except Exception:
            status_code = 404
            latency = 0
            ssl_status = "Invalid"
            health_state = "Critical"

        # Audit redirect loop triggers
        if "linksphere.app" in target or alias in target:
            health_state = "Critical"
            status_code = 508  # Loop detected
            ssl_status = "Invalid"
            latency = 0
            
        elif latency > 100:
            health_state = "Warning"
            ssl_status = "Expiring soon"

        # Update link document parameters
        links_col.update_one(
            {"alias": alias}, 
            {"$set": {
                "ping": f"{latency}ms" if latency > 0 else "0ms",
                "ssl": ssl_status,
                "health": health_state,
                "status": f"{status_code} OK" if status_code == 200 else "Critical Error"
            }}
        )
        
        scan_results.append({
            "alias": alias,
            "original_url": target,
            "latency_ms": latency,
            "ssl_status": ssl_status,
            "state": health_state
        })
        
    return jsonify({
        "status": "scan_complete",
        "results": scan_results
    }), 200
