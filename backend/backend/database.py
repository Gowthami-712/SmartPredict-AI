from flask_sqlalchemy import SQLAlchemy
from datetime import datetime

db = SQLAlchemy()


class PredictionHistory(db.Model):
    id = db.Column(db.Integer, primary_key=True)

    study_hours = db.Column(db.Float, nullable=False)
    attendance_pct = db.Column(db.Float, nullable=False)
    previous_score = db.Column(db.Float, nullable=False)
    assignment_completion = db.Column(db.Float, nullable=False)
    sleep_hours = db.Column(db.Float, nullable=False)
    participation = db.Column(db.Float, nullable=False)
    previous_performance = db.Column(db.Float, nullable=False)

    prediction = db.Column(db.String(100), nullable=False)
    confidence = db.Column(db.Float, nullable=False)

    created_at = db.Column(
        db.DateTime,
        default=datetime.utcnow
    )