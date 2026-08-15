import os

from flask import Flask, request, jsonify
from flask_cors import CORS

from model.predict import predict_student_performance
from utils.recommendations import generate_recommendations
from database import db, PredictionHistory


# ============================================================
# FLASK APPLICATION
# ============================================================

app = Flask(__name__)

# Allow React frontend to communicate with Flask backend
CORS(app)


# ============================================================
# DATABASE CONFIGURATION
# ============================================================

app.config["SQLALCHEMY_DATABASE_URI"] = "sqlite:///smartpredict.db"
app.config["SQLALCHEMY_TRACK_MODIFICATIONS"] = False

db.init_app(app)

# Create database tables
with app.app_context():
    db.create_all()


# ============================================================
# HOME / HEALTH CHECK
# ============================================================

@app.route("/", methods=["GET"])
def home():

    return jsonify({
        "message": "SmartPredict AI API is running",
        "status": "success"
    })


# ============================================================
# PREDICTION API
# ============================================================

@app.route("/predict", methods=["POST"])
def predict():

    try:

        # Get JSON data
        data = request.get_json()

        if not data:

            return jsonify({
                "error": "No JSON data received"
            }), 400


        # ----------------------------------------------------
        # REQUIRED INPUT FIELDS
        # ----------------------------------------------------

        required_fields = [
            "study_hours",
            "attendance_pct",
            "previous_score",
            "assignment_completion",
            "sleep_hours",
            "participation",
            "previous_performance"
        ]


        # Check whether all fields are present
        for field in required_fields:

            if field not in data:

                return jsonify({
                    "error": f"Missing field: {field}"
                }), 400


        # ----------------------------------------------------
        # CONVERT INPUT VALUES TO FLOAT
        # ----------------------------------------------------

        input_data = {

            "study_hours":
                float(data["study_hours"]),

            "attendance_pct":
                float(data["attendance_pct"]),

            "previous_score":
                float(data["previous_score"]),

            "assignment_completion":
                float(data["assignment_completion"]),

            "sleep_hours":
                float(data["sleep_hours"]),

            "participation":
                float(data["participation"]),

            "previous_performance":
                float(data["previous_performance"])
        }


        # ----------------------------------------------------
        # MACHINE LEARNING PREDICTION
        # ----------------------------------------------------

        prediction, confidence = predict_student_performance(
            input_data
        )


        # ----------------------------------------------------
        # AI RECOMMENDATIONS
        # ----------------------------------------------------

        recommendations = generate_recommendations(
            input_data
        )


        # ----------------------------------------------------
        # SAVE RESULT TO DATABASE
        # ----------------------------------------------------

        history = PredictionHistory(

            study_hours=input_data["study_hours"],

            attendance_pct=input_data["attendance_pct"],

            previous_score=input_data["previous_score"],

            assignment_completion=
                input_data["assignment_completion"],

            sleep_hours=input_data["sleep_hours"],

            participation=input_data["participation"],

            previous_performance=
                input_data["previous_performance"],

            prediction=prediction,

            confidence=float(confidence)
        )


        db.session.add(history)

        db.session.commit()


        # ----------------------------------------------------
        # RETURN PREDICTION RESULT
        # ----------------------------------------------------

        return jsonify({

            "prediction":
                prediction,

            "confidence":
                round(float(confidence), 4),

            "confidence_percentage":
                round(float(confidence) * 100, 2),

            "recommendations":
                recommendations,

            "message":
                "Prediction saved successfully"

        })


    # --------------------------------------------------------
    # INVALID NUMERIC INPUT
    # --------------------------------------------------------

    except ValueError:

        return jsonify({

            "error":
                "All input values must be numeric."

        }), 400


    # --------------------------------------------------------
    # OTHER ERRORS
    # --------------------------------------------------------

    except Exception as e:

        db.session.rollback()

        return jsonify({

            "error":
                str(e)

        }), 500


# ============================================================
# PREDICTION HISTORY API
# ============================================================

@app.route("/history", methods=["GET"])
def history():

    try:

        records = PredictionHistory.query.order_by(
            PredictionHistory.created_at.desc()
        ).all()


        result = []


        for record in records:

            result.append({

                "id":
                    record.id,

                "study_hours":
                    record.study_hours,

                "attendance_pct":
                    record.attendance_pct,

                "previous_score":
                    record.previous_score,

                "assignment_completion":
                    record.assignment_completion,

                "sleep_hours":
                    record.sleep_hours,

                "participation":
                    record.participation,

                "previous_performance":
                    record.previous_performance,

                "prediction":
                    record.prediction,

                "confidence":
                    round(
                        float(record.confidence) * 100,
                        2
                    ),

                "created_at":
                    record.created_at.strftime(
                        "%Y-%m-%d %H:%M:%S"
                    )
            })


        return jsonify({

            "status":
                "success",

            "count":
                len(result),

            "history":
                result

        })


    except Exception as e:

        return jsonify({

            "error":
                str(e)

        }), 500


# ============================================================
# DASHBOARD STATISTICS API
# ============================================================

@app.route("/dashboard", methods=["GET"])
def dashboard():

    try:

        records = PredictionHistory.query.all()


        # Total predictions
        total_predictions = len(records)


        # Category counters
        excellent = 0
        good = 0
        average = 0
        needs_improvement = 0


        # Count prediction categories
        for record in records:

            category = record.prediction.lower()


            if "excellent" in category:

                excellent += 1


            elif "good" in category:

                good += 1


            elif "average" in category:

                average += 1


            elif (
                "needs" in category
                or "improvement" in category
            ):

                needs_improvement += 1


        # ----------------------------------------------------
        # LATEST PREDICTION
        # ----------------------------------------------------

        latest_record = PredictionHistory.query.order_by(
            PredictionHistory.created_at.desc()
        ).first()


        latest_prediction = None


        if latest_record:

            latest_prediction = {

                "id":
                    latest_record.id,

                "study_hours":
                    latest_record.study_hours,

                "attendance_pct":
                    latest_record.attendance_pct,

                "previous_score":
                    latest_record.previous_score,

                "assignment_completion":
                    latest_record.assignment_completion,

                "sleep_hours":
                    latest_record.sleep_hours,

                "participation":
                    latest_record.participation,

                "previous_performance":
                    latest_record.previous_performance,

                "prediction":
                    latest_record.prediction,

                "confidence":
                    float(latest_record.confidence),

                "created_at":
                    latest_record.created_at.strftime(
                        "%Y-%m-%d %H:%M:%S"
                    )
            }


        # ----------------------------------------------------
        # RESPONSE
        # ----------------------------------------------------

        return jsonify({

            "status":
                "success",

            "total_predictions":
                total_predictions,

            "excellent":
                excellent,

            "good":
                good,

            "average":
                average,

            "needs_improvement":
                needs_improvement,

            "distribution": {

                "Excellent":
                    excellent,

                "Good":
                    good,

                "Average":
                    average,

                "Needs Improvement":
                    needs_improvement
            },

            "latest_prediction":
                latest_prediction

        })


    except Exception as e:

        return jsonify({

            "error":
                str(e)

        }), 500


# ============================================================
# RUN FLASK SERVER
# ============================================================

if __name__ == "__main__":

    # Render provides the PORT environment variable.
    # When running locally, port 5000 will be used.

    port = int(
        os.environ.get(
            "PORT",
            5000
        )
    )


    app.run(

        debug=False,

        # IMPORTANT FOR RENDER
        host="0.0.0.0",

        port=port
    )