from flask import Blueprint, request, jsonify
from ..services import request_service as service

bp = Blueprint("requests", __name__, url_prefix="/api/requests")

@bp.route("", methods=["POST"])
def create():
    data = request.get_json(silent=True) or {}
    try:
        r = service.create_request(data.get("type"))
        return jsonify(r.to_dict()), 201
    except ValueError as e:
        return jsonify({"error": str(e)}), 400

@bp.route("", methods=["GET"])
def list_all():
    try:
        items = service.list_requests(
            status=request.args.get("status"),
            type_=request.args.get("type"),
        )
        return jsonify([i.to_dict() for i in items])
    except ValueError as e:
        return jsonify({"error": str(e)}), 400

@bp.route("/<id_>", methods=["GET"])
def get_one(id_):
    r = service.get_request(id_)
    if not r:
        return jsonify({"error": "not found"}), 404
    return jsonify(r.to_dict())

@bp.route("/<id_>/status", methods=["PATCH"])
def update_status(id_):
    data = request.get_json(silent=True) or {}
    try:
        r = service.update_request_status(id_, data.get("status"))
        if not r:
            return jsonify({"error": "not found"}), 404
        return jsonify(r.to_dict())
    except ValueError as e:
        return jsonify({"error": str(e)}), 400
    