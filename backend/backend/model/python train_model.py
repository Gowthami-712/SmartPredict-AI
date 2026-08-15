import joblib
import pandas as pd


MODEL_PATH = "smartpredict_model.pkl"

model_data = joblib.load(MODEL_PATH)

model = model_data["model"]
features = model_data["features"]


def predict_student_performance(input_data):
    """
    Predict student performance using the trained ML model.
    """

    # Convert input into DataFrame
    input_df = pd.DataFrame(
        [input_data],
        columns=features
    )

    # Prediction
    prediction = model.predict(input_df)[0]

    # Confidence
    probabilities = model.predict_proba(input_df)[0]
    confidence = float(max(probabilities))

    return prediction, confidence