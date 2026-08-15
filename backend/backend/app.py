from flask import Flask, request, jsonify
from flask_cors import CORS
from math import isfinite

from model.predict import predict_student_performance
from utils.recommendations import generate_recommendations
from database import db, PredictionHistory


# ============================================================
# FLASK APPLICATION
# ============================================================

app = Flask(__name__)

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
# HOME / API STATUS
# ============================================================

@app.route("/", methods=["GET"])
def home():

    return jsonify({
        "message": "SmartPredict AI API is running",
        "status": "success"
    })


# ============================================================
# INPUT VALIDATION
# ============================================================

def validate_input(data):
    """
    Validate student input values.

    Returns:
        None if everything is valid
        Error message string if validation fails
    """

    ranges = {

        "study_hours": (0, 12),

        "attendance_pct": (0, 100),

        "previous_score": (0, 100),

        "assignment_completion": (0, 100),

        "sleep_hours": (0, 12),

        "participation": (1, 10),

        "previous_performance": (1, 10),

    }


    for field, (minimum, maximum) in ranges.items():

        value = data[field]

        try:

            number = float(value)

        except (ValueError, TypeError):

            return f"{field} must be a numeric value."


        if not isfinite(number):

            return f"{field} must be a valid number."


        if number < minimum or number > maximum:

            return (
                f"{field} must be between "
                f"{minimum} and {maximum}."
            )


    return None


# ============================================================
# PREDICTION API
# ============================================================

@app.route("/predict", methods=["POST"])
def predict():

    try:

        # ----------------------------------------------------
        # GET JSON DATA
        # ----------------------------------------------------

        data = request.get_json()

        if not data:

            return jsonify({
                "error": "No JSON data received."
            }), 400


        # ----------------------------------------------------
        # REQUIRED FIELDS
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


        # ----------------------------------------------------
        # CHECK REQUIRED FIELDS
        # ----------------------------------------------------

        for field in required_fields:

            if field not in data:

                return jsonify({

                    "error":
                        f"Missing required field: {field}"

                }), 400


        # ----------------------------------------------------
        # VALIDATE RANGES
        # ----------------------------------------------------

        validation_error = validate_input(data)

        if validation_error:

            return jsonify({

                "error":
                    validation_error

            }), 400


        # ----------------------------------------------------
        # CONVERT INPUT VALUES
        # ----------------------------------------------------

        input_data = {

            "study_hours":
                float(data["study_hours"]),

            "attendance_pct":
                float(data["attendance_pct"]),

            "previous_score":
                float(data["previous_score"]),

            "assignment_completion":
                float(
                    data["assignment_completion"]
                ),

            "sleep_hours":
                float(data["sleep_hours"]),

            "participation":
                float(data["participation"]),

            "previous_performance":
                float(
                    data["previous_performance"]
                )

        }


        # ----------------------------------------------------
        # MACHINE LEARNING PREDICTION
        # ----------------------------------------------------

        prediction, confidence = (
            predict_student_performance(
                input_data
            )
        )


        # Convert confidence to float
        confidence = float(confidence)


        # Make sure confidence stays between 0 and 1
        confidence = max(
            0.0,
            min(1.0, confidence)
        )


        # ----------------------------------------------------
        # AI RECOMMENDATIONS
        # ----------------------------------------------------

        recommendations = (
            generate_recommendations(
                input_data
            )
        )


        # ----------------------------------------------------
        # SAVE PREDICTION
        # ----------------------------------------------------

        history = PredictionHistory(

            study_hours=
                input_data["study_hours"],

            attendance_pct=
                input_data["attendance_pct"],

            previous_score=
                input_data["previous_score"],

            assignment_completion=
                input_data[
                    "assignment_completion"
                ],

            sleep_hours=
                input_data["sleep_hours"],

            participation=
                input_data["participation"],

            previous_performance=
                input_data[
                    "previous_performance"
                ],

            prediction=
                prediction,

            confidence=
                confidence

        )


        db.session.add(history)

        db.session.commit()


        # ----------------------------------------------------
        # API RESPONSE
        # ----------------------------------------------------

        return jsonify({

            "status": "success",

            "prediction":
                prediction,

            "confidence":
                round(confidence, 4),

            "confidence_percentage":
                round(
                    confidence * 100,
                    2
                ),

            "recommendations":
                recommendations,

            "message":
                "Prediction saved successfully."

        }), 200


    # --------------------------------------------------------
    # NUMERIC ERROR
    # --------------------------------------------------------

    except ValueError:

        db.session.rollback()

        return jsonify({

            "error":
                "All input values must be numeric."

        }), 400


    # --------------------------------------------------------
    # OTHER ERRORS
    # --------------------------------------------------------

    except Exception as e:

        db.session.rollback()

        print(
            "Prediction Error:",
            str(e)
        )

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

        records = (
            PredictionHistory.query
            .order_by(
                PredictionHistory.created_at.desc()
            )
            .all()
        )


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
                        float(
                            record.confidence
                        ) * 100,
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

        }), 200


    except Exception as e:

        print(
            "History Error:",
            str(e)
        )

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

        records = (
            PredictionHistory.query.all()
        )


        total_predictions = len(records)

        excellent = 0

        good = 0

        average = 0

        needs_improvement = 0


        # ----------------------------------------------------
        # COUNT PREDICTION CATEGORIES
        # ----------------------------------------------------

        for record in records:

            category = str(
                record.prediction
            ).lower().strip()


            if "excellent" in category:

                excellent += 1


            elif "needs improvement" in category:

                needs_improvement += 1


            elif "improvement" in category:

                needs_improvement += 1


            elif "good" in category:

                good += 1


            elif "average" in category:

                average += 1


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
                needs_improvement

        }), 200


    except Exception as e:

        print(
            "Dashboard Error:",
            str(e)
        )

        return jsonify({

            "error":
                str(e)

        }), 500


# ============================================================
# HEALTH CHECK
# ============================================================

@app.route("/health", methods=["GET"])
def health():

    return jsonify({

        "status":
            "healthy",

        "service":
            "SmartPredict AI Backend",

        "database":
            "connected"

    }), 200


# ============================================================
# RUN FLASK SERVER
# ============================================================

if __name__ == "__main__":

    print()
    print("=" * 55)
    print("       SmartPredict AI Backend")
    print("=" * 55)
    print("API     : http://127.0.0.1:5000")
    print("Health  : http://127.0.0.1:5000/health")
    print("Predict : http://127.0.0.1:5000/predict")
    print("History : http://127.0.0.1:5000/history")
    print("Dashboard: http://127.0.0.1:5000/dashboard")
    print("=" * 55)
    print()

    app.run(
        debug=True,
        host="127.0.0.1",
        port=5000
    )