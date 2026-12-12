"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { RotateCcw, Calculator, ArrowRight, Info } from "lucide-react";
import { PARTNER_ROI_DATA } from "@/data/biswanData";

const formatINR = (amount: number) =>
  "₹" + Math.round(amount).toLocaleString("en-IN");

export default function RoiCalculator() {
  const [modelType, setModelType] = useState<"normal" | "cngFirst">("normal");
  const [dailyPetrol, setDailyPetrol] = useState(2500);
  const [dailyDiesel, setDailyDiesel] = useState(3500);
  const [dailyCng, setDailyCng] = useState(6500);

  // Editable commission assumptions (defaulting to company-approved rates)
  const [petrolComm, setPetrolComm] = useState(3.5);
  const [dieselComm, setDieselComm] = useState(3.0);
  const [cngComm, setCngComm] = useState(3.0);

  // Non-fuel toggles & monthly inputs
  const [includeRestaurant, setIncludeRestaurant] = useState(true);
  const [restaurantMonthly, setRestaurantMonthly] = useState(50000);
  const [includeService, setIncludeService] = useState(true);
  const [serviceMonthly, setServiceMonthly] = useState(50000);
  const [lubricantMonthly, setLubricantMonthly] = useState(20000);
  const [otherNonFuelMonthly, setOtherNonFuelMonthly] = useState(70000); // Car Wash + Tyre + Store + Air

  // Operating expense & project cost for recovery estimate
  const [monthlyOpex, setMonthlyOpex] = useState(150000); // ₹18,00,000 / 12
  const [projectCostCr, setProjectCostCr] = useState(2.8);

  const handleModelSwitch = (mode: "normal" | "cngFirst") => {
    setModelType(mode);
    setCngComm(mode === "cngFirst" ? 3.5 : 3.0);
  };

  const handleReset = () => {
    setModelType("normal");
    setDailyPetrol(2500);
    setDailyDiesel(3500);
    setDailyCng(6500);
    setPetrolComm(3.5);
    setDieselComm(3.0);
    setCngComm(3.0);
    setIncludeRestaurant(true);
    setRestaurantMonthly(50000);
    setIncludeService(true);
    setServiceMonthly(50000);
    setLubricantMonthly(20000);
    setOtherNonFuelMonthly(70000);
    setMonthlyOpex(150000);
    setProjectCostCr(2.8);
  };

  const results = useMemo(() => {
    const dailyFuelMargin =
      dailyPetrol * petrolComm +
      dailyDiesel * dieselComm +
      dailyCng * cngComm;
    const monthlyFuelMargin = dailyFuelMargin * 30;
    const monthlyNonFuel =
      (includeRestaurant ? restaurantMonthly : 0) +
      (includeService ? serviceMonthly : 0) +
      lubricantMonthly +
      otherNonFuelMonthly;

    const monthlyGrossIncome = monthlyFuelMargin + monthlyNonFuel;
    const dailyGrossIncome = monthlyGrossIncome / 30;
    const annualGrossIncome = monthlyGrossIncome * 12;

    const annualOpex = monthlyOpex * 12;
    const monthlyProfit = monthlyGrossIncome - monthlyOpex;
    const annualProfit = annualGrossIncome - annualOpex;

    const projectCostINR = projectCostCr * 10000000;
    const recoveryYears =
      annualProfit > 0 ? projectCostINR / annualProfit : Infinity;

    return {
      dailyGrossIncome,
      monthlyFuelMargin,
      monthlyNonFuel,
      monthlyGrossIncome,
      annualGrossIncome,
      monthlyOpex,
      annualOpex,
      monthlyProfit,
      annualProfit,
      recoveryYears,
    };
  }, [
    dailyPetrol,
    dailyDiesel,
    dailyCng,
    petrolComm,
    dieselComm,
    cngComm,
    includeRestaurant,
    restaurantMonthly,
    includeService,
    serviceMonthly,
    lubricantMonthly,
    otherNonFuelMonthly,
    monthlyOpex,
    projectCostCr,
  ]);

  const fuelSharePct =
    results.monthlyGrossIncome > 0
      ? Math.round((results.monthlyFuelMargin / results.monthlyGrossIncome) * 100)
      : 0;
  const nonFuelSharePct = 100 - fuelSharePct;

  return (
    <div
      id="roi-calculator"
      className="bg-white border border-slate-200 rounded-md shadow-md overflow-hidden"
    >
      {/* Header Bar */}
      <div className="bg-[#0B2545] text-white px-6 py-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b-4 border-[#E5AC35]">
        <div>
          <div className="flex items-center gap-2 text-[#E5AC35] text-xs font-bold uppercase tracking-wider">
            <Calculator className="w-4 h-4" />
            <span>Interactive Dealership Dashboard</span>
          </div>
          <h3 className="font-heading text-xl sm:text-2xl font-extrabold mt-1">
            Live Dealer ROI &amp; Earnings Calculator
          </h3>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => handleModelSwitch("normal")}
            className={`px-4 py-2 rounded text-xs sm:text-sm font-bold transition-colors ${
              modelType === "normal"
                ? "bg-[#E5AC35] text-[#0B2545]"
                : "bg-white/10 text-white hover:bg-white/20"
            }`}
          >
            Normal Model
          </button>
          <button
            type="button"
            onClick={() => handleModelSwitch("cngFirst")}
            className={`px-4 py-2 rounded text-xs sm:text-sm font-bold transition-colors ${
              modelType === "cngFirst"
                ? "bg-[#168477] text-white"
                : "bg-white/10 text-white hover:bg-white/20"
            }`}
          >
            CNG First Model
          </button>
          <button
            type="button"
            onClick={handleReset}
            title="Reset to approved benchmark defaults"
            className="p-2 rounded bg-white/10 hover:bg-white/20 text-white transition-colors"
            aria-label="Reset calculator"
          >
            <RotateCcw className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Body Grid */}
      <div className="p-6 sm:p-8 grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Left Inputs */}
        <div className="lg:col-span-7 space-y-6">
          {/* Fuel Volume Sliders */}
          <div className="space-y-4">
            <h4 className="font-heading font-bold text-sm uppercase tracking-wider text-[#123B60]">
              1. Daily Fuel Sales Volume
            </h4>

            <div className="bg-[#F4F7FA] p-4 rounded-md border border-slate-200">
              <div className="flex justify-between text-sm font-semibold mb-1.5">
                <label htmlFor="petrol-slider" className="text-[#0B2545]">
                  Daily MS Petrol Sales (Litres)
                </label>
                <span className="text-[#168477] font-bold">
                  {dailyPetrol.toLocaleString("en-IN")} L / day
                </span>
              </div>
              <input
                id="petrol-slider"
                type="range"
                min={0}
                max={10000}
                step={250}
                value={dailyPetrol}
                onChange={(e) => setDailyPetrol(Number(e.target.value))}
                className="w-full accent-[#0B2545]"
              />
            </div>

            <div className="bg-[#F4F7FA] p-4 rounded-md border border-slate-200">
              <div className="flex justify-between text-sm font-semibold mb-1.5">
                <label htmlFor="diesel-slider" className="text-[#0B2545]">
                  Daily HSD Diesel Sales (Litres)
                </label>
                <span className="text-[#168477] font-bold">
                  {dailyDiesel.toLocaleString("en-IN")} L / day
                </span>
              </div>
              <input
                id="diesel-slider"
                type="range"
                min={0}
                max={12000}
                step={250}
                value={dailyDiesel}
                onChange={(e) => setDailyDiesel(Number(e.target.value))}
                className="w-full accent-[#0B2545]"
              />
            </div>

            <div className="bg-[#F4F7FA] p-4 rounded-md border border-slate-200">
              <div className="flex justify-between text-sm font-semibold mb-1.5">
                <label htmlFor="cng-slider" className="text-[#0B2545]">
                  Daily CNG Sales (Kg)
                </label>
                <span className="text-[#168477] font-bold">
                  {dailyCng.toLocaleString("en-IN")} Kg / day
                </span>
              </div>
              <input
                id="cng-slider"
                type="range"
                min={0}
                max={15000}
                step={250}
                value={dailyCng}
                onChange={(e) => setDailyCng(Number(e.target.value))}
                className="w-full accent-[#168477]"
              />
            </div>
          </div>

          {/* Editable Commission Assumptions */}
          <div className="space-y-3">
            <h4 className="font-heading font-bold text-sm uppercase tracking-wider text-[#123B60]">
              2. Illustrative Commission Assumptions (Editable)
            </h4>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <div>
                <label className="block text-xs font-semibold text-slate-600 mb-1">
                  Petrol (₹ / Litre)
                </label>
                <input
                  type="number"
                  step="0.1"
                  min="0"
                  value={petrolComm}
                  onChange={(e) => setPetrolComm(Number(e.target.value))}
                  className="w-full border border-slate-300 rounded px-3 py-2 text-sm font-semibold text-[#0B2545]"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-600 mb-1">
                  Diesel (₹ / Litre)
                </label>
                <input
                  type="number"
                  step="0.1"
                  min="0"
                  value={dieselComm}
                  onChange={(e) => setDieselComm(Number(e.target.value))}
                  className="w-full border border-slate-300 rounded px-3 py-2 text-sm font-semibold text-[#0B2545]"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-600 mb-1">
                  CNG (₹ / Kg)
                </label>
                <input
                  type="number"
                  step="0.1"
                  min="0"
                  value={cngComm}
                  onChange={(e) => setCngComm(Number(e.target.value))}
                  className="w-full border border-slate-300 rounded px-3 py-2 text-sm font-semibold text-[#0B2545]"
                />
              </div>
            </div>
          </div>

          {/* Non-Fuel Streams & Operating Costs */}
          <div className="space-y-3">
            <h4 className="font-heading font-bold text-sm uppercase tracking-wider text-[#123B60]">
              3. Non-Fuel Streams &amp; Operating Expenses (Monthly ₹)
            </h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="border border-slate-200 rounded p-3.5">
                <label className="flex items-center justify-between text-xs font-bold text-[#0B2545] mb-2">
                  <span>Mini Restaurant</span>
                  <input
                    type="checkbox"
                    checked={includeRestaurant}
                    onChange={(e) => setIncludeRestaurant(e.target.checked)}
                    className="accent-[#168477] w-4 h-4"
                  />
                </label>
                <input
                  type="number"
                  min="0"
                  step="5000"
                  disabled={!includeRestaurant}
                  value={restaurantMonthly}
                  onChange={(e) => setRestaurantMonthly(Number(e.target.value))}
                  className="w-full border border-slate-300 rounded px-3 py-1.5 text-sm disabled:bg-slate-100"
                />
              </div>

              <div className="border border-slate-200 rounded p-3.5">
                <label className="flex items-center justify-between text-xs font-bold text-[#0B2545] mb-2">
                  <span>Service Centre</span>
                  <input
                    type="checkbox"
                    checked={includeService}
                    onChange={(e) => setIncludeService(e.target.checked)}
                    className="accent-[#168477] w-4 h-4"
                  />
                </label>
                <input
                  type="number"
                  min="0"
                  step="5000"
                  disabled={!includeService}
                  value={serviceMonthly}
                  onChange={(e) => setServiceMonthly(Number(e.target.value))}
                  className="w-full border border-slate-300 rounded px-3 py-1.5 text-sm disabled:bg-slate-100"
                />
              </div>

              <div className="border border-slate-200 rounded p-3.5">
                <label className="block text-xs font-bold text-[#0B2545] mb-2">
                  Lubricants &amp; Engine Oils (₹/mo)
                </label>
                <input
                  type="number"
                  min="0"
                  step="5000"
                  value={lubricantMonthly}
                  onChange={(e) => setLubricantMonthly(Number(e.target.value))}
                  className="w-full border border-slate-300 rounded px-3 py-1.5 text-sm"
                />
              </div>

              <div className="border border-slate-200 rounded p-3.5">
                <label className="block text-xs font-bold text-[#0B2545] mb-2">
                  Other Non-Fuel (Car Wash/Store/Air)
                </label>
                <input
                  type="number"
                  min="0"
                  step="5000"
                  value={otherNonFuelMonthly}
                  onChange={(e) =>
                    setOtherNonFuelMonthly(Number(e.target.value))
                  }
                  className="w-full border border-slate-300 rounded px-3 py-1.5 text-sm"
                />
              </div>

              <div className="border border-slate-200 rounded p-3.5">
                <label className="block text-xs font-bold text-[#0B2545] mb-2">
                  Est. Monthly Operating Expenses (₹)
                </label>
                <input
                  type="number"
                  min="0"
                  step="10000"
                  value={monthlyOpex}
                  onChange={(e) => setMonthlyOpex(Number(e.target.value))}
                  className="w-full border border-slate-300 rounded px-3 py-1.5 text-sm"
                />
              </div>

              <div className="border border-slate-200 rounded p-3.5">
                <label className="block text-xs font-bold text-[#0B2545] mb-2">
                  Outlet Project Cost (₹ Crore)
                </label>
                <select
                  value={projectCostCr}
                  onChange={(e) => setProjectCostCr(Number(e.target.value))}
                  className="w-full border border-slate-300 rounded px-3 py-1.5 text-sm bg-white"
                >
                  <option value={3.2}>NH Mega Plaza (₹3.20 Cr)</option>
                  <option value={2.8}>SH Highway Prime (₹2.80 Cr)</option>
                  <option value={2.5}>Prime City Station (₹2.50 Cr)</option>
                  <option value={1.9}>Gramin Shakti Center (₹1.90 Cr)</option>
                </select>
              </div>
            </div>
          </div>
        </div>

        {/* Right Results Dashboard */}
        <div className="lg:col-span-5 space-y-5">
          <div className="bg-[#0B2545] text-white rounded-md p-6 space-y-5 shadow-inner">
            <div className="flex items-center justify-between border-b border-white/15 pb-3">
              <span className="text-xs font-bold uppercase tracking-wider text-[#E5AC35]">
                Indicative Results ({modelType === "normal" ? "Normal" : "CNG First"})
              </span>
              <span className="text-xs text-slate-300">30 Days / Month</span>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="bg-white/10 rounded p-3.5">
                <p className="text-[11px] text-slate-300">Est. Daily Gross</p>
                <p className="font-heading text-lg font-extrabold text-white mt-0.5">
                  {formatINR(results.dailyGrossIncome)}
                </p>
              </div>
              <div className="bg-white/10 rounded p-3.5">
                <p className="text-[11px] text-slate-300">Est. Monthly Gross</p>
                <p className="font-heading text-lg font-extrabold text-[#E5AC35] mt-0.5">
                  {formatINR(results.monthlyGrossIncome)}
                </p>
              </div>
              <div className="bg-white/10 rounded p-3.5">
                <p className="text-[11px] text-slate-300">Est. Annual Gross</p>
                <p className="font-heading text-lg font-extrabold text-white mt-0.5">
                  {formatINR(results.annualGrossIncome)}
                </p>
              </div>
              <div className="bg-white/10 rounded p-3.5">
                <p className="text-[11px] text-slate-300">Annual Operating Exp.</p>
                <p className="font-heading text-lg font-extrabold text-slate-200 mt-0.5">
                  {formatINR(results.annualOpex)}
                </p>
              </div>
            </div>

            {/* Net Operating Profit Highlight */}
            <div className="bg-[#168477] rounded-md p-4 space-y-2">
              <div className="flex justify-between items-baseline">
                <span className="text-xs font-semibold text-white/90">
                  Est. Monthly Operating Profit
                </span>
                <span className="font-heading text-xl font-extrabold text-white">
                  {formatINR(results.monthlyProfit)}
                </span>
              </div>
              <div className="flex justify-between items-baseline border-t border-white/20 pt-2">
                <span className="text-xs font-semibold text-white/90">
                  Est. Annual Operating Profit
                </span>
                <span className="font-heading text-xl font-extrabold text-[#E5AC35]">
                  {formatINR(results.annualProfit)}
                </span>
              </div>
            </div>

            {/* Income Mix Visual Bar */}
            <div className="space-y-2">
              <div className="flex justify-between text-xs text-slate-300">
                <span>Fuel Margin Share ({fuelSharePct}%)</span>
                <span>Non-Fuel Share ({nonFuelSharePct}%)</span>
              </div>
              <div className="w-full h-3 bg-white/15 rounded-full overflow-hidden flex">
                <div
                  className="bg-[#E5AC35] h-full transition-all"
                  style={{ width: `${fuelSharePct}%` }}
                />
                <div
                  className="bg-[#168477] h-full transition-all"
                  style={{ width: `${nonFuelSharePct}%` }}
                />
              </div>
            </div>

            {/* Investment Recovery Estimate */}
            <div className="bg-white/5 border border-white/15 rounded p-4 flex items-center justify-between">
              <span className="text-xs text-slate-300">
                Indicative Recovery Period
              </span>
              <span className="font-heading font-extrabold text-base text-[#E5AC35]">
                {Number.isFinite(results.recoveryYears)
                  ? `~${results.recoveryYears.toFixed(1)} Years`
                  : "N/A"}
              </span>
            </div>

            <Link
              href="/apply-contact"
              className="w-full inline-flex items-center justify-center gap-2 bg-[#E5AC35] hover:bg-[#d49b26] text-[#0B2545] font-bold py-3 rounded-md text-sm transition-colors"
            >
              <span>Apply for Dealership Now</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="bg-[#FEF9EC] border border-[#E5AC35] rounded-md p-4 flex items-start gap-2.5 text-xs text-[#0B2545] leading-relaxed">
            <Info className="w-4 h-4 text-[#E5AC35] shrink-0 mt-0.5" />
            <p>{PARTNER_ROI_DATA.roiDisclaimer}</p>
          </div>
        </div>
      </div>
    </div>
  );
}
