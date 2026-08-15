import pandas as pd
import joblib

from sklearn.model_selection import train_test_split
from sklearn.tree import DecisionTreeClassifier
from sklearn.metrics import accuracy_score, classification_report


# Load dataset
data = pd.read_csv("../data/student_data.csv")

print("Dataset loaded successfully.")
print(f"Total records: {len(data)}")


# Features
features = [
    "study_hours",
    "attendance_pct",
    "previous_score",
    "assignment_completion",
    "sleep_hours",
    "participation",
    "previous_performance"
]

X = data[features]
y = data["performance"]


# Train/test split
X_train, X_test, y_train, y_test = train_test_split(
    X,
    y,
    test_size=0.2,
    random_state=42,
    stratify=y
)


# Create Decision Tree model
model = DecisionTreeClassifier(
    random_state=42,
    max_depth=5
)


# Train model
model.fit(X_train, y_train)


# Evaluate
y_pred = model.predict(X_test)

accuracy = accuracy_score(y_test, y_pred)

print("\nModel Training Completed!")
print(f"Accuracy: {accuracy * 100:.2f}%")

print("\nClassification Report:")
print(classification_report(y_test, y_pred))


# Save model
joblib.dump(
    {
        "model": model,
        "features": features
    },
    "smartpredict_model.pkl"
)

print("\nModel saved as smartpredict_model.pkl")