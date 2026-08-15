import { useEffect, useState } from "react";

import {
  Brain,
  BookOpen,
  CalendarCheck,
  Trophy,
  ClipboardCheck,
  Moon,
  Users,
  BarChart3,
  Sparkles,
  RefreshCw,
  History,
  TrendingUp,
  Target,
} from "lucide-react";

import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  PieChart,
  Pie,
  Cell,
  LineChart,
  Line,
  ScatterChart,
  Scatter,
} from "recharts";


const API_URL = "https://smartpredict-ai-4-7v3n.onrender.com";


function App() {

  const [formData, setFormData] = useState({
    study_hours: "",
    attendance_pct: "",
    previous_score: "",
    assignment_completion: "",
    sleep_hours: "",
    participation: "",
    previous_performance: "",
  });

  const [result, setResult] = useState(null);

  const [loading, setLoading] = useState(false);

  const [error, setError] = useState("");

  const [dashboard, setDashboard] = useState({
    total_predictions: 0,
    excellent: 0,
    good: 0,
    average: 0,
    needs_improvement: 0,
  });

  const [history, setHistory] = useState([]);


  // =====================================================
  // INPUT FIELDS
  // =====================================================

  const inputFields = [
    {
      name: "study_hours",
      label: "Study Hours per Day",
      placeholder: "Example: 6",
      icon: BookOpen,
      min: 0,
      max: 12,
      step: 0.5,
    },
    {
      name: "attendance_pct",
      label: "Attendance %",
      placeholder: "Example: 88",
      icon: CalendarCheck,
      min: 0,
      max: 100,
      step: 1,
    },
    {
      name: "previous_score",
      label: "Previous Score",
      placeholder: "Example: 82",
      icon: Trophy,
      min: 0,
      max: 100,
      step: 1,
    },
    {
      name: "assignment_completion",
      label: "Assignment Completion %",
      placeholder: "Example: 90",
      icon: ClipboardCheck,
      min: 0,
      max: 100,
      step: 1,
    },
    {
      name: "sleep_hours",
      label: "Sleep Hours",
      placeholder: "Example: 8",
      icon: Moon,
      min: 0,
      max: 12,
      step: 0.5,
    },
    {
      name: "participation",
      label: "Class Participation",
      placeholder: "1 - 10",
      icon: Users,
      min: 1,
      max: 10,
      step: 1,
    },
    {
      name: "previous_performance",
      label: "Previous Performance",
      placeholder: "1 - 10",
      icon: BarChart3,
      min: 1,
      max: 10,
      step: 1,
    },
  ];


  // =====================================================
  // HANDLE INPUT
  // =====================================================

  const handleChange = (e) => {

    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });

  };


  // =====================================================
  // LOAD DASHBOARD
  // =====================================================

  const loadDashboard = async () => {

    try {

      const response = await fetch(
        `${API_URL}/dashboard`
      );

      if (!response.ok) {
        throw new Error("Unable to load dashboard");
      }

      const data = await response.json();

      setDashboard({
        total_predictions: data.total_predictions || 0,
        excellent: data.excellent || 0,
        good: data.good || 0,
        average: data.average || 0,
        needs_improvement:
          data.needs_improvement || 0,
      });

    } catch (err) {

      console.error(
        "Dashboard error:",
        err
      );

    }

  };


  // =====================================================
  // LOAD HISTORY
  // =====================================================

  const loadHistory = async () => {

    try {

      const response = await fetch(
        `${API_URL}/history`
      );

      if (!response.ok) {
        throw new Error("Unable to load history");
      }

      const data = await response.json();

      setHistory(
        data.history || []
      );

    } catch (err) {

      console.error(
        "History error:",
        err
      );

    }

  };


  // =====================================================
  // INITIAL LOAD
  // =====================================================

  useEffect(() => {

    loadDashboard();
    loadHistory();

  }, []);


  // =====================================================
  // PREDICTION
  // =====================================================

  const handleSubmit = async (e) => {

    e.preventDefault();

    setLoading(true);

    setError("");

    setResult(null);


    try {

      const inputData = {

        study_hours:
          Number(formData.study_hours),

        attendance_pct:
          Number(formData.attendance_pct),

        previous_score:
          Number(formData.previous_score),

        assignment_completion:
          Number(
            formData.assignment_completion
          ),

        sleep_hours:
          Number(formData.sleep_hours),

        participation:
          Number(formData.participation),

        previous_performance:
          Number(
            formData.previous_performance
          ),
      };


      const response = await fetch(
        `${API_URL}/predict`,
        {
          method: "POST",

          headers: {
            "Content-Type":
              "application/json",
          },

          body: JSON.stringify(
            inputData
          ),
        }
      );


      const data =
        await response.json();


      if (!response.ok) {

        throw new Error(
          data.error ||
          "Prediction failed"
        );

      }


      setResult({

        prediction:
          data.prediction,

        confidence:
          data.confidence_percentage ??
          Number(data.confidence || 0) * 100,

        recommendations:
          data.recommendations || [],

      });


      await loadDashboard();

      await loadHistory();


    } catch (err) {

      console.error(
        "Prediction error:",
        err
      );

      setError(
        err.message ||
        "Unable to connect to backend."
      );

    } finally {

      setLoading(false);

    }

  };


  // =====================================================
  // REFRESH
  // =====================================================

  const refreshDashboard = async () => {

    await loadDashboard();

    await loadHistory();

  };


  // =====================================================
  // PIE CHART DATA
  // =====================================================

  const pieData = [

    {
      name: "Excellent",
      value: dashboard.excellent,
    },

    {
      name: "Good",
      value: dashboard.good,
    },

    {
      name: "Average",
      value: dashboard.average,
    },

    {
      name: "Needs Improvement",
      value: dashboard.needs_improvement,
    },

  ];


  // =====================================================
  // BAR CHART DATA
  // =====================================================

  const categoryData = [

    {
      name: "Excellent",
      count: dashboard.excellent,
    },

    {
      name: "Good",
      count: dashboard.good,
    },

    {
      name: "Average",
      count: dashboard.average,
    },

    {
      name: "Needs Improvement",
      count: dashboard.needs_improvement,
    },

  ];


  // =====================================================
  // LINE CHART DATA
  // =====================================================

  const trendData = history
    .slice()
    .reverse()
    .map((item, index) => ({

      prediction:
        `Prediction ${index + 1}`,

      confidence:
        Number(item.confidence || 0),

    }));


  // =====================================================
  // STUDY VS SCORE DATA
  // =====================================================

  const studyScoreData = history.map(
    (item) => ({

      study_hours:
        Number(item.study_hours),

      previous_score:
        Number(item.previous_score),

    })
  );


  // =====================================================
  // COLORS
  // =====================================================

  const chartColors = [
    "#16a34a",
    "#2563eb",
    "#eab308",
    "#dc2626",
  ];


  // =====================================================
  // PREDICTION STYLE
  // =====================================================

  const getPredictionStyle = (
    prediction
  ) => {

    const value =
      String(prediction || "")
        .toLowerCase();


    if (
      value.includes("excellent")
    ) {

      return "bg-green-100 text-green-700";

    }


    if (
      value.includes("good")
    ) {

      return "bg-blue-100 text-blue-700";

    }


    if (
      value.includes("average")
    ) {

      return "bg-yellow-100 text-yellow-700";

    }


    return "bg-red-100 text-red-700";

  };


  // =====================================================
  // UI
  // =====================================================

  return (

    <div className="min-h-screen bg-slate-50">


      {/* HEADER */}

      <header className="border-b bg-white shadow-sm">

        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5">

          <div className="flex items-center gap-3">

            <div className="rounded-xl bg-blue-600 p-3 text-white">

              <Brain size={28} />

            </div>

            <div>

              <h1 className="text-xl font-bold text-slate-900">

                SmartPredict AI

              </h1>

              <p className="text-sm text-slate-500">

                Student Performance Predictor

              </p>

            </div>

          </div>


          <div className="hidden items-center gap-2 rounded-full bg-blue-50 px-4 py-2 text-sm font-medium text-blue-700 sm:flex">

            <Sparkles size={16} />

            AI Powered

          </div>

        </div>

      </header>


      {/* MAIN */}

      <main className="mx-auto max-w-7xl px-6 py-10">


        {/* TITLE */}

        <div className="mb-8 flex flex-col justify-between gap-4 md:flex-row md:items-center">

          <div>

            <h2 className="text-3xl font-bold text-slate-900">

              Student Performance Dashboard

            </h2>

            <p className="mt-2 max-w-3xl text-slate-600">

              Predict student performance using
              academic, attendance and lifestyle
              information with AI-powered
              recommendations.

            </p>

          </div>


          <button
            onClick={refreshDashboard}
            className="flex items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm font-semibold text-slate-700 shadow-sm hover:bg-slate-50"
          >

            <RefreshCw size={17} />

            Refresh

          </button>

        </div>


        {/* =================================================
            STATISTICS
        ================================================= */}

        <div className="mb-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">


          <div className="rounded-2xl bg-white p-6 shadow-sm">

            <div className="flex items-center justify-between">

              <div>

                <p className="text-sm text-slate-500">

                  Total Predictions

                </p>

                <p className="mt-2 text-3xl font-bold">

                  {dashboard.total_predictions}

                </p>

              </div>

              <div className="rounded-xl bg-blue-50 p-3 text-blue-600">

                <Target size={24} />

              </div>

            </div>

          </div>


          <div className="rounded-2xl bg-white p-6 shadow-sm">

            <div className="flex items-center justify-between">

              <div>

                <p className="text-sm text-slate-500">

                  Excellent

                </p>

                <p className="mt-2 text-3xl font-bold text-green-600">

                  {dashboard.excellent}

                </p>

              </div>

              <div className="rounded-xl bg-green-50 p-3 text-green-600">

                <Trophy size={24} />

              </div>

            </div>

          </div>


          <div className="rounded-2xl bg-white p-6 shadow-sm">

            <div className="flex items-center justify-between">

              <div>

                <p className="text-sm text-slate-500">

                  Good

                </p>

                <p className="mt-2 text-3xl font-bold text-blue-600">

                  {dashboard.good}

                </p>

              </div>

              <div className="rounded-xl bg-blue-50 p-3 text-blue-600">

                <TrendingUp size={24} />

              </div>

            </div>

          </div>


          <div className="rounded-2xl bg-white p-6 shadow-sm">

            <div className="flex items-center justify-between">

              <div>

                <p className="text-sm text-slate-500">

                  Needs Improvement

                </p>

                <p className="mt-2 text-3xl font-bold text-red-600">

                  {dashboard.needs_improvement}

                </p>

              </div>

              <div className="rounded-xl bg-red-50 p-3 text-red-600">

                <BarChart3 size={24} />

              </div>

            </div>

          </div>


        </div>


        {/* =================================================
            ANALYTICS GRAPHS
        ================================================= */}

        <div className="mb-8 grid gap-8 lg:grid-cols-2">


          {/* CATEGORY BAR CHART */}

          <section className="rounded-2xl bg-white p-6 shadow-sm">

            <div className="mb-5">

              <h3 className="text-lg font-semibold text-slate-900">

                Performance Category Distribution

              </h3>

              <p className="text-sm text-slate-500">

                Number of predictions by category

              </p>

            </div>


            <div className="h-[320px]">

              <ResponsiveContainer
                width="100%"
                height="100%"
              >

                <BarChart
                  data={categoryData}
                >

                  <CartesianGrid
                    strokeDasharray="3 3"
                  />

                  <XAxis
                    dataKey="name"
                    tick={{ fontSize: 12 }}
                  />

                  <YAxis
                    allowDecimals={false}
                  />

                  <Tooltip />

                  <Bar
                    dataKey="count"
                    name="Predictions"
                    fill="#2563eb"
                    radius={[
                      6,
                      6,
                      0,
                      0
                    ]}
                  />

                </BarChart>

              </ResponsiveContainer>

            </div>

          </section>


          {/* PIE CHART */}

          <section className="rounded-2xl bg-white p-6 shadow-sm">

            <div className="mb-5">

              <h3 className="text-lg font-semibold text-slate-900">

                Prediction Distribution

              </h3>

              <p className="text-sm text-slate-500">

                Overall performance categories

              </p>

            </div>


            <div className="h-[320px]">

              {dashboard.total_predictions === 0 ? (

                <div className="flex h-full items-center justify-center text-sm text-slate-400">

                  No prediction data available

                </div>

              ) : (

                <ResponsiveContainer
                  width="100%"
                  height="100%"
                >

                  <PieChart>

                    <Pie
                      data={pieData}
                      dataKey="value"
                      nameKey="name"
                      cx="50%"
                      cy="50%"
                      outerRadius={105}
                      label
                    >

                      {pieData.map(
                        (entry, index) => (

                          <Cell
                            key={`cell-${index}`}
                            fill={
                              chartColors[
                                index
                              ]
                            }
                          />

                        )
                      )}

                    </Pie>

                    <Tooltip />

                    <Legend />

                  </PieChart>

                </ResponsiveContainer>

              )}

            </div>

          </section>


          {/* CONFIDENCE LINE */}

          <section className="rounded-2xl bg-white p-6 shadow-sm">

            <div className="mb-5">

              <h3 className="text-lg font-semibold text-slate-900">

                Prediction Confidence Trend

              </h3>

              <p className="text-sm text-slate-500">

                Model confidence for recent predictions

              </p>

            </div>


            <div className="h-[320px]">

              {trendData.length === 0 ? (

                <div className="flex h-full items-center justify-center text-sm text-slate-400">

                  Make a prediction to see the trend

                </div>

              ) : (

                <ResponsiveContainer
                  width="100%"
                  height="100%"
                >

                  <LineChart
                    data={trendData}
                  >

                    <CartesianGrid
                      strokeDasharray="3 3"
                    />

                    <XAxis
                      dataKey="prediction"
                      tick={{
                        fontSize: 11
                      }}
                    />

                    <YAxis
                      domain={[
                        0,
                        100
                      ]}
                    />

                    <Tooltip />

                    <Legend />

                    <Line
                      type="monotone"
                      dataKey="confidence"
                      name="Confidence %"
                      stroke="#7c3aed"
                      strokeWidth={3}
                      dot={{
                        r: 5
                      }}
                    />

                  </LineChart>

                </ResponsiveContainer>

              )}

            </div>

          </section>


          {/* STUDY VS SCORE */}

          <section className="rounded-2xl bg-white p-6 shadow-sm">

            <div className="mb-5">

              <h3 className="text-lg font-semibold text-slate-900">

                Study Hours vs Previous Score

              </h3>

              <p className="text-sm text-slate-500">

                Relationship between study time and previous score

              </p>

            </div>


            <div className="h-[320px]">

              {studyScoreData.length === 0 ? (

                <div className="flex h-full items-center justify-center text-sm text-slate-400">

                  Make a prediction to see the data

                </div>

              ) : (

                <ResponsiveContainer
                  width="100%"
                  height="100%"
                >

                  <ScatterChart>

                    <CartesianGrid />

                    <XAxis
                      type="number"
                      dataKey="study_hours"
                      name="Study Hours"
                    />

                    <YAxis
                      type="number"
                      dataKey="previous_score"
                      name="Previous Score"
                    />

                    <Tooltip
                      cursor={{
                        strokeDasharray:
                          "3 3"
                      }}
                    />

                    <Legend />

                    <Scatter
                      name="Students"
                      data={
                        studyScoreData
                      }
                      fill="#2563eb"
                    />

                  </ScatterChart>

                </ResponsiveContainer>

              )}

            </div>

          </section>


        </div>


        {/* =================================================
            FORM + RESULT
        ================================================= */}

        <div className="grid gap-8 lg:grid-cols-3">


          {/* FORM */}

          <section className="rounded-2xl bg-white p-6 shadow-sm lg:col-span-2">

            <div className="mb-6">

              <h3 className="text-xl font-semibold">

                Student Information

              </h3>

              <p className="mt-1 text-sm text-slate-500">

                Enter values within the specified ranges.

              </p>

            </div>


            {error && (

              <div className="mb-5 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700">

                <strong>Error:</strong>{" "}

                {error}

              </div>

            )}


            <form onSubmit={handleSubmit}>

              <div className="grid gap-5 md:grid-cols-2">

                {inputFields.map(
                  (field) => {

                    const Icon =
                      field.icon;

                    return (

                      <div
                        key={
                          field.name
                        }
                      >

                        <label className="mb-2 block text-sm font-medium text-slate-700">

                          {field.label}

                        </label>

                        <div className="relative">

                          <Icon
                            size={18}
                            className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
                          />

                          <input
                            type="number"
                            name={
                              field.name
                            }
                            value={
                              formData[
                                field.name
                              ]
                            }
                            onChange={
                              handleChange
                            }
                            placeholder={
                              field.placeholder
                            }
                            min={
                              field.min
                            }
                            max={
                              field.max
                            }
                            step={
                              field.step
                            }
                            required
                            className="w-full rounded-xl border border-slate-200 bg-slate-50 py-3 pl-10 pr-4 outline-none focus:border-blue-500 focus:bg-white focus:ring-2 focus:ring-blue-100"
                          />

                        </div>

                      </div>

                    );

                  }
                )}

              </div>


              <button
                type="submit"
                disabled={loading}
                className="mt-8 flex w-full items-center justify-center gap-2 rounded-xl bg-blue-600 px-6 py-3.5 font-semibold text-white hover:bg-blue-700 disabled:opacity-60"
              >

                {loading ? (

                  <>
                    <RefreshCw
                      size={20}
                      className="animate-spin"
                    />

                    Predicting...

                  </>

                ) : (

                  <>
                    <Brain size={20} />

                    Predict Performance

                  </>

                )}

              </button>

            </form>

          </section>


          {/* RESULT */}

          <section className="rounded-2xl bg-white p-6 shadow-sm">

            <h3 className="text-xl font-semibold">

              Prediction Result

            </h3>


            {!result ? (

              <div className="flex min-h-[350px] flex-col items-center justify-center text-center">

                <div className="rounded-full bg-blue-50 p-5 text-blue-600">

                  <Brain size={40} />

                </div>

                <h4 className="mt-5 font-semibold">

                  Ready for Prediction

                </h4>

                <p className="mt-2 text-sm text-slate-500">

                  Enter the student's details
                  and click Predict Performance.

                </p>

              </div>

            ) : (

              <div className="mt-6">

                <div className="rounded-2xl bg-blue-50 p-6 text-center">

                  <p className="text-sm font-medium text-blue-700">

                    Predicted Category

                  </p>

                  <h4 className="mt-2 text-3xl font-bold text-blue-700">

                    {result.prediction}

                  </h4>

                </div>


                <div className="mt-6">

                  <div className="mb-2 flex justify-between text-sm">

                    <span className="font-medium">

                      Confidence

                    </span>

                    <span className="font-bold text-blue-600">

                      {Number(
                        result.confidence
                      ).toFixed(2)}
                      %

                    </span>

                  </div>


                  <div className="h-3 overflow-hidden rounded-full bg-slate-100">

                    <div
                      className="h-full rounded-full bg-blue-600"
                      style={{
                        width: `${Math.min(
                          Number(
                            result.confidence
                          ),
                          100
                        )}%`,
                      }}
                    />

                  </div>

                </div>


                <div className="mt-7">

                  <h4 className="font-semibold">

                    AI Recommendations

                  </h4>

                  <div className="mt-3 space-y-3">

                    {result.recommendations.map(
                      (
                        recommendation,
                        index
                      ) => (

                        <div
                          key={index}
                          className="rounded-xl bg-slate-50 p-3 text-sm text-slate-600"
                        >

                          💡{" "}

                          {recommendation}

                        </div>

                      )
                    )}

                  </div>

                </div>

              </div>

            )}

          </section>

        </div>


        {/* =================================================
            HISTORY
        ================================================= */}

        <section className="mt-8 rounded-2xl bg-white p-6 shadow-sm">

          <div className="mb-6 flex items-center gap-3">

            <div className="rounded-xl bg-purple-50 p-3 text-purple-600">

              <History size={22} />

            </div>

            <div>

              <h3 className="text-xl font-semibold">

                Prediction History

              </h3>

              <p className="text-sm text-slate-500">

                Previous predictions stored in the database.

              </p>

            </div>

          </div>


          {history.length === 0 ? (

            <div className="rounded-xl bg-slate-50 p-8 text-center">

              No predictions recorded yet.

            </div>

          ) : (

            <div className="overflow-x-auto">

              <table className="w-full min-w-[800px] text-left">

                <thead>

                  <tr className="border-b">

                    <th className="px-4 py-3 text-xs uppercase text-slate-500">
                      Date
                    </th>

                    <th className="px-4 py-3 text-xs uppercase text-slate-500">
                      Study Hours
                    </th>

                    <th className="px-4 py-3 text-xs uppercase text-slate-500">
                      Attendance
                    </th>

                    <th className="px-4 py-3 text-xs uppercase text-slate-500">
                      Previous Score
                    </th>

                    <th className="px-4 py-3 text-xs uppercase text-slate-500">
                      Prediction
                    </th>

                    <th className="px-4 py-3 text-xs uppercase text-slate-500">
                      Confidence
                    </th>

                  </tr>

                </thead>


                <tbody>

                  {history
                    .slice(0, 10)
                    .map(
                      (item) => (

                        <tr
                          key={item.id}
                          className="border-b border-slate-100"
                        >

                          <td className="px-4 py-4 text-sm">
                            {item.created_at}
                          </td>

                          <td className="px-4 py-4 text-sm">
                            {item.study_hours}
                          </td>

                          <td className="px-4 py-4 text-sm">
                            {item.attendance_pct}%
                          </td>

                          <td className="px-4 py-4 text-sm">
                            {item.previous_score}
                          </td>

                          <td className="px-4 py-4">

                            <span
                              className={`rounded-full px-3 py-1 text-xs font-semibold ${getPredictionStyle(
                                item.prediction
                              )}`}
                            >

                              {item.prediction}

                            </span>

                          </td>

                          <td className="px-4 py-4 text-sm font-semibold text-blue-600">

                            {Number(
                              item.confidence
                            ).toFixed(2)}
                            %

                          </td>

                        </tr>

                      )
                    )}

                </tbody>

              </table>

            </div>

          )}

        </section>


        {/* FOOTER */}

        <footer className="mt-10 border-t border-slate-200 pt-6 text-center">

          <p className="text-sm text-slate-500">

            SmartPredict AI • AI-Based Student Performance Prediction System

          </p>

          <p className="mt-1 text-xs text-slate-400">

            React • Flask • Python • Machine Learning • SQLite

          </p>

        </footer>

      </main>

    </div>

  );

}


export default App;