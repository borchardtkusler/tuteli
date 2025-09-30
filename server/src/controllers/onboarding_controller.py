from flask import Blueprint, request, jsonify
from server.src.dtos.onboarding_dto import validate_onboarding
from server.src.services.onboarding_service import create_onboarding

onboarding_bp = Blueprint("onboarding", __name__)

@onboarding_bp.route("/onboarding", methods=["POST"])
def create():
    data = request.get_json()
    errors = validate_onboarding(data)

    if errors:
        return jsonify({"errors": errors}), 400

    try:
        user = create_onboarding(data)
        return jsonify({
            "message": "Onboarding salvo com sucesso",
            "user": {
                "id": user.id,
                "name": user.name,
                "age": user.age,
                "neurodivergences": user.neurodivergences,
                "learning_style": user.learning_style
            }
        }), 201
    except Exception:
        return jsonify({"error": "Erro ao salvar os dados no banco local"}), 500