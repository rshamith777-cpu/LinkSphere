import io
from flask import Blueprint, request, send_file, jsonify
import qrcode
from PIL import Image, ImageDraw

qr_bp = Blueprint("qr", __name__)

@qr_bp.route("/generate", methods=["GET"])
def generate_qr():
    # URL target
    url = request.args.get("url", "https://linksphere.app")
    fill_color = request.args.get("fill_color", "#05060b")
    back_color = request.args.get("back_color", "#ffffff")
    logo = request.args.get("logo", "none")

    # Generate QR Code
    qr = qrcode.QRCode(
        version=1,
        error_correction=qrcode.constants.ERROR_CORRECT_H,
        box_size=10,
        border=4,
    )
    qr.add_data(url)
    qr.make(fit=True)

    # Convert hex to RGB tuples
    def hex_to_rgb(hex_str):
        hex_str = hex_str.lstrip('#')
        return tuple(int(hex_str[i:i+2], 16) for i in (0, 2, 4))

    try:
        fill_rgb = hex_to_rgb(fill_color)
        back_rgb = hex_to_rgb(back_color)
    except Exception:
        fill_rgb = (5, 6, 11)
        back_rgb = (255, 255, 255)

    qr_img = qr.make_image(fill_color=fill_rgb, back_color=back_rgb).convert('RGBA')

    # Draw logo if requested
    if logo != "none":
        # Calculate dimensions
        width, height = qr_img.size
        logo_size = int(width * 0.18)
        
        # Create logo backing box
        box = Image.new('RGBA', (logo_size, logo_size), back_rgb)
        draw = ImageDraw.Draw(box)
        draw.rounded_rectangle([0, 0, logo_size, logo_size], radius=5, fill=fill_rgb)
        
        # Paste logo backing box in center
        pos_x = (width - logo_size) // 2
        pos_y = (height - logo_size) // 2
        qr_img.paste(box, (pos_x, pos_y), box)

    # Save to byte buffer
    img_byte_arr = io.BytesIO()
    qr_img.save(img_byte_arr, format='PNG')
    img_byte_arr.seek(0)

    return send_file(img_byte_arr, mimetype='image/png')
