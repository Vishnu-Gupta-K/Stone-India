import React, { useState, useMemo } from 'react';
import './ROICalculator.css';

const CHEMISTRY = {
  'NMC 72V': { cycleLife: 3000, efficiency: 0.94, costPerKwh: 18500 },
  'LFP 48V': { cycleLife: 2500, efficiency: 0.92, costPerKwh: 16000 },
  'BESS 500V':{ cycleLife: 6000, efficiency: 0.942,costPerKwh: 14000 },
};

const SEGMENTS = {
  'E-Scooter / 2W':    { capacity: 2.5,  drivingKm: 80,  chargesPerDay: 1 },
  'E-Rickshaw / 3W':   { capacity: 7.5,  drivingKm: 120, chargesPerDay: 2 },
  'Electric Bus':      { capacity: 120,  drivingKm: 250, chargesPerDay: 1 },
  'Cargo / Commercial':{ capacity: 60,   drivingKm: 200, chargesPerDay: 1 },
  'Grid BESS':         { capacity: 1000, drivingKm: 0,   chargesPerDay: 1 },
};

function Gauge({ pct, label, color = '#b88e4c' }) {
  const r = 40, c = 2 * Math.PI * r;
  const dash = (pct / 100) * c * 0.75; // 270° arc
  return (
    <div className="roi-gauge">
      <svg viewBox="0 0 100 100" className="roi-gauge-svg">
        <circle cx="50" cy="50" r={r} fill="none" stroke="rgba(255,255,255,0.05)" strokeWidth="8"
          strokeDasharray={`${c * 0.75} ${c * 0.25}`} strokeLinecap="round"
          transform="rotate(135 50 50)" />
        <circle cx="50" cy="50" r={r} fill="none" stroke={color} strokeWidth="8"
          strokeDasharray={`${dash} ${c}`} strokeLinecap="round"
          transform="rotate(135 50 50)"
          style={{ transition: 'stroke-dasharray 0.8s cubic-bezier(.22,1,.36,1)', filter: `drop-shadow(0 0 4px ${color}80)` }} />
        <defs>
          <linearGradient id={`g${label}`} x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#b88e4c" />
            <stop offset="100%" stopColor="#c57b57" />
          </linearGradient>
        </defs>
      </svg>
      <div className="roi-gauge-inner">
        <div className="roi-gauge-pct">{Math.round(pct)}%</div>
        <div className="roi-gauge-lbl">{label}</div>
      </div>
    </div>
  );
}

export default function ROICalculator() {
  const [segment,   setSegment]   = useState('E-Rickshaw / 3W');
  const [chemistry, setChemistry] = useState('NMC 72V');
  const [units,     setUnits]     = useState(10);
  const [dieselKm,  setDieselKm]  = useState(15);   // km per litre
  const [dieselPrice,setDieselP]  = useState(106);  // ₹/litre
  const [elecPrice, setElecPrice] = useState(8);    // ₹/kWh

  const result = useMemo(() => {
    const seg  = SEGMENTS[segment];
    const chem = CHEMISTRY[chemistry];

    const batteryCapacity   = seg.capacity;                           // kWh per unit
    const totalCapacity     = batteryCapacity * units;                // kWh
    const batteryCost       = totalCapacity * chem.costPerKwh;        // ₹ total CAPEX
    const energyPerKm       = batteryCapacity / (seg.drivingKm || 1); // kWh/km
    const annualKm          = seg.drivingKm * 300 * units;            // per year total

    // Annual diesel equivalent cost
    const annualDieselCost  = segment === 'Grid BESS' ? 0
      : (annualKm / dieselKm) * dieselPrice;

    // Annual electricity cost
    const annualElecCost    = totalCapacity * seg.chargesPerDay * 300 * elecPrice / chem.efficiency;

    const annualSaving      = annualDieselCost - annualElecCost;
    const paybackYears      = annualSaving > 0 ? batteryCost / annualSaving : 99;
    const tenYearSaving     = annualSaving * 10 - batteryCost;
    const co2Saved          = annualKm * (0.18 - 0.008) * 10; // kg CO₂ over 10 years (diesel vs EV)
    const roiPct            = batteryCost > 0 ? (tenYearSaving / batteryCost) * 100 : 0;
    const savingScore       = Math.min(100, Math.max(0, (annualSaving / annualDieselCost) * 100));

    return {
      batteryCost:    Math.round(batteryCost),
      annualSaving:   Math.round(annualSaving),
      paybackYears:   +paybackYears.toFixed(1),
      tenYearSaving:  Math.round(tenYearSaving),
      co2Saved:       Math.round(co2Saved / 1000), // tonnes
      roiPct:         Math.round(roiPct),
      savingScore,
      annualElecCost: Math.round(annualElecCost),
      annualDieselCost: Math.round(annualDieselCost),
    };
  }, [segment, chemistry, units, dieselKm, dieselPrice, elecPrice]);

  const fmt = (n) => n < 0
    ? `-₹${Math.abs(n).toLocaleString('en-IN')}`
    : `₹${n.toLocaleString('en-IN')}`;

  return (
    <div className="roi-calc">
      <div className="roi-header">
        <div className="section-label"><i className="fas fa-calculator" /> ROI Calculator</div>
        <h2 className="section-title">EV Fleet <span className="grad-text">Savings Calculator</span></h2>
        <p className="roi-sub">Calculate your exact payback period and 10-year savings vs diesel/lead-acid — instantly.</p>
      </div>

      <div className="roi-grid">
        {/* ── Inputs ── */}
        <div className="roi-inputs">
          <div className="roi-input-group">
            <label>Vehicle Segment</label>
            <div className="roi-seg-grid">
              {Object.keys(SEGMENTS).map(s => (
                <button
                  key={s}
                  className={`roi-seg-btn${segment === s ? ' active' : ''}`}
                  onClick={() => setSegment(s)}
                >
                  <i className={`fas fa-${
                    s.includes('Scooter') ? 'motorcycle' :
                    s.includes('Rickshaw') ? 'car' :
                    s.includes('Bus') ? 'bus-alt' :
                    s.includes('Cargo') ? 'truck' : 'industry'
                  }`} />
                  <span>{s}</span>
                </button>
              ))}
            </div>
          </div>

          <div className="roi-input-group">
            <label>Battery Chemistry</label>
            <div className="roi-chem-grid">
              {Object.keys(CHEMISTRY).map(c => (
                <button
                  key={c}
                  className={`roi-chem-btn${chemistry === c ? ' active' : ''}`}
                  onClick={() => setChemistry(c)}
                >
                  {c}
                </button>
              ))}
            </div>
          </div>

          <div className="roi-slider-group">
            <label>Fleet Size — <strong>{units} units</strong></label>
            <input type="range" min={1} max={200} value={units}
              onChange={e => setUnits(+e.target.value)} className="roi-slider" />
            <div className="roi-range-labels"><span>1</span><span>200 units</span></div>
          </div>

          {segment !== 'Grid BESS' && (
            <div className="roi-slider-group">
              <label>Diesel Fuel Efficiency — <strong>{dieselKm} km/litre</strong></label>
              <input type="range" min={5} max={30} value={dieselKm}
                onChange={e => setDieselKm(+e.target.value)} className="roi-slider" />
              <div className="roi-range-labels"><span>5</span><span>30 km/L</span></div>
            </div>
          )}

          <div className="roi-row-inputs">
            <div className="roi-input-group">
              <label>Diesel Price (₹/L)</label>
              <input type="number" className="roi-number-input" value={dieselPrice}
                min={60} max={200} onChange={e => setDieselP(+e.target.value)} />
            </div>
            <div className="roi-input-group">
              <label>Electricity (₹/kWh)</label>
              <input type="number" className="roi-number-input" value={elecPrice}
                min={3} max={20} onChange={e => setElecPrice(+e.target.value)} />
            </div>
          </div>
        </div>

        {/* ── Results ── */}
        <div className="roi-results">
          {/* Gauges */}
          <div className="roi-gauges">
            <Gauge pct={Math.min(100, Math.max(0, (1 - result.paybackYears / 10) * 100))}
              label="Payback" color="#b88e4c" />
            <Gauge pct={Math.min(100, Math.max(0, result.savingScore))}
              label="Savings" color="#10B981" />
            <Gauge pct={Math.min(100, Math.max(0, result.roiPct))}
              label="10yr ROI" color="#8da2b3" />
          </div>

          {/* Key metrics */}
          <div className="roi-metrics">
            <div className="roi-metric-card primary">
              <div className="roi-metric-icon"><i className="fas fa-rupee-sign" /></div>
              <div className="roi-metric-val">{fmt(result.annualSaving)}<span className="roi-unit">/yr</span></div>
              <div className="roi-metric-lbl">Annual Saving vs Diesel</div>
            </div>
            <div className="roi-metric-card">
              <div className="roi-metric-icon"><i className="fas fa-clock" /></div>
              <div className="roi-metric-val">{result.paybackYears > 20 ? '—' : `${result.paybackYears}y`}</div>
              <div className="roi-metric-lbl">Payback Period</div>
            </div>
            <div className="roi-metric-card">
              <div className="roi-metric-icon"><i className="fas fa-chart-line" /></div>
              <div className="roi-metric-val">{fmt(result.tenYearSaving)}</div>
              <div className="roi-metric-lbl">10-Year Net Saving</div>
            </div>
            <div className="roi-metric-card green">
              <div className="roi-metric-icon"><i className="fas fa-leaf" /></div>
              <div className="roi-metric-val">{result.co2Saved.toLocaleString('en-IN')}<span className="roi-unit">t</span></div>
              <div className="roi-metric-lbl">CO₂ Avoided (10yr)</div>
            </div>
          </div>

          {/* Cost breakdown */}
          <div className="roi-breakdown">
            <div className="roi-breakdown-title">Annual Cost Comparison</div>
            <div className="roi-breakdown-row">
              <span><i className="fas fa-gas-pump" /> Diesel Fuel Cost</span>
              <span className="roi-bd-val red">{fmt(result.annualDieselCost)}</span>
            </div>
            <div className="roi-breakdown-row">
              <span><i className="fas fa-bolt" /> Electricity Cost</span>
              <span className="roi-bd-val green">{fmt(result.annualElecCost)}</span>
            </div>
            <div className="roi-breakdown-row total">
              <span><strong>Net Annual Saving</strong></span>
              <span className="roi-bd-val">{fmt(result.annualSaving)}</span>
            </div>
          </div>

          <div className="roi-disclaimer">
            <i className="fas fa-info-circle" /> Estimates based on industry averages. Actual results may vary.
            Contact our team for a detailed financial model.
          </div>
        </div>
      </div>
    </div>
  );
}
