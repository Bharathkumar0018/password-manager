from flask import Blueprint, request, jsonify
from flask_jwt_extended import jwt_required, get_jwt_identity
from extensions import db
from models.password import Password
from security import cipher

password_bp = Blueprint("password", __name__)


# ==========================
# CREATE PASSWORD
# ==========================
@password_bp.route("/passwords", methods=["POST"])
@jwt_required()
def add_password():

    data = request.get_json()

    website = data.get("website")
    website_url = data.get("website_url")
    account_username = data.get("account_username")
    password = data.get("password")
    notes = data.get("notes")

    encrypted_password = cipher.encrypt(
        password.encode("utf-8")
    ).decode("utf-8")

    user_id = int(get_jwt_identity())

    new_password = Password(
    website=website,
    website_url=website_url,
    account_username=account_username,
    encrypted_password=encrypted_password,
    notes=notes,
    user_id=user_id
    )

    db.session.add(new_password)
    db.session.commit()

    return jsonify({"message": "Password saved successfully"}), 201


# ==========================
# GET ALL PASSWORDS
# ==========================
@password_bp.route("/passwords", methods=["GET"])
@jwt_required()
def get_passwords():

    user_id = int(get_jwt_identity())

    passwords = Password.query.filter_by(user_id=user_id).all()

    result = []

    for password in passwords:

        decrypted_password = cipher.decrypt(
            password.encrypted_password.encode("utf-8")
        ).decode("utf-8")

        result.append({
            "id": password.id,
            "website": password.website,
            "website_url": password.website_url,
            "account_username": password.account_username,
            "password": decrypted_password,
            "notes": password.notes
        })

    return jsonify(result), 200


# ==========================
# UPDATE PASSWORD
# ==========================
@password_bp.route("/passwords/<int:id>", methods=["PUT"])
@jwt_required()
def update_password(id):

    password_entry = Password.query.get(id)

    if not password_entry:
        return jsonify({"message": "Password not found"}), 404

    data = request.get_json()

    password_entry.website = data.get("website", password_entry.website)
    password_entry.website_url = data.get("website_url", password_entry.website_url)
    password_entry.account_username = data.get("account_username", password_entry.account_username)
    password_entry.notes = data.get("notes", password_entry.notes)

    if "password" in data:
        encrypted_password = cipher.encrypt(
            data["password"].encode("utf-8")
        ).decode("utf-8")

        password_entry.encrypted_password = encrypted_password

    db.session.commit()

    return jsonify({"message": "Password updated successfully"}), 200


# ==========================
# DELETE PASSWORD
# ==========================
@password_bp.route("/passwords/<int:id>", methods=["DELETE"])
@jwt_required()
def delete_password(id):

    password_entry = Password.query.get(id)

    if not password_entry:
        return jsonify({"message": "Password not found"}), 404

    db.session.delete(password_entry)
    db.session.commit()

    return jsonify({"message": "Password deleted successfully"}), 200