from server.src.database import db

class Onboarding(db.Model):
    __tablename__ = "onboarding"

    id = db.Column(db.Integer, primary_key=True, autoincrement=True)
    name = db.Column(db.String(100), nullable=False)
    age = db.Column(db.Integer, nullable=False)
    neurodivergences = db.Column(db.Text, nullable=False)
    learning_style = db.Column(db.String(100), nullable=False)