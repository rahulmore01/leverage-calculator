// Leverage Calculator - Next.js (TypeScript + React + Tailwind)
// Save as: /app/leverage/page.tsx (if using Next.js App Router)
// or /pages/leverage.tsx (if using Pages Router)
// Requirements: Tailwind CSS enabled in your Next.js project.

"use client";

import { useState } from "react";

export default function LeverageCalculatorPage() {
  const [capital, setCapital] = useState<number>(1.5);
  const [risk, setRisk] = useState<number>(0.45);
  const [stoploss, setStoploss] = useState<number>(1); // percent: 1 means 1%

  const parseNumber = (v: unknown): number => {
    const n = parseFloat(String(v));
    return Number.isFinite(n) ? n : 0;
  };

  const riskPercent = (): number => {
    const c = parseNumber(capital);
    const r = parseNumber(risk);
    return c === 0 ? 0 : (r / c) * 100;
  };

  const leverage = (): number | null => {
    const sl = parseNumber(stoploss);
    if (sl === 0) return null;
    const rp = riskPercent();
    return rp / sl;
  };

  const formattedLeverage = (): string => {
    const lev = leverage();
    if (lev === null) return "—";
    if (!Number.isFinite(lev)) return "—";
    return `${Number(lev).toFixed(2)}x`;
  };

  const presetSLs: number[] = [0.25, 0.5, 1, 2, 5];

  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center p-6">
      <div className="w-full max-w-xl bg-white shadow-lg rounded-2xl p-6">
        <h1 className="text-2xl font-semibold mb-2 text-gray-700">
          Leverage Calculator
        </h1>
        <p className="text-sm text-gray-600 mb-6">
          Quickly compute required leverage so your max loss stays fixed.
        </p>

        <div className="grid grid-cols-1 gap-4">
          <label className="flex flex-col">
            <span className="text-sm text-gray-700 ">
              Capital per trade (USD)
            </span>
            <input
              type="number"
              step="0.01"
              value={capital}
              onChange={(e) => setCapital(parseNumber(e.target.value))}
              className="mt-1 p-3 rounded-lg border border-gray-200 outline-none focus:ring-2 focus:ring-indigo-200 text-gray-700"
            />
          </label>

          <label className="flex flex-col">
            <span className="text-sm text-gray-700">Risk per trade (USD)</span>
            <input
              type="number"
              step="0.01"
              value={risk}
              onChange={(e) => setRisk(parseNumber(e.target.value))}
              className="mt-1 p-3 rounded-lg border border-gray-200 outline-none focus:ring-2 focus:ring-indigo-200 text-gray-700"
            />
          </label>

          <label className="flex flex-col">
            <div className="flex items-center justify-between">
              <span className="text-sm text-gray-700">Stoploss (%)</span>
              <div className="text-xs text-gray-500 ">
                Enter percent (e.g. 0.5 = 0.5%)
              </div>
            </div>
            <input
              type="number"
              step="0.01"
              value={stoploss}
              onChange={(e) => setStoploss(parseNumber(e.target.value))}
              className="mt-1 p-3 rounded-lg border border-gray-200 outline-none focus:ring-2 focus:ring-indigo-200 text-gray-700"
            />
          </label>

          <div className="flex items-center gap-2">
            {presetSLs.map((s) => (
              <button
                key={s}
                onClick={() => setStoploss(s)}
                className="text-sm px-3 py-2 bg-gray-100 rounded-md hover:bg-gray-200 text-gray-700"
              >
                {s}%
              </button>
            ))}
          </div>

          <div className="mt-4 p-4 rounded-lg bg-indigo-50 border border-indigo-100">
            <div className="flex items-center justify-between">
              <div>
                <div className="text-sm text-gray-600">Calculated Leverage</div>
                <div className="text-2xl font-semibold mt-1 text-gray-700">
                  {formattedLeverage()}
                </div>
              </div>

              <div className="text-right text-sm text-gray-600">
                <div>
                  Risk %:{" "}
                  <span className="font-medium">
                    {riskPercent().toFixed(2)}%
                  </span>
                </div>
                <div className="mt-1">
                  Formula:{" "}
                  <code className="bg-white px-2 py-1 rounded">
                    Leverage = (Risk ÷ Capital)% ÷ Stoploss%
                  </code>
                </div>
              </div>
            </div>

            <div className="mt-3 text-xs text-gray-600">
              Notes: If result is very large, your exchange might not allow that
              leverage or position size. Use responsibly.
            </div>
          </div>

          <div className="flex gap-2">
            <button
              onClick={() => {
                const lev = leverage();
                if (lev === null) return;
                navigator.clipboard
                  ?.writeText(`${Number(lev).toFixed(4)}x`)
                  .then(() => {
                    alert("Leverage copied to clipboard");
                  });
              }}
              className="px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700"
            >
              Copy leverage
            </button>

            <button
              onClick={() => {
                setCapital(1.5);
                setRisk(0.45);
                setStoploss(1);
              }}
              className="px-4 py-2 border border-gray-200 rounded-lg hover:bg-gray-50"
            >
              Reset defaults
            </button>
          </div>
        </div>

        <div className="mt-6 text-xs text-gray-500">
          Implementation note: This is a simple frontend calculator — it does
          not talk to exchanges and does not place orders. Always double-check
          values on your exchange before opening a position.
        </div>
      </div>
    </div>
  );
}
