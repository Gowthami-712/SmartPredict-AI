
# 🚀 SmartPredict AI


### Intelligent Student Performance Prediction and Academic Decision Support System


SmartPredict AI is a full-stack AI-powered web application designed to predict student academic performance using machine learning. The system analyzes academic, attendance, behavioral, and lifestyle factors to classify expected student performance and provide personalized recommendations.


The project combines **Python, Flask, React.js, JavaScript, Tailwind CSS, Scikit-learn, Recharts, SQLite, REST APIs, Git, GitHub, Vercel, and Render** into a complete student-performance prediction platform.


---


## 🌐 Live Application


### Frontend
**Live Application:**  
https://smart-predict-ai.vercel.app


### Backend
**Backend Platform:** Render


> The frontend and backend are deployed separately. The React frontend communicates with the Flask backend through REST APIs.


### GitHub Repository


https://github.com/Gowthami-712/SmartPredict-AI


---


# 📌 About the Project


Student academic performance is influenced by multiple factors rather than examination scores alone. Study habits, attendance, previous academic performance, assignment completion, classroom participation, and sleep patterns can provide useful indicators of academic progress.


Traditional evaluation methods may identify poor academic performance only after examinations or assessments have already been completed.


**SmartPredict AI** provides a centralized web-based platform where these factors can be entered and analyzed using a machine-learning model.


The system predicts the student's expected academic performance and provides:


- Performance category
- Model confidence
- Personalized recommendations
- Interactive analytics
- Prediction history
- Dashboard statistics
- Data visualization


> This project is developed as an educational and demonstration system for AI-based student performance analysis. It should not be used as the sole basis for high-stakes educational decisions.


---


# 🎯 Objectives


The main objectives of SmartPredict AI are:


1. To develop an AI-based student performance prediction system.
2. To analyze academic, behavioral, and lifestyle factors influencing student performance.
3. To implement a machine-learning classification model.
4. To predict student performance at an early stage.
5. To provide confidence information along with the prediction.
6. To generate personalized academic recommendations.
7. To maintain prediction history using a database.
8. To visualize student and prediction data through interactive charts.
9. To develop a complete full-stack AI application.
10. To deploy the application using modern cloud platforms.


---


# ⭐ Key Features


## 🤖 AI-Based Performance Prediction


The system analyzes seven student-related parameters and predicts one of four performance categories:


- **Excellent**
- **Good**
- **Average**
- **Needs Improvement**


## 📚 Student Performance Inputs


The prediction model accepts:


- Study Hours per Day
- Attendance Percentage
- Previous Score
- Assignment Completion Percentage
- Sleep Hours
- Class Participation
- Previous Performance


## 🎯 Confidence Score


The application displays the confidence associated with the machine-learning prediction.


Example:


```text
Predicted Performance : Excellent
Confidence             : 92%
💡 Personalized AI Recommendations

The system generates recommendations based on student inputs, such as:

Increasing study hours
Maintaining better attendance
Completing assignments on time
Maintaining healthy sleep habits
Continuing strong academic practices when indicators are positive
📊 Interactive Dashboard

The dashboard provides an overview of prediction activity including:

Total Predictions
Excellent Predictions
Good Predictions
Average Predictions
Needs Improvement Predictions
📈 Data Visualization

The application includes interactive analytics for:

Performance Category Distribution
Prediction Distribution
Prediction Confidence Trend
Study Hours vs Previous Score
🗂️ Prediction History

Every prediction generated through the application is stored in the SQLite database.

Historical information includes:

Student input values
Performance prediction
Confidence score
Date and time of prediction
✅ Input Validation

The Flask backend validates incoming values before passing them to the machine-learning model.

Supported ranges:

Study Hours              : 0–12
Attendance               : 0–100
Previous Score           : 0–100
Assignment Completion    : 0–100
Sleep Hours              : 0–12
Class Participation      : 1–10
Previous Performance     : 1–10
🔄 REST API Integration

The React frontend communicates with the Flask backend through REST APIs:

GET  /
POST /predict
GET  /history
GET  /dashboard
🏗️ System Architecture
                         SMARTPREDICT AI
                               │
                               ▼
                    ┌────────────────────┐
                    │   React Frontend   │
                    │       Vercel       │
                    └─────────┬──────────┘
                              │
                         HTTPS / REST
                              │
                              ▼
                    ┌────────────────────┐
                    │   Flask Backend    │
                    │       Render       │
                    └─────────┬──────────┘
                              │
              ┌───────────────┼────────────────┐
              │               │                │
              ▼               ▼                ▼
      ┌─────────────┐ ┌─────────────┐ ┌─────────────┐
      │ ML Model    │ │ AI Logic    │ │ SQLite DB   │
      │             │ │ Personalized│ │ Prediction  │
      │ Decision    │ │ Guidance    │ │ History     │
      │ Tree        │ │             │ │             │
      └─────────────┘ └─────────────┘ └─────────────┘
              │               │                │
              └───────────────┼────────────────┘
                              ▼
                    ┌────────────────────┐
                    │ Dashboard & Charts │
                    └────────────────────┘
🔄 Application Workflow
Student Input
      ↓
React Frontend
      ↓
POST /predict
      ↓
Flask Backend
      ↓
Input Validation
      ↓
Decision Tree Model
      ↓
Performance Prediction
      ↓
Confidence Calculation
      ↓
AI Recommendations
      ↓
SQLite Database
      ↓
Dashboard Statistics
      ↓
Charts + Prediction History
🧠 Machine Learning
Algorithm Used

The project uses the:

Decision Tree Classifier

from the Scikit-learn library.

The Decision Tree model is trained to classify student performance based on the selected input features.

🔬 Machine Learning Pipeline
Student Dataset
       ↓
Data Loading
       ↓
Feature Selection
       ↓
Target Selection
       ↓
Train / Test Split
       ↓
Decision Tree Classifier
       ↓
Model Training
       ↓
Model Evaluation
       ↓
Model Serialization
       ↓
smartpredict_model.pkl

The trained model is serialized using Joblib and loaded by the Flask backend during prediction.

📚 Dataset

The project uses a structured student-performance dataset containing the required input features and corresponding performance categories.

Dataset location:

backend/backend/data/student_data.csv

The current dataset is intended for development and demonstration.

For a production educational application, a larger, representative, and ethically collected dataset should be used, followed by proper model validation and evaluation.

💻 Programming Languages
🐍 Python

Used for:

Flask backend
REST API development
Machine-learning implementation
Data processing
Database operations
Recommendation logic
Server-side validation
🟨 JavaScript

Used for:

React frontend
API communication
Form handling
Dashboard interactions
Dynamic updates
Chart rendering
🌐 HTML5

Used for:

Application structure
Page layout
Forms
UI elements
🎨 CSS3

Used for:

Styling
Responsive layouts
Dashboard presentation
Cards
Tables
Visual components
🛠️ Technology Stack
Frontend
Technology	Purpose
React.js	Frontend framework
Vite	Frontend development and build tool
JavaScript	Client-side application logic
Tailwind CSS	Styling and responsive UI
Recharts	Interactive data visualization
Lucide React	UI icons
HTML5	Web structure
CSS3	Styling
Backend
Technology	Purpose
Python	Backend programming language
Flask	Web framework
Flask-CORS	Cross-origin communication
Flask-SQLAlchemy	Database integration
REST API	Frontend-backend communication
Machine Learning / Data Processing
Technology	Purpose
Scikit-learn	Machine learning
Decision Tree Classifier	Performance classification
Pandas	Dataset processing
NumPy	Numerical processing
Joblib	Model serialization
Database
Technology	Purpose
SQLite	Prediction history and application data
SQLAlchemy	Python database integration
Development Tools
Tool	Purpose
Visual Studio Code	Development environment
Python Virtual Environment	Dependency isolation
Node.js	JavaScript runtime
npm	Frontend package management
PowerShell	Development and deployment commands
Git	Version control
GitHub	Source code repository
Deployment
Platform	Purpose
Vercel	React frontend deployment
Render	Flask backend deployment
GitHub	Source code management and deployment integration
🗄️ Database Design

SQLite is used to store prediction history.

Prediction History Table
Field	Description
id	Unique prediction ID
study_hours	Daily study duration
attendance_pct	Attendance percentage
previous_score	Previous academic score
assignment_completion	Assignment completion percentage
sleep_hours	Daily sleep hours
participation	Class participation level
previous_performance	Previous performance level
prediction	Predicted performance category
confidence	Model confidence
created_at	Prediction date and time
🔌 REST API Endpoints
Home / API Status
GET /

Example response:

{
  "message": "SmartPredict AI API is running",
  "status": "success"
}
Student Performance Prediction
POST /predict

Example request:

{
  "study_hours": 6,
  "attendance_pct": 88,
  "previous_score": 82,
  "assignment_completion": 90,
  "sleep_hours": 8,
  "participation": 8,
  "previous_performance": 8
}

Example response:

{
  "prediction": "Excellent",
  "confidence": 0.92,
  "confidence_percentage": 92.0,
  "recommendations": [
    "Great habits! Continue maintaining your current academic routine."
  ],
  "message": "Prediction saved successfully"
}
Prediction History
GET /history

Returns previously stored predictions from the database.

Dashboard Statistics
GET /dashboard

Returns aggregate statistics and prediction distribution.

Example:

{
  "status": "success",
  "total_predictions": 5,
  "excellent": 2,
  "good": 1,
  "average": 1,
  "needs_improvement": 1
}
📁 Project Structure
SmartPredict-AI/
│
├── frontend/
│   ├── public/
│   │
│   ├── src/
│   │   ├── assets/
│   │   ├── App.jsx
│   │   ├── App.css
│   │   ├── index.css
│   │   └── main.jsx
│   │
│   ├── package.json
│   ├── package-lock.json
│   ├── vite.config.js
│   └── .gitignore
│
├── backend/
│   └── backend/
│       ├── data/
│       │   └── student_data.csv
│       │
│       ├── model/
│       │   ├── train_model.py
│       │   ├── predict.py
│       │   └── smartpredict_model.pkl
│       │
│       ├── utils/
│       │   └── recommendations.py
│       │
│       ├── app.py
│       ├── database.py
│       ├── requirements.txt
│       └── smartpredict.db
│
├── .gitignore
└── README.md
🚀 Running the Project Locally
Prerequisites

Install:

Python 3.x
Node.js
npm
Git
Visual Studio Code
1. Clone the Repository
git clone https://github.com/Gowthami-712/SmartPredict-AI.git
2. Enter the Project Directory
cd SmartPredict-AI
3. Backend Setup
cd backend/backend

Create a virtual environment:

python -m venv venv

Activate on Windows PowerShell:

.\venv\Scripts\Activate.ps1

If PowerShell blocks script execution:

Set-ExecutionPolicy -Scope Process -ExecutionPolicy Bypass

Then:

.\venv\Scripts\Activate.ps1
4. Install Backend Dependencies
pip install -r requirements.txt
5. Start Flask Backend
python app.py

Backend URL:

http://127.0.0.1:5000
6. Frontend Setup

Open a second terminal:

cd frontend

Install dependencies:

npm install

Start the frontend:

npm run dev

If PowerShell blocks npm:

npm.cmd run dev

Frontend URL:

http://localhost:5173
🔗 Frontend–Backend Communication

During local development:

const API_URL = "http://127.0.0.1:5000";

For deployed usage:

const API_URL = "https://smartpredict-ai-4-7v3n.onrender.com";

The React frontend communicates with the Flask backend through HTTPS REST requests.

🧪 Testing

The application was tested using multiple student profiles.

High-Performance Student
Study Hours              : 8
Attendance               : 95
Previous Score           : 90
Assignment Completion    : 95
Sleep Hours              : 8
Participation            : 9
Previous Performance     : 9
Average-Performance Student
Study Hours              : 4
Attendance               : 75
Previous Score           : 65
Assignment Completion    : 70
Sleep Hours              : 7
Participation            : 6
Previous Performance     : 6
Student Requiring Improvement
Study Hours              : 2
Attendance               : 55
Previous Score           : 40
Assignment Completion    : 45
Sleep Hours              : 5
Participation            : 3
Previous Performance     : 3

The following components were tested:

Input validation
Machine-learning prediction
Confidence score
AI recommendations
Database storage
Prediction history
Dashboard statistics
Interactive graphs
REST API communication
Frontend-backend integration
Local execution
Cloud deployment
📊 Dashboard Analytics

The SmartPredict AI dashboard provides multiple visualizations.

Performance Category Distribution

Shows the number of predictions classified as:

Excellent
Good
Average
Needs Improvement
Prediction Distribution

Displays the overall distribution of prediction categories.

Prediction Confidence Trend

Displays confidence percentages for historical predictions.

Study Hours vs Previous Score

Visualizes the relationship between study hours and previous academic scores.

Prediction History

Displays recently stored predictions and their confidence values.

✅ Input Validation

The backend validates the following ranges:

Parameter	Range
Study Hours	0–12
Attendance	0–100
Previous Score	0–100
Assignment Completion	0–100
Sleep Hours	0–12
Participation	1–10
Previous Performance	1–10

Invalid values are rejected before machine-learning prediction.

🌐 Deployment
Frontend Deployment – Vercel

The React frontend is deployed using Vercel.

Live Frontend

https://smart-predict-ai.vercel.app

Deployment workflow:

GitHub Repository
       ↓
Vercel
       ↓
React + Vite
       ↓
Live Web Application
Backend Deployment – Render

The Flask backend is deployed using Render.

Deployment workflow:

GitHub Repository
       ↓
Render
       ↓
Python + Flask
       ↓
Machine Learning Model + REST API

The Flask application is configured to listen on:

host="0.0.0.0"

and use the deployment platform's PORT environment variable.

🔐 Security and Privacy Considerations

This project is developed primarily for educational and demonstration purposes.

For production implementation:

Do not store unnecessary personally identifiable information.
Use HTTPS for all communication.
Implement authentication and authorization.
Add role-based access control.
Store secrets in environment variables.
Use a production-grade cloud database for scalable applications.
Validate and sanitize incoming data.
Apply suitable privacy and data-retention policies.
Evaluate model fairness and reliability before making high-stakes decisions.
⚠️ Limitations
The current dataset is a small development/demo dataset.
The model requires a larger representative dataset for production use.
Prediction results depend on training-data quality.
SQLite is suitable for development and demonstration but is not ideal for a large multi-user production environment.
The current system does not include authentication or role-based access control.
The application should not be used as the sole basis for academic decisions.
Cloud persistence of SQLite should not be treated as a production database solution.
🔮 Future Enhancements

Future versions can include:

Random Forest
Gradient Boosting
XGBoost
Neural Network models
Hyperparameter optimization
Cross-validation
Larger real-world educational datasets
Subject-wise performance prediction
Semester-wise performance tracking
Academic risk scoring
Personalized study plans
AI academic chatbot
Automated PDF reports
Teacher dashboard
Administrator dashboard
Student authentication
Role-based access control
Cloud database integration
Email notifications
Mobile application
Advanced predictive analytics
📌 Project Highlights

SmartPredict AI demonstrates practical integration of:

Machine Learning
      +
Python
      +
Flask REST API
      +
React.js
      +
Tailwind CSS
      +
Recharts
      +
SQLite
      +
Git
      +
GitHub
      +
Vercel
      +
Render

The project demonstrates a complete end-to-end workflow from student data collection and machine-learning prediction to recommendation generation, database storage, dashboard analytics, and cloud deployment.

🎓 Project Outcome

SmartPredict AI demonstrates how artificial intelligence and modern web technologies can be combined to create an intelligent student-performance analysis platform.

The final system provides:

Student performance prediction
Confidence analysis
Personalized recommendations
Dashboard statistics
Interactive data visualization
Persistent prediction history
REST API integration
Full-stack architecture
Cloud deployment

The project provides practical experience in Python, Machine Learning, Flask, React.js, REST APIs, database management, data visualization, Git/GitHub, and cloud deployment.

👩‍💻 Developer

GOWTHAMI N M

Project: SmartPredict AI – Student Performance Prediction System

GitHub Repository:
https://github.com/Gowthami-712/SmartPredict-AI

Live Application:
https://smart-predict-ai.vercel.app

📄 License

This project is developed for educational, academic, and demonstration purposes.
