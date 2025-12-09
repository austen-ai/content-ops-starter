import Head from 'next/head';
import Script from 'next/script';

const months = [
  { label: 'Aug 2025 (PC1)', value: 0 },
  { label: 'Sep 2025 (PC2)', value: 1 },
  { label: 'Oct 2025 (PC3)', value: 2 },
  { label: 'Nov 2025 (PC4)', value: 3 },
  { label: 'Dec 2025 (PC5)', value: 4 },
  { label: 'Jan 2026 (PC6)', value: 5 },
  { label: 'Feb 2026 (PC7)', value: 6 },
  { label: 'Mar 2026 (PC8)', value: 7 },
  { label: 'Apr 2026 (PC9)', value: 8 },
  { label: 'May 2026 (PC10)', value: 9 },
  { label: 'Jun 2026 (PC11)', value: 10 },
  { label: 'Jul 2026 (PC12)', value: 11 },
  { label: 'Oct 2026 (PC13)', value: 12 }
];

function ClaimAppPage() {
  const handleClaimDetails = () => {
    if (typeof window === 'undefined') return;
    const select = document.getElementById('claimMonthSelect');
    if (select && select.value !== '' && window.app) {
      window.app.calculateClaimDetails(parseInt(select.value, 10));
    }
  };

  const handleCalculateNow = () => {
    if (typeof window === 'undefined') return;
    if (typeof window.calculateClaimNow === 'function') {
      window.calculateClaimNow();
    }
  };

  const handleQuickView = () => {
    if (typeof window === 'undefined') return;
    if (window.app && typeof window.app.showCurrentClaimCalculation === 'function') {
      window.app.showCurrentClaimCalculation();
    }
  };

  const handleAddSampleData = () => {
    if (typeof window === 'undefined') return;
    if (typeof window.addSampleData === 'function') {
      window.addSampleData();
    }
  };

  const handleReset = () => {
    if (typeof window === 'undefined') return;
    if (window.app && typeof window.app.resetAllProjectData === 'function') {
      window.app.resetAllProjectData();
    }
  };

  return (
    <>
      <Head>
        <title>Construction Claim Calculator</title>
        <style>{`
          :root {
            --color-primary: #008281;
            --color-secondary: #0097b2;
            --color-text: #0f172a;
            --color-text-secondary: #4b5563;
            --color-bg: #f4f6f8;
            --color-surface: #ffffff;
            --color-border: #e5e7eb;
            --color-success: #16a34a;
            --color-error: #dc2626;
            --shadow-sm: 0 1px 3px rgba(0, 0, 0, 0.05);
          }

          body {
            background: var(--color-bg);
            color: var(--color-text);
          }

          .claim-layout {
            min-height: 100vh;
            padding: 32px;
            max-width: 1400px;
            margin: 0 auto;
          }

          .top-bar {
            display: flex;
            flex-direction: column;
            gap: 12px;
            margin-bottom: 24px;
          }

          .title-row {
            display: flex;
            justify-content: space-between;
            align-items: center;
            gap: 12px;
          }

          .title-row h1 {
            margin: 0;
            font-size: 28px;
          }

          .page-grid {
            display: grid;
            grid-template-columns: 260px 1fr;
            gap: 24px;
          }

          .side-nav {
            background: var(--color-surface);
            border: 1px solid var(--color-border);
            border-radius: 12px;
            padding: 16px;
            box-shadow: var(--shadow-sm);
            display: flex;
            flex-direction: column;
            gap: 8px;
          }

          .nav-btn {
            padding: 12px 14px;
            border-radius: 10px;
            border: 1px solid var(--color-border);
            background: var(--color-surface);
            text-align: left;
            font-weight: 600;
            cursor: pointer;
            transition: all 0.15s ease;
          }

          .nav-btn.active {
            border-color: var(--color-primary);
            color: var(--color-primary);
            background: #ecfdf3;
          }

          .content-card {
            background: var(--color-surface);
            border: 1px solid var(--color-border);
            border-radius: 14px;
            padding: 20px;
            box-shadow: var(--shadow-sm);
          }

          .page {
            display: none;
          }

          .page.active {
            display: block;
          }

          .grid {
            display: grid;
            gap: 16px;
          }

          .grid.two {
            grid-template-columns: repeat(auto-fit, minmax(260px, 1fr));
          }

          .grid.three {
            grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
          }

          .progress-bar {
            background: #e5e7eb;
            border-radius: 999px;
            overflow: hidden;
            height: 10px;
          }

          .progress-fill {
            height: 100%;
            background: var(--color-primary);
            width: 0;
            transition: width 0.2s ease;
          }

          .slider-row {
            display: flex;
            align-items: center;
            gap: 10px;
            margin-top: 10px;
          }

          .slider-row input[type='range'] {
            flex: 1;
          }

          .slider-row input[type='number'] {
            width: 80px;
            border: 1px solid var(--color-border);
            border-radius: 8px;
            padding: 6px 8px;
          }

          .btn {
            border: none;
            border-radius: 10px;
            padding: 12px 16px;
            font-weight: 700;
            cursor: pointer;
            transition: transform 0.1s ease, box-shadow 0.1s ease;
          }

          .btn:hover { transform: translateY(-1px); }
          .btn:active { transform: translateY(0); }

          .btn--primary { background: var(--color-primary); color: #fff; }
          .btn--secondary { background: #0f172a; color: #fff; }
          .btn--ghost { background: #f3f4f6; color: var(--color-text); border: 1px solid var(--color-border); }
          .btn--success { background: var(--color-success); color: #fff; }

          table.schedule-table {
            width: 100%;
            border-collapse: collapse;
          }

          table.schedule-table th,
          table.schedule-table td {
            padding: 12px;
            border-bottom: 1px solid var(--color-border);
          }

          table.schedule-table thead th {
            text-align: left;
            background: #0f172a;
            color: #fff;
          }

          .badge {
            display: inline-flex;
            padding: 6px 10px;
            border-radius: 999px;
            font-size: 12px;
            font-weight: 700;
            background: #ecfeff;
            color: var(--color-secondary);
          }

          .kpi-value {
            font-size: 26px;
            font-weight: 800;
          }

          .muted { color: var(--color-text-secondary); }

          .charts-grid {
            display: grid;
            grid-template-columns: repeat(auto-fit, minmax(320px, 1fr));
            gap: 16px;
          }

          .actions-row { display: flex; gap: 10px; flex-wrap: wrap; }

          .modal-backdrop {
            position: fixed;
            inset: 0;
            background: rgba(0, 0, 0, 0.35);
            display: none;
            align-items: center;
            justify-content: center;
            z-index: 50;
          }

          .modal-backdrop.active { display: flex; }

          .modal-card {
            background: var(--color-surface);
            border-radius: 12px;
            padding: 20px;
            width: 420px;
            max-width: 92vw;
            border: 1px solid var(--color-border);
          }

          .cta-row { display: flex; gap: 8px; flex-wrap: wrap; }

          @media (max-width: 1024px) {
            .page-grid { grid-template-columns: 1fr; }
            .side-nav { flex-direction: row; overflow-x: auto; }
            .nav-btn { flex: 1; text-align: center; }
          }
        `}</style>
      </Head>

      <main className="claim-layout">
        <div className="top-bar">
          <div className="title-row">
            <div>
              <div className="badge">Construction Finance</div>
              <h1>Payment Schedule &amp; Claim Calculator</h1>
              <p className="muted">Interactive sliders, automated claims, and branded PDF exports powered by Chart.js and jsPDF.</p>
            </div>
            <div className="actions-row">
              <button className="btn btn--ghost" type="button" onClick={handleQuickView}>
                Quick Calculate
              </button>
              <button className="btn btn--primary" type="button" onClick={handleAddSampleData}>
                Load Sample Data
              </button>
            </div>
          </div>
          <div className="page-grid">
            <nav className="side-nav">
              <button className="nav-btn active" data-page="dashboard">Dashboard</button>
              <button className="nav-btn" data-page="schedule">Payment Schedule</button>
              <button className="nav-btn" data-page="variations">Variations</button>
              <button className="nav-btn" data-page="claims">Claims</button>
              <button className="nav-btn" data-page="settings">Settings</button>
            </nav>

            <div className="content">
              <section id="dashboard" className="page active">
                <div className="grid two">
                  <div className="content-card">
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                      <div>
                        <div className="muted">Variations</div>
                        <div className="kpi-value" id="totalVariations">$0.00</div>
                      </div>
                      <div>
                        <div className="muted">Adjusted Total</div>
                        <div className="kpi-value" id="adjustedTotal">$0.00</div>
                      </div>
                    </div>
                    <div style={{ marginTop: 12 }}>
                      <div className="muted">Spent to Date</div>
                      <div className="kpi-value" id="spentToDate">$0.00</div>
                    </div>
                  </div>

                  <div className="content-card">
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8 }}>
                      <div>
                        <div className="muted">Next Claim</div>
                        <div className="kpi-value" id="adjustedTotalCard">$0.00</div>
                      </div>
                      <button id="calculateClaimBtn" className="btn btn--primary" type="button">
                        Click to Calculate
                      </button>
                    </div>
                    <div id="currentClaimValue" className="muted" style={{ display: 'none', fontWeight: 700 }}></div>
                    <p className="muted" style={{ marginTop: 8 }}>Shows the next eligible claim based on progress entered below.</p>
                  </div>
                </div>

                <div className="grid two" style={{ marginTop: 16 }}>
                  <div className="content-card">
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                      <strong>Planned Progress</strong>
                      <span id="plannedPercentage">0%</span>
                    </div>
                    <div className="progress-bar" aria-hidden="true">
                      <div id="plannedProgressBar" className="progress-fill"></div>
                    </div>
                    <div className="slider-row">
                      <input id="plannedSlider" type="range" min="0" max="100" defaultValue="0" />
                      <input id="plannedInput" type="number" min="0" max="100" defaultValue="0" />
                    </div>
                  </div>

                  <div className="content-card">
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                      <strong>Actual Progress</strong>
                      <span id="actualPercentage">0%</span>
                    </div>
                    <div className="progress-bar" aria-hidden="true">
                      <div id="actualProgressBar" className="progress-fill"></div>
                    </div>
                    <div className="slider-row">
                      <input id="actualSlider" type="range" min="0" max="100" defaultValue="0" />
                      <input id="actualInput" type="number" min="0" max="100" defaultValue="0" />
                    </div>
                  </div>
                </div>

                <div className="charts-grid" style={{ marginTop: 16 }}>
                  <div className="content-card">
                    <h3 style={{ marginTop: 0 }}>Progress Split</h3>
                    <div style={{ height: 280 }}>
                      <canvas id="donutChart" aria-label="Donut chart" role="img"></canvas>
                    </div>
                  </div>
                  <div className="content-card">
                    <h3 style={{ marginTop: 0 }}>Cashflow Projection</h3>
                    <div style={{ height: 280 }}>
                      <canvas id="cashflowChart" aria-label="Cashflow chart" role="img"></canvas>
                    </div>
                  </div>
                </div>
              </section>

              <section id="schedule" className="page">
                <div className="content-card" style={{ marginBottom: 12 }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <div>
                      <h3 style={{ margin: '0 0 4px' }}>Payment Schedule</h3>
                      <p className="muted">Drag sliders to update progress and instantly refresh claim totals.</p>
                    </div>
                    <button id="toggleAllMonths" className="btn btn--ghost" type="button">
                      Expand All Months
                    </button>
                  </div>
                </div>
                <div id="scheduleContent" className="content-card"></div>
              </section>

              <section id="variations" className="page">
                <div className="content-card">
                  <h3 style={{ marginTop: 0 }}>Variations</h3>
                  <div className="grid two">
                    <label className="grid two" style={{ gap: 8 }}>
                      <span className="muted">Description</span>
                      <input
                        id="variationDescription"
                        type="text"
                        placeholder="Describe the variation"
                        style={{ padding: '10px', borderRadius: '10px', border: '1px solid var(--color-border)' }}
                      />
                    </label>
                    <label className="grid two" style={{ gap: 8 }}>
                      <span className="muted">Amount (NZD)</span>
                      <input
                        id="variationAmount"
                        type="number"
                        placeholder="0.00"
                        step="0.01"
                        style={{ padding: '10px', borderRadius: '10px', border: '1px solid var(--color-border)' }}
                      />
                    </label>
                  </div>
                  <div className="cta-row" style={{ marginTop: 12 }}>
                    <button id="addVariationBtn" className="btn btn--primary" type="button">
                      Add Variation
                    </button>
                    <button className="btn btn--ghost" type="button" onClick={handleQuickView}>
                      Recalculate Totals
                    </button>
                  </div>
                  <div id="variationsList" style={{ marginTop: 16 }} className="grid two"></div>
                </div>
              </section>

              <section id="claims" className="page">
                <div className="grid two">
                  <div className="content-card">
                    <h3 style={{ marginTop: 0 }}>Quick Claim Calculation</h3>
                    <p className="muted">Pick a month and calculate instantly using the preloaded trade values.</p>
                    <label className="grid two" style={{ gap: 8 }}>
                      <span className="muted">Month</span>
                      <select
                        id="monthSelector"
                        defaultValue="0"
                        style={{ padding: '10px', borderRadius: '10px', border: '1px solid var(--color-border)' }}
                      >
                        {months.map((month) => (
                          <option key={month.value} value={month.value}>
                            {month.label}
                          </option>
                        ))}
                      </select>
                    </label>
                    <div className="cta-row" style={{ marginTop: 12 }}>
                      <button className="btn btn--primary" type="button" onClick={handleCalculateNow}>
                        Calculate Claim
                      </button>
                      <button className="btn btn--ghost" type="button" onClick={handleAddSampleData}>
                        Load Sample Progress
                      </button>
                    </div>
                    <div id="claimResults" style={{ marginTop: 16, display: 'none' }}></div>
                  </div>

                  <div className="content-card">
                    <h3 style={{ marginTop: 0 }}>Review &amp; Submit</h3>
                    <p className="muted">Generate the monthly claim with retention logic before locking it in.</p>
                    <label className="grid two" style={{ gap: 8 }}>
                      <span className="muted">Select Month</span>
                      <select
                        id="claimMonthSelect"
                        defaultValue=""
                        style={{ padding: '10px', borderRadius: '10px', border: '1px solid var(--color-border)' }}
                      >
                        <option value="">Choose a month...</option>
                        {months.map((month) => (
                          <option key={month.value} value={month.value}>
                            {month.label}
                          </option>
                        ))}
                      </select>
                    </label>
                    <div className="cta-row" style={{ marginTop: 12 }}>
                      <button className="btn btn--primary" type="button" onClick={handleClaimDetails}>
                        View Claim Details
                      </button>
                      <button id="exportFullReportBtn" className="btn btn--secondary" type="button">
                        Export Full Report
                      </button>
                    </div>
                    <div id="claimDetails" style={{ marginTop: 16, display: 'none' }}></div>
                  </div>
                </div>

                <div className="content-card" style={{ marginTop: 16 }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <h3 style={{ margin: 0 }}>Submitted Claims</h3>
                    <span className="muted">Automatically updates when you submit a claim.</span>
                  </div>
                  <div id="submittedClaims" style={{ marginTop: 16 }}></div>
                </div>
              </section>

              <section id="settings" className="page">
                <div className="content-card">
                  <h3 style={{ marginTop: 0 }}>Project Settings &amp; Utilities</h3>
                  <p className="muted">Export, reset, or reload helper data without leaving the page.</p>
                  <div className="cta-row" style={{ marginTop: 12 }}>
                    <button className="btn btn--primary" type="button" onClick={handleAddSampleData}>
                      Load Sample Data
                    </button>
                    <button className="btn btn--secondary" type="button" onClick={() => window.exportBackup && window.exportBackup()}>
                      Export Backup
                    </button>
                    <button className="btn btn--ghost" type="button" onClick={handleReset}>
                      Reset Project
                    </button>
                  </div>
                </div>
              </section>
            </div>
          </div>
        </div>

        <div id="confirmModal" className="modal-backdrop" role="dialog" aria-modal="true" aria-labelledby="modalTitle" aria-describedby="modalMessage">
          <div className="modal-card">
            <h3 id="modalTitle" style={{ marginTop: 0 }}>Confirm</h3>
            <p id="modalMessage" className="muted"></p>
            <div className="cta-row" style={{ marginTop: 16 }}>
              <button id="modalCancel" className="btn btn--ghost" type="button">Cancel</button>
              <button id="modalConfirm" className="btn btn--primary" type="button">Confirm</button>
            </div>
          </div>
        </div>
      </main>

      <Script src="https://cdn.jsdelivr.net/npm/chart.js" strategy="afterInteractive" />
      <Script src="https://cdn.jsdelivr.net/npm/jspdf@2.5.1/dist/jspdf.umd.min.js" strategy="afterInteractive" />
      <Script src="/claim-calculator.js" strategy="afterInteractive" />
    </>
  );
}

export default ClaimAppPage;
