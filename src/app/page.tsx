"use client";
import { useState } from "react";

export default function ExpenseAuditPage() {
  const [monthlyIncome, setMonthlyIncome] = useState("");
  const [expenseCategories, setExpenseCategories] = useState("");
  const [receiptData, setReceiptData] = useState("");
  const [timePeriod, setTimePeriod] = useState("Last 3 Months");
  const [housing, setHousing] = useState("");
  const [transportation, setTransportation] = useState("");
  const [food, setFood] = useState("");
  const [utilities, setUtilities] = useState("");
  const [notes, setNotes] = useState("");
  const [output, setOutput] = useState("");
  const [loading, setLoading] = useState(false);

  const handleGenerate = async () => {
    setLoading(true);
    try {
      const res = await fetch("/api/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ monthlyIncome, expenseCategories, receiptData, timePeriod, housing, transportation, food, utilities, notes }),
      });
      const data = await res.json();
      setOutput(data.output || "No output generated.");
    } catch { setOutput("Error generating expense audit."); }
    finally { setLoading(false); }
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-900 via-gray-950 to-gray-900 text-white">
      <div className="max-w-5xl mx-auto px-4 py-10">
        <div className="text-center mb-10">
          <h1 className="text-4xl font-bold mb-2" style={{ color: "hsl(210deg, 70%, 55%)" }}>AI Expense Audit Analyzer</h1>
          <p className="text-gray-400">Audit your spending, find savings, and optimize your cash flow</p>
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div className="bg-gray-800/60 border border-gray-700 rounded-2xl p-6 space-y-5">
            <div>
              <h2 className="text-lg font-semibold text-gray-200 mb-3">Income & Expense Details</h2>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="text-xs text-gray-400 uppercase tracking-wide">Monthly Income ($)</label>
                  <input type="number" value={monthlyIncome} onChange={(e) => setMonthlyIncome(e.target.value)} placeholder="7500" className="w-full bg-gray-700 border border-gray-600 rounded-lg px-3 py-2 text-white mt-1 text-sm" />
                </div>
                <div>
                  <label className="text-xs text-gray-400 uppercase tracking-wide">Audit Period</label>
                  <select value={timePeriod} onChange={(e) => setTimePeriod(e.target.value)} className="w-full bg-gray-700 border border-gray-600 rounded-lg px-3 py-2 text-white mt-1 text-sm">
                    <option>Last Month</option><option>Last 3 Months</option>
                    <option>Last 6 Months</option><option>Last Year</option>
                  </select>
                </div>
                <div>
                  <label className="text-xs text-gray-400 uppercase tracking-wide">Housing ($/mo)</label>
                  <input type="number" value={housing} onChange={(e) => setHousing(e.target.value)} placeholder="1800" className="w-full bg-gray-700 border border-gray-600 rounded-lg px-3 py-2 text-white mt-1 text-sm" />
                </div>
                <div>
                  <label className="text-xs text-gray-400 uppercase tracking-wide">Transportation ($/mo)</label>
                  <input type="number" value={transportation} onChange={(e) => setTransportation(e.target.value)} placeholder="400" className="w-full bg-gray-700 border border-gray-600 rounded-lg px-3 py-2 text-white mt-1 text-sm" />
                </div>
                <div>
                  <label className="text-xs text-gray-400 uppercase tracking-wide">Food & Groceries ($/mo)</label>
                  <input type="number" value={food} onChange={(e) => setFood(e.target.value)} placeholder="600" className="w-full bg-gray-700 border border-gray-600 rounded-lg px-3 py-2 text-white mt-1 text-sm" />
                </div>
                <div>
                  <label className="text-xs text-gray-400 uppercase tracking-wide">Utilities ($/mo)</label>
                  <input type="number" value={utilities} onChange={(e) => setUtilities(e.target.value)} placeholder="150" className="w-full bg-gray-700 border border-gray-600 rounded-lg px-3 py-2 text-white mt-1 text-sm" />
                </div>
                <div className="col-span-2">
                  <label className="text-xs text-gray-400 uppercase tracking-wide">Additional Expense Categories</label>
                  <textarea value={expenseCategories} onChange={(e) => setExpenseCategories(e.target.value)} rows={2} placeholder="Entertainment: $200&#10;Subscriptions: $150&#10;Healthcare: $100&#10;Personal: $150" className="w-full bg-gray-700 border border-gray-600 rounded-lg px-3 py-2 text-white mt-1 text-sm resize-none" />
                </div>
                <div className="col-span-2">
                  <label className="text-xs text-gray-400 uppercase tracking-wide">Receipt Data (paste transaction data)</label>
                  <textarea value={receiptData} onChange={(e) => setReceiptData(e.target.value)} rows={3} placeholder="Paste transaction history, bank statements, or receipt data here..." className="w-full bg-gray-700 border border-gray-600 rounded-lg px-3 py-2 text-white mt-1 text-sm resize-none font-mono" />
                </div>
              </div>
            </div>
            <div>
              <label className="text-xs text-gray-400 uppercase tracking-wide">Additional Notes</label>
              <textarea value={notes} onChange={(e) => setNotes(e.target.value)} rows={2} placeholder="Financial goals, debt obligations, irregular income, upcoming large expenses..." className="w-full bg-gray-700 border border-gray-600 rounded-lg px-3 py-2 text-white text-sm resize-none mt-1" />
            </div>
            <button onClick={handleGenerate} disabled={loading} className="w-full py-3 rounded-xl font-semibold text-white transition disabled:opacity-50" style={{ backgroundColor: "hsl(210deg, 70%, 55%)" }}>
              {loading ? "Auditing..." : "Generate Expense Audit Report"}
            </button>
          </div>
          <div>
            {output ? (
              <div className="bg-gray-800/60 border border-gray-700 rounded-2xl p-6">
                <div className="flex items-center justify-between mb-4">
                  <h2 className="text-lg font-semibold text-gray-200">Expense Audit Report</h2>
                  <button onClick={() => navigator.clipboard.writeText(output)} className="text-xs px-3 py-1 bg-gray-700 text-gray-300 rounded-lg hover:bg-gray-600 transition">📋 Copy</button>
                </div>
                <pre className="text-sm text-gray-300 whitespace-pre-wrap font-mono leading-relaxed">{output}</pre>
              </div>
            ) : (
              <div className="bg-gray-800/40 border border-dashed border-gray-700 rounded-2xl p-12 flex items-center justify-center">
                <p className="text-gray-500 text-center">Your expense audit report will appear here</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
