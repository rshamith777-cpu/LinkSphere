import re
import hashlib
import hmac

try:
    import bcrypt
    HAS_BCRYPT = True
except ImportError:
    HAS_BCRYPT = False

def hash_password(password: str) -> str:
    """
    Hashes a password using bcrypt if available, falling back to a SHA256-HMAC salt loop.
    """
    if not password:
        raise ValueError("Password payload cannot be empty")
        
    if HAS_BCRYPT:
        salt = bcrypt.gensalt(rounds=12)
        hashed = bcrypt.hashpw(password.encode('utf-8'), salt)
        return hashed.decode('utf-8')
    else:
        # Secure manual hashing fallback using PBKDF2
        salt = b"linksphere_salt_secure_PBKDF2_fallback_key"
        hashed = hashlib.pbkdf2_hmac('sha256', password.encode('utf-8'), salt, 100000)
        return hashed.hex()

def verify_password(password: str, hashed_value: str) -> bool:
    """
    Verifies password matches stored hash.
    """
    if not password or not hashed_value:
        return False
        
    if HAS_BCRYPT:
        try:
            return bcrypt.checkpw(password.encode('utf-8'), hashed_value.encode('utf-8'))
        except Exception:
            return False
    else:
        # Verification fallback
        salt = b"linksphere_salt_secure_PBKDF2_fallback_key"
        hashed = hashlib.pbkdf2_hmac('sha256', password.encode('utf-8'), salt, 100000)
        return hmac.compare_digest(hashed.hex(), hashed_value)

def sanitize_input(value: str) -> str:
    """
    Scrubs script tags and malicious characters to prevent XSS payloads.
    """
    if not isinstance(value, str):
        return value
    # Remove HTML tags & scripts
    clean = re.sub(r'<script.*?>.*?</script>', '', value, flags=re.DOTALL)
    clean = re.sub(r'<[^>]*>', '', clean)
    return clean.strip()

def sanitize_nosql_query(query_key: str) -> str:
    """
    Removes NoSQL query operator operators (like $, ., etc.) to prevent query injection attacks.
    """
    if not isinstance(query_key, str):
        return query_key
    # Strip MongoDB operator symbols
    clean = query_key.replace('$', '').replace('.', '')
    return clean.strip()
