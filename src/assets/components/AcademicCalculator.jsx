import React, { useMemo, useState } from "react";

import { evaluate, matrix, multiply, det, inv } from "mathjs";

import Plot from "react-plotly.js";

import { motion } from "framer-motion";

import {
  FaCalculator,
  FaChartLine,
  FaTable,
  FaVectorSquare,
  FaChartBar,
  FaHistory,
  FaMoon,
  FaSun,
  FaEquals,
  FaTrash,
} from "react-icons/fa";

// ======================================
// MAIN COMPONENT
// ======================================

export default function AcademicCalculator({ dark }) {
  const [activeTab, setActiveTab] = useState("scientific");

  const [history, setHistory] = useState([]);

  const theme = useMemo(() => {
    return dark
      ? {
          bg: "bg-[#020617]",
          card: "bg-[#0f172a]",
          soft: "bg-[#1e293b]",
          input: "bg-[#020617]",
          border: "border-slate-800",
          text: "text-white",
          muted: "text-slate-400",
          primary: "bg-indigo-600 hover:bg-indigo-700",
          secondary: "bg-slate-700 hover:bg-slate-600",
        }
      : {
          bg: "bg-slate-100",
          card: "bg-white",
          soft: "bg-slate-200",
          input: "bg-white",
          border: "border-slate-300",
          text: "text-black",
          muted: "text-slate-500",
          primary: "bg-indigo-500 hover:bg-indigo-600",
          secondary: "bg-slate-300 hover:bg-slate-400",
        };
  }, [dark]);

  const tabs = [
    {
      id: "scientific",
      title: "Scientific",
      icon: <FaCalculator />,
    },
    {
      id: "matrix",
      title: "Matrix",
      icon: <FaTable />,
    },
    {
      id: "vector",
      title: "Vector",
      icon: <FaVectorSquare />,
    },
    {
      id: "statistics",
      title: "Statistics",
      icon: <FaChartBar />,
    },
    {
      id: "graph",
      title: "Graph",
      icon: <FaChartLine />,
    },
  ];

  return (
    <div
      className={`min-h-screen md:pt-20 ${theme.bg} ${theme.text} transition-all`}
    >
      <div className="flex flex-col lg:flex-row">
        {/* ======================================
            SIDEBAR
        ====================================== */}

        <div className={`w-full lg:w-72 border-r ${theme.border} p-5`}>
          {/* LOGO */}
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-black">Unihelp</h1>

              <p className={`text-sm ${theme.muted}`}>Academic Calculator</p>
            </div>

            <button
              onClick={() => setDark(!dark)}
              className={`p-3 rounded-2xl ${theme.soft}`}
            >
              {dark ? <FaSun /> : <FaMoon />}
            </button>
          </div>

          {/* NAVIGATION */}
          <div className="mt-10 space-y-3">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`w-full flex items-center gap-4 p-4 rounded-2xl transition-all
                ${
                  activeTab === tab.id
                    ? `${theme.primary} text-white`
                    : `${theme.soft}`
                }`}
              >
                <span className="text-lg">{tab.icon}</span>

                <span className="font-semibold">{tab.title}</span>
              </button>
            ))}
          </div>

          {/* HISTORY */}
          <div className="mt-10">
            <div className="flex items-center gap-2 mb-4">
              <FaHistory />

              <h2 className="font-bold">History</h2>
            </div>

            <div className="space-y-2 max-h-[300px] overflow-auto">
              {history.length === 0 && (
                <p className={`text-sm ${theme.muted}`}>No history yet</p>
              )}

              {history.map((item, index) => (
                <div key={index} className={`p-3 rounded-xl ${theme.soft}`}>
                  <p className="text-sm break-all">{item}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* ======================================
            MAIN CONTENT
        ====================================== */}

        <div className="flex-1 p-4 md:p-8">
          <motion.div
            key={activeTab}
            initial={{
              opacity: 0,
              y: 20,
            }}
            animate={{
              opacity: 1,
              y: 0,
            }}
            transition={{
              duration: 0.3,
            }}
          >
            {activeTab === "scientific" && (
              <ScientificCalculator theme={theme} setHistory={setHistory} />
            )}

            {activeTab === "matrix" && <MatrixCalculator theme={theme} />}

            {activeTab === "vector" && <VectorCalculator theme={theme} />}

            {activeTab === "statistics" && (
              <StatisticsCalculator theme={theme} />
            )}

            {activeTab === "graph" && (
              <GraphCalculator theme={theme} dark={dark} />
            )}
          </motion.div>
        </div>
      </div>
    </div>
  );
}

// ======================================
// SCIENTIFIC CALCULATOR
// ======================================

function ScientificCalculator({ theme, setHistory }) {
  const [expression, setExpression] = useState("");

  const [result, setResult] = useState("0");

  const buttons = [
    "sin(",
    "cos(",
    "tan(",
    "sqrt(",
    "7",
    "8",
    "9",
    "/",
    "4",
    "5",
    "6",
    "*",
    "1",
    "2",
    "3",
    "-",
    "0",
    ".",
    "^",
    "+",
    "(",
    ")",
    "log(",
    "pi",
  ];

  const calculate = () => {
    try {
      const res = evaluate(expression);

      setResult(res.toString());

      setHistory((prev) => [`${expression} = ${res}`, ...prev]);
    } catch {
      setResult("Error");
    }
  };

  return (
    <div className="grid xl:grid-cols-2 gap-8">
      {/* CALCULATOR */}
      <div className={`rounded-3xl p-5 ${theme.card} border ${theme.border}`}>
        {/* SCREEN */}
        <div
          className={`rounded-3xl p-6 ${theme.input} border ${theme.border}`}
        >
          <div className={`text-right text-lg ${theme.muted}`}>
            {expression || "0"}
          </div>

          <div className="text-right text-4xl font-black mt-3 break-all">
            {result}
          </div>
        </div>

        {/* BUTTONS */}
        <div className="grid grid-cols-4 sm:grid-cols-4 gap-3 mt-6">
          {buttons.map((btn) => (
            <button
              key={btn}
              onClick={() => setExpression(expression + btn)}
              className={`h-16 rounded-2xl font-bold text-lg transition-all active:scale-95
              ${
                ["+", "-", "*", "/"].includes(btn)
                  ? "bg-orange-500 hover:bg-orange-600 text-white"
                  : `${theme.soft}`
              }`}
            >
              {btn}
            </button>
          ))}

          <button
            onClick={() => setExpression("")}
            className="h-16 rounded-2xl bg-red-500 hover:bg-red-600 text-white font-bold"
          >
            <FaTrash className="mx-auto" />
          </button>

          <button
            onClick={calculate}
            className="col-span-3 h-16 rounded-2xl bg-indigo-600 hover:bg-indigo-700 text-white font-black text-xl flex items-center justify-center gap-3"
          >
            <FaEquals />
            Calculate
          </button>
        </div>
      </div>

      {/* QUICK FORMULAS */}
      <div className={`rounded-3xl p-6 ${theme.card} border ${theme.border}`}>
        <h2 className="text-2xl font-black mb-6">Engineering Formulas</h2>

        <div className="grid gap-4">
          {[
            "F = ma",
            "E = mc²",
            "PV = nRT",
            "a² + b² = c²",
            "V = IR",
            "sin²x + cos²x = 1",
          ].map((formula) => (
            <div key={formula} className={`p-5 rounded-2xl ${theme.soft}`}>
              <p className="text-lg font-semibold">{formula}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

// ======================================
// MATRIX CALCULATOR
// ======================================

function MatrixCalculator({ theme }) {
  const [A, setA] = useState("1,2\n3,4");

  const [B, setB] = useState("5,6\n7,8");

  const [result, setResult] = useState("");

  const parseMatrix = (text) =>
    text.split("\n").map((row) => row.split(",").map(Number));

  const operate = (type) => {
    try {
      const mA = matrix(parseMatrix(A));

      const mB = matrix(parseMatrix(B));

      let res;

      if (type === "multiply") res = multiply(mA, mB);

      if (type === "det") res = det(mA);

      if (type === "inverse") res = inv(mA);

      setResult(JSON.stringify(res, null, 2));
    } catch {
      setResult("Invalid Matrix");
    }
  };

  return (
    <div className="grid xl:grid-cols-2 gap-8">
      <div className="space-y-5">
        <textarea
          rows={6}
          value={A}
          onChange={(e) => setA(e.target.value)}
          className={`w-full rounded-3xl p-5 ${theme.card} border ${theme.border}`}
        />

        <textarea
          rows={6}
          value={B}
          onChange={(e) => setB(e.target.value)}
          className={`w-full rounded-3xl p-5 ${theme.card} border ${theme.border}`}
        />

        <div className="grid md:grid-cols-3 gap-4">
          <button
            onClick={() => operate("multiply")}
            className={`p-5 rounded-2xl ${theme.primary} text-white font-bold`}
          >
            Multiply
          </button>

          <button
            onClick={() => operate("det")}
            className={`p-5 rounded-2xl ${theme.primary} text-white font-bold`}
          >
            Determinant
          </button>

          <button
            onClick={() => operate("inverse")}
            className={`p-5 rounded-2xl ${theme.primary} text-white font-bold`}
          >
            Inverse
          </button>
        </div>
      </div>

      <div className={`rounded-3xl p-6 ${theme.card} border ${theme.border}`}>
        <pre className="whitespace-pre-wrap overflow-auto">{result}</pre>
      </div>
    </div>
  );
}

// ======================================
// VECTOR CALCULATOR
// ======================================

function VectorCalculator({ theme }) {
  const [v1, setV1] = useState("1,2,3");

  const [v2, setV2] = useState("4,5,6");

  const [result, setResult] = useState("");

  const parse = (v) => v.split(",").map(Number);

  const dot = () => {
    const a = parse(v1);

    const b = parse(v2);

    const res = a.reduce((sum, val, i) => sum + val * b[i], 0);

    setResult(`Dot Product = ${res}`);
  };

  const magnitude = () => {
    const a = parse(v1);

    const res = Math.sqrt(a.reduce((sum, val) => sum + val * val, 0));

    setResult(`Magnitude = ${res}`);
  };

  return (
    <div className="grid xl:grid-cols-2 gap-8">
      <div className="space-y-5">
        <input
          value={v1}
          onChange={(e) => setV1(e.target.value)}
          className={`w-full p-5 rounded-3xl ${theme.card} border ${theme.border}`}
        />

        <input
          value={v2}
          onChange={(e) => setV2(e.target.value)}
          className={`w-full p-5 rounded-3xl ${theme.card} border ${theme.border}`}
        />

        <div className="grid md:grid-cols-2 gap-4">
          <button
            onClick={dot}
            className={`p-5 rounded-2xl ${theme.primary} text-white font-bold`}
          >
            Dot Product
          </button>

          <button
            onClick={magnitude}
            className={`p-5 rounded-2xl ${theme.primary} text-white font-bold`}
          >
            Magnitude
          </button>
        </div>
      </div>

      <div className={`rounded-3xl p-6 ${theme.card} border ${theme.border}`}>
        <h2 className="text-2xl font-black mb-4">Result</h2>

        <div className="text-3xl font-bold">{result}</div>
      </div>
    </div>
  );
}

// ======================================
// STATISTICS CALCULATOR
// ======================================

function StatisticsCalculator({ theme }) {
  const [data, setData] = useState("1,2,3,4,5");

  const [stats, setStats] = useState(null);

  const calculate = () => {
    const arr = data.split(",").map(Number);

    const mean = arr.reduce((a, b) => a + b, 0) / arr.length;

    const variance = arr.reduce((a, b) => a + (b - mean) ** 2, 0) / arr.length;

    const std = Math.sqrt(variance);

    setStats({
      mean,
      variance,
      std,
    });
  };

  return (
    <div className="grid xl:grid-cols-2 gap-8">
      <div>
        <textarea
          rows={8}
          value={data}
          onChange={(e) => setData(e.target.value)}
          className={`w-full rounded-3xl p-5 ${theme.card} border ${theme.border}`}
        />

        <button
          onClick={calculate}
          className={`mt-5 w-full p-5 rounded-2xl ${theme.primary} text-white font-black`}
        >
          Calculate Statistics
        </button>
      </div>

      <div className={`rounded-3xl p-6 ${theme.card} border ${theme.border}`}>
        {stats && (
          <div className="space-y-6">
            <div>
              <h3 className={`text-sm ${theme.muted}`}>Mean</h3>

              <p className="text-3xl font-black">{stats.mean}</p>
            </div>

            <div>
              <h3 className={`text-sm ${theme.muted}`}>Variance</h3>

              <p className="text-3xl font-black">{stats.variance}</p>
            </div>

            <div>
              <h3 className={`text-sm ${theme.muted}`}>Standard Deviation</h3>

              <p className="text-3xl font-black">{stats.std}</p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

// ======================================
// GRAPH CALCULATOR
// ======================================

function GraphCalculator({ theme, dark }) {
  const [equation, setEquation] = useState("x^2");

  const x = Array.from({ length: 200 }, (_, i) => i - 100);

  const y = x.map((val) => {
    try {
      return evaluate(equation, {
        x: val,
      });
    } catch {
      return 0;
    }
  });

  return (
    <div className="space-y-6">
      <input
        value={equation}
        onChange={(e) => setEquation(e.target.value)}
        className={`w-full p-5 rounded-3xl ${theme.card} border ${theme.border}`}
        placeholder="Example: x^2"
      />

      <div className={`rounded-3xl overflow-hidden border ${theme.border}`}>
        <Plot
          data={[
            {
              x,
              y,
              type: "scatter",
              mode: "lines",
              line: {
                color: "#6366f1",
              },
            },
          ]}
          layout={{
            autosize: true,

            paper_bgcolor: dark ? "#0f172a" : "#ffffff",

            plot_bgcolor: dark ? "#0f172a" : "#ffffff",

            font: {
              color: dark ? "#ffffff" : "#000000",
            },

            margin: {
              t: 20,
              l: 40,
              r: 20,
              b: 40,
            },
          }}
          style={{
            width: "100%",
            height: "600px",
          }}
          useResizeHandler
        />
      </div>
    </div>
  );
}
