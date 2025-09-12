import os
from src.app import app
from src.utils.shared.db.base import db
from src.models.request_model import Request

if __name__ == "__main__":
    # Se você exportar DATABASE_URL antes de rodar, ele vai usar o remoto.
    uri = os.getenv("DATABASE_URL")
    if uri:
        app.config["SQLALCHEMY_DATABASE_URI"] = uri

    with app.app_context():
        db.create_all()
        print("✅ Tabela 'requests' criada/garantida em:", app.config["SQLALCHEMY_DATABASE_URI"])