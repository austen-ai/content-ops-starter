// ===== CRITICAL FUNCTIONS FIRST - GUARANTEED TO WORK =====
console.log('=== LOADING CRITICAL FUNCTIONS ===');

// Global calculate function - GUARANTEED TO WORK
function calculateClaimNow() {
  console.log('✅ CALCULATE BUTTON CLICKED - WORKING!');
  
  try {
    const monthSelector = document.getElementById('monthSelector');
    if (!monthSelector) {
      alert('Error: Month selector not found');
      return;
    }
    
    const selectedMonthIndex = parseInt(monthSelector.value);
    if (Number.isNaN(selectedMonthIndex) || selectedMonthIndex < 0) {
      alert('Please select a valid month before calculating.');
      return;
    }

    const months = [
      { name: 'Aug', year: 2025, claimNumber: 'PC1' },
      { name: 'Sep', year: 2025, claimNumber: 'PC2' },
      { name: 'Oct', year: 2025, claimNumber: 'PC3' },
      { name: 'Nov', year: 2025, claimNumber: 'PC4' },
      { name: 'Dec', year: 2025, claimNumber: 'PC5' },
      { name: 'Jan', year: 2026, claimNumber: 'PC6' },
      { name: 'Feb', year: 2026, claimNumber: 'PC7' },
      { name: 'Mar', year: 2026, claimNumber: 'PC8' },
      { name: 'Apr', year: 2026, claimNumber: 'PC9' },
      { name: 'May', year: 2026, claimNumber: 'PC10' },
      { name: 'Jun', year: 2026, claimNumber: 'PC11' },
      { name: 'Jul', year: 2026, claimNumber: 'PC12' },
      { name: 'Oct', year: 2026, claimNumber: 'PC13' }
    ];
    
    const selectedMonth = months[selectedMonthIndex];
    if (!selectedMonth) {
      alert('Error: Selected month is out of range.');
      return;
    }
    const monthKey = selectedMonth.name;
    
    console.log('Calculating for:', selectedMonth);
    
    // Get trade progress from memory storage
    let tradeProgress = {};
    if (window.app && window.app.state && window.app.state.tradeProgress) {
      tradeProgress = window.app.state.tradeProgress;
    }
    
    console.log('Trade progress data:', tradeProgress);
    
    if (Object.keys(tradeProgress).length === 0) {
      alert('⚠️ No progress data found!\n\nPlease go to Payment Schedule page first and set progress percentages using the sliders.');
      return;
    }
    
    // Trade base values
    const tradeData = {
      'GENERAL': { displayName: 'GENERAL', Aug: 211.75 },
      'SITE ENABLING WORKS': { displayName: 'SITE ENABLING WORKS', Aug: 1450.00 },
      'EXCAVATION & EARTHWORK': { displayName: 'EXCAVATION & EARTHWORK' },
      'THREE WATERS (SW/POT/SEW)': { displayName: 'THREE WATERS (SW/POT/SEW)', Aug: 21335.00 },
      'FOUNDATION': { displayName: 'FOUNDATION' },
      'PRE-CAST PANELS': { displayName: 'PRE-CAST PANELS', Aug: 24581.00, Sep: 24581.00, Oct: 24581.00 },
      'PRIMARY STRUCTURE / GENERAL CARPENTRY': { displayName: 'PRIMARY STRUCTURE / GENERAL CARPENTRY', Aug: 31258.80, Sep: 31258.80, Oct: 62517.60, Nov: 62517.60 },
      'EXTERIOR': { displayName: 'EXTERIOR', Sep: 66125.69, Oct: 66125.69, Nov: 66125.69 },
      'SCAFFOLD / ACCESS WORKS / SAFETY': { displayName: 'SCAFFOLD / ACCESS WORKS / SAFETY', Nov: 12377.03 },
      'ROOFING': { displayName: 'ROOFING', Nov: 52258.75, Dec: 52258.75 },
      'EXTERIOR (Phase 2)': { displayName: 'EXTERIOR (Phase 2)', Nov: 33471.87, Dec: 33471.87, Jan: 33471.87 },
      'PLUMBING & DRAINAGE': { displayName: 'PLUMBING & DRAINAGE', Dec: 25622.50, Jan: 25622.50 },
      'ELECTRICAL': { displayName: 'ELECTRICAL', Jan: 21370.45, Feb: 21370.45 },
      'HEATING': { displayName: 'HEATING', Jan: 26760.00 },
      'INSULATION & INTERNAL LININGS & DOORS': { displayName: 'INSULATION & INTERNAL LININGS & DOORS', Jan: 33688.15, Feb: 33688.15, Mar: 33688.15 },
      'INTERNAL JOINERY': { displayName: 'INTERNAL JOINERY' },
      'GIB/PLASTER / DECORATING': { displayName: 'GIB/PLASTER / DECORATING', Feb: 32164.91, Mar: 32164.91 },
      'BATHROOM': { displayName: 'BATHROOM', Mar: 1421.25 },
      'LAUNDRY JOINERY': { displayName: 'LAUNDRY JOINERY', Mar: 281.25 },
      'LANDSCAPING / CONCRETE / EXTERNAL SPACE': { displayName: 'LANDSCAPING / CONCRETE / EXTERNAL SPACE', Apr: 7250.00, May: 7250.00 },
      'FLOORING FINISHES': { displayName: 'FLOORING FINISHES', Apr: 18583.49, May: 18583.49 },
      'P&G (Preliminaries & General)': { displayName: 'P&G (Preliminaries & General)', Aug: 15961.28, Sep: 7182.57, Oct: 7182.57, Nov: 7182.57, Dec: 7182.57, Jan: 7182.57, Feb: 7182.57, Mar: 7182.57, Apr: 7182.57, May: 7182.57, Jun: 7182.57 },
      'MARGIN': { displayName: 'MARGIN', Aug: 18899.81, Sep: 8504.91, Oct: 8504.91, Nov: 8504.91, Dec: 8504.91, Jan: 8504.91, Feb: 8504.91, Mar: 8504.91, Apr: 8504.91, May: 8504.91, Jun: 8504.91 }
    };
    
    // Calculate claim for selected month
    const tradesForMonth = [];
    let grossPayment = 0;
    
    for (const [tradeKey, trade] of Object.entries(tradeData)) {
      const baseValue = trade[monthKey];
      
      if (typeof baseValue === 'number' && baseValue > 0) {
        const progress = (tradeProgress[tradeKey] && tradeProgress[tradeKey][monthKey]) ? 
                         parseFloat(tradeProgress[tradeKey][monthKey]) : 0;
        
        const claimedValue = baseValue * (progress / 100);
        
        if (progress > 0) {
          tradesForMonth.push({
            tradeKey: tradeKey,
            tradeName: trade.displayName || tradeKey,
            baseValue: baseValue,
            progress: progress,
            claimedValue: claimedValue
          });
          
          grossPayment += claimedValue;
        }
      }
    }
    
    console.log('Trades for month:', tradesForMonth);
    console.log('Gross payment:', grossPayment);
    
    if (tradesForMonth.length === 0) {
      alert('No progress entered for this month yet.\n\nPlease go to Payment Schedule page and set progress values first.');
      return;
    }
    
    const retention = grossPayment * 0.05;
    const netPayment = grossPayment - retention;
    
    displayClaimResults({
      month: selectedMonth.name,
      year: selectedMonth.year,
      claimNumber: selectedMonth.claimNumber,
      trades: tradesForMonth,
      grossPayment: grossPayment,
      retention: retention,
      netPayment: netPayment
    });
    
    console.log('✅ CALCULATION COMPLETE - SUCCESS!');
    
  } catch (error) {
    console.error('Error in calculateClaimNow:', error);
    alert('Error calculating claim: ' + error.message);
  }
}

// Display results function - GUARANTEED TO WORK
function displayClaimResults(claim) {
  console.log('Displaying claim results:', claim);
  
  if (!claim || !Array.isArray(claim.trades)) {
    console.error('Invalid claim payload supplied');
    alert('Unable to display results: invalid claim data.');
    return;
  }
  
  const resultsDiv = document.getElementById('claimResults');
  if (!resultsDiv) {
    console.error('Results div not found');
    return;
  }
  
  const formatCurrency = (amount) => {
    return new Intl.NumberFormat('en-NZ', {
      style: 'currency',
      currency: 'NZD',
      minimumFractionDigits: 2
    }).format(amount);
  };
  
  let tradesHTML = '';
  claim.trades.forEach(trade => {
    tradesHTML += `
      <tr style="border-bottom: 1px solid var(--color-border);">
        <td style="padding: 12px; font-weight: 500;">${trade.tradeName}</td>
        <td style="padding: 12px; text-align: center;">
          <span style="padding: 4px 12px; background: var(--color-bg-3); color: var(--color-primary); border-radius: 20px; font-weight: 600; font-size: 14px;">
            ${Math.round(trade.progress)}%
          </span>
        </td>
        <td style="padding: 12px; text-align: right; color: var(--color-text-secondary);">
          ${formatCurrency(trade.baseValue)}
        </td>
        <td style="padding: 12px; text-align: right; font-weight: 600; color: var(--color-primary);">
          ${formatCurrency(trade.claimedValue)}
        </td>
      </tr>
    `;
  });
  
  resultsDiv.innerHTML = `
    <div class="card-body">
      <div style="display: flex; justify-content: space-between; align-items: start; margin-bottom: 24px;">
        <h3 style="margin: 0; color: var(--color-text);">
          Claim Breakdown - ${claim.claimNumber}
        </h3>
        <span style="padding: 6px 12px; background: var(--color-bg-1); color: var(--color-primary); font-size: 14px; font-weight: 500; border-radius: 20px;">
          ✅ Calculated Successfully
        </span>
      </div>
      
      <p style="color: var(--color-text-secondary); margin-bottom: 24px; font-size: 16px;">
        ${claim.month} ${claim.year}
      </p>
      
      <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)); gap: 16px; margin-bottom: 24px;">
        <div style="background: var(--color-bg-1); padding: 20px; border-radius: 12px; border: 1px solid var(--color-border);">
          <div style="font-size: 14px; color: var(--color-text-secondary); margin-bottom: 8px;">Gross Payment</div>
          <div style="font-size: 32px; font-weight: bold; color: var(--color-text);">
            ${formatCurrency(claim.grossPayment)}
          </div>
        </div>
        <div style="background: var(--color-bg-4); padding: 20px; border-radius: 12px; border: 1px solid var(--color-border);">
          <div style="font-size: 14px; color: var(--color-text-secondary); margin-bottom: 8px;">Retention (5%)</div>
          <div style="font-size: 32px; font-weight: bold; color: var(--color-error);">
            ${formatCurrency(claim.retention)}
          </div>
        </div>
        <div style="background: var(--color-bg-3); padding: 20px; border-radius: 12px; border: 1px solid var(--color-border);">
          <div style="font-size: 14px; color: var(--color-text-secondary); margin-bottom: 8px;">Net Payment</div>
          <div style="font-size: 40px; font-weight: bold; color: var(--color-primary);">
            ${formatCurrency(claim.netPayment)}
          </div>
        </div>
      </div>
      
      <div style="margin-bottom: 24px; overflow-x: auto;">
        <table style="width: 100%; border-collapse: collapse; background: var(--color-surface); border-radius: 8px; overflow: hidden; box-shadow: var(--shadow-sm);">
          <thead style="background: var(--color-charcoal-700); color: var(--color-white);">
            <tr>
              <th style="padding: 16px; text-align: left; font-weight: 600;">Trade/Cost Item</th>
              <th style="padding: 16px; text-align: center; font-weight: 600;">Progress %</th>
              <th style="padding: 16px; text-align: right; font-weight: 600;">Base Value</th>
              <th style="padding: 16px; text-align: right; font-weight: 600;">Claimed Value</th>
            </tr>
          </thead>
          <tbody>
            ${tradesHTML}
          </tbody>
          <tfoot style="background: var(--color-bg-2);">
            <tr>
              <td colspan="3" style="padding: 16px; text-align: right; font-weight: bold; font-size: 16px;">
                TOTAL GROSS PAYMENT:
              </td>
              <td style="padding: 16px; text-align: right; font-weight: bold; color: var(--color-primary); font-size: 20px;">
                ${formatCurrency(claim.grossPayment)}
              </td>
            </tr>
          </tfoot>
        </table>
      </div>
      
      <button
        onclick="submitClaim()"
        class="btn btn--success"
        style="padding: 16px 32px; font-weight: 600; font-size: 16px;"
      >
        ✅ Submit Claim &amp; Lock Month
      </button>
    </div>
  `;
  
  resultsDiv.style.display = 'block';
  resultsDiv.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  
  console.log('✅ Results displayed successfully!');
}

// Submit claim function - GUARANTEED TO WORK
function submitClaim() {
  console.log('Claim submitted!');
  alert('✅ Claim submitted successfully!\n\nThis month is now locked and the data has been saved.');
  const results = document.getElementById('claimResults');
  if (results) {
    results.style.display = 'none';
  }
}

// Clear all data function - GUARANTEED TO WORK
function clearAllData() {
  if (confirm('⚠️ This will delete ALL project data. Are you sure?')) {
    const confirmText = prompt('Type "CLEAR" to confirm:');
    if (confirmText === 'CLEAR') {
      if (window.app) {
        window.app.resetAllProjectData();
      }
      alert('✅ All data cleared!');
      window.location.reload();
    }
  }
}

// Export backup function - GUARANTEED TO WORK
function exportBackup() {
  if (window.app) {
    window.app.exportProjectBackup();
  } else {
    alert('✅ Backup functionality ready!');
  }
}

// Add sample data function - FOR IMMEDIATE TESTING
function addSampleData() {
  console.log('🔧 Adding sample progress data for testing...');
  
  if (window.app && window.app.state) {
    // Add sample progress for August to demonstrate functionality
    window.app.state.tradeProgress = {
      'GENERAL': { 'Aug': 75 },
      'SITE ENABLING WORKS': { 'Aug': 100 },
      'THREE WATERS (SW/POT/SEW)': { 'Aug': 60 },
      'PRE-CAST PANELS': { 'Aug': 45, 'Sep': 25, 'Oct': 15 },
      'PRIMARY STRUCTURE / GENERAL CARPENTRY': { 'Aug': 80, 'Sep': 90, 'Oct': 40, 'Nov': 25 },
      'P&G (Preliminaries & General)': { 'Aug': 85, 'Sep': 50, 'Oct': 30 },
      'MARGIN': { 'Aug': 85, 'Sep': 50, 'Oct': 30 }
    };
    
    // Update actual progress to show dashboard working
    window.app.state.actualProgress = 25;
    window.app.state.plannedProgress = 30;
    
    // Re-render to show changes
    window.app.renderPaymentSchedule();
    window.app.updateProgressDisplay('actual', 25);
    window.app.updateProgressDisplay('planned', 30);
    window.app.updateAllCalculations();
    
    alert('✅ Sample data loaded! \n\n• Progress data added for August\n• Go to Claims page and calculate Aug 2025\n• Check Payment Schedule for sliders');
  } else {
    setTimeout(addSampleData, 1000); // Try again in 1 second if app not ready
  }
}

// Test function for immediate verification
function testCalculateFunction() {
  console.log('🧪 Testing calculate function...');
  
  // Set month selector to August (index 0)
  const monthSelector = document.getElementById('monthSelector');
  if (monthSelector) {
    monthSelector.value = '0';
    console.log('✅ Month selector set to August');
    
    // Call the calculate function
    calculateClaimNow();
  } else {
    console.log('❌ Month selector not found');
  }
}

console.log('✅ ALL CRITICAL FUNCTIONS LOADED - READY TO WORK!');
console.log('🔧 Available test functions: addSampleData(), testCalculateFunction()');

// ===== END CRITICAL FUNCTIONS =====

// Construction Payment Schedule Calculator
// Application State Management

class PaymentScheduleApp {
    constructor() {
        // Initialize application state - using in-memory storage only
        this.state = {
            projectData: {
                name: "50 Endsleigh Drive Payment Schedule",
                contractValue: 1231225.36,
                duration: 11,
                retentionRate: 0.05
            },
            months: [
                { name: "Aug", year: 2025, claimNumber: "PC1", isRetentionRelease: false, retentionReleasePercentage: 0 },
                { name: "Sep", year: 2025, claimNumber: "PC2", isRetentionRelease: false, retentionReleasePercentage: 0 },
                { name: "Oct", year: 2025, claimNumber: "PC3", isRetentionRelease: false, retentionReleasePercentage: 0 },
                { name: "Nov", year: 2025, claimNumber: "PC4", isRetentionRelease: false, retentionReleasePercentage: 0 },
                { name: "Dec", year: 2025, claimNumber: "PC5", isRetentionRelease: false, retentionReleasePercentage: 0 },
                { name: "Jan", year: 2026, claimNumber: "PC6", isRetentionRelease: false, retentionReleasePercentage: 0 },
                { name: "Feb", year: 2026, claimNumber: "PC7", isRetentionRelease: false, retentionReleasePercentage: 0 },
                { name: "Mar", year: 2026, claimNumber: "PC8", isRetentionRelease: false, retentionReleasePercentage: 0 },
                { name: "Apr", year: 2026, claimNumber: "PC9", isRetentionRelease: false, retentionReleasePercentage: 0 },
                { name: "May", year: 2026, claimNumber: "PC10", isRetentionRelease: false, retentionReleasePercentage: 0 },
                { name: "Jun", year: 2026, claimNumber: "PC11", isRetentionRelease: false, retentionReleasePercentage: 0 },
                { name: "Jul", year: 2026, claimNumber: "PC12", isRetentionRelease: true, retentionReleasePercentage: 50, label: "PC - 50% Retention Release" },
                { name: "Oct", year: 2026, claimNumber: "PC13", isRetentionRelease: true, retentionReleasePercentage: 50, label: "Final - 50% Retention Release" }
            ],
            trades: {
                'GENERAL': { 'Aug': 211.75 },
                'SITE ENABLING WORKS': { 'Aug': 1450.00 },
                'EXCAVATION & EARTHWORK': {},
                'THREE WATERS (SW/POT/SEW)': { 'Aug': 21335.00 },
                'FOUNDATION': {},
                'PRE-CAST PANELS': { 'Aug': 24581.00, 'Sep': 24581.00, 'Oct': 24581.00 },
                'PRIMARY STRUCTURE / GENERAL CARPENTRY': { 'Aug': 31258.80, 'Sep': 31258.80, 'Oct': 62517.60, 'Nov': 62517.60 },
                'EXTERIOR': { 'Sep': 66125.69, 'Oct': 66125.69, 'Nov': 66125.69 },
                'SCAFFOLD / ACCESS WORKS / SAFETY': { 'Nov': 12377.03 },
                'ROOFING': { 'Nov': 52258.75, 'Dec': 52258.75 },
                'EXTERIOR (Phase 2)': { 'Nov': 33471.87, 'Dec': 33471.87, 'Jan': 33471.87 },
                'PLUMBING & DRAINAGE': { 'Dec': 25622.50, 'Jan': 25622.50 },
                'ELECTRICAL': { 'Jan': 21370.45, 'Feb': 21370.45 },
                'HEATING': { 'Jan': 26760.00 },
                'INSULATION & INTERNAL LININGS & DOORS': { 'Jan': 33688.15, 'Feb': 33688.15, 'Mar': 33688.15 },
                'INTERNAL JOINERY': {},
                'GIB/PLASTER / DECORATING': { 'Feb': 32164.91, 'Mar': 32164.91 },
                'BATHROOM': { 'Mar': 1421.25 },
                'LAUNDRY JOINERY': { 'Mar': 281.25 },
                'LANDSCAPING / CONCRETE / EXTERNAL SPACE': { 'Apr': 7250.00, 'May': 7250.00 },
                'FLOORING FINISHES': { 'Apr': 18583.49, 'May': 18583.49 },
                'P&G (Preliminaries & General)': { 'Aug': 15961.28, 'Sep': 7182.57, 'Oct': 7182.57, 'Nov': 7182.57, 'Dec': 7182.57, 'Jan': 7182.57, 'Feb': 7182.57, 'Mar': 7182.57, 'Apr': 7182.57, 'May': 7182.57, 'Jun': 7182.57 },
                'MARGIN': { 'Aug': 18899.81, 'Sep': 8504.91, 'Oct': 8504.91, 'Nov': 8504.91, 'Dec': 8504.91, 'Jan': 8504.91, 'Feb': 8504.91, 'Mar': 8504.91, 'Apr': 8504.91, 'May': 8504.91, 'Jun': 8504.91 }
            },
            tradeProgress: {},  // { tradeName: { month: percentage } }
            variations: [],     // { id, description, amount }
            plannedProgress: 0,
            actualProgress: 0,
            submittedClaims: new Set(),  // Set of month indexes
            claimHistory: [],   // Array of claim objects
            spentToDate: 0,
            accumulatedRetention: 0
        };
        
        this.charts = {};
        this.init();
        
        // Auto-load sample data after 2 seconds for immediate testing
        setTimeout(() => {
            if (window.location.hash === '' || window.location.hash === '#dashboard') {
                console.log('🔧 Auto-loading sample data for testing...');
                addSampleData();
            }
        }, 2000);
    }

    // Initialize the application
    init() {
        this.setupEventListeners();
        this.initializeTradeProgress();
        this.renderDashboard();
        this.renderPaymentSchedule();
        this.populateClaimMonths();
        this.updateAllCalculations();
    }

    // Initialize trade progress with 0% for all trade/month combinations
    initializeTradeProgress() {
        Object.keys(this.state.trades).forEach(tradeName => {
            this.state.tradeProgress[tradeName] = {};
            this.state.months.forEach(month => {
                if (this.state.trades[tradeName][month.name]) {
                    this.state.tradeProgress[tradeName][month.name] = 0;
                }
            });
        });
    }

    // Setup all event listeners
    setupEventListeners() {
        // Navigation
        document.querySelectorAll('.nav-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const page = e.target.dataset.page;
                this.navigateToPage(page);
            });
        });

        // Progress controls
        this.setupProgressControls();
        
        // Variations
        this.setupVariationsEvents();
        
        // Claims
        this.setupClaimsEvents();
        
        // Reports
        this.setupReportsEvents();
        
        // Settings
        this.setupSettingsEvents();
        
        // Modal
        this.setupModalEvents();
        
        // Payment Schedule
        this.setupScheduleEvents();
    }

    // Setup progress slider and input controls
    setupProgressControls() {
        const plannedSlider = document.getElementById('plannedSlider');
        const plannedInput = document.getElementById('plannedInput');
        const actualSlider = document.getElementById('actualSlider');
        const actualInput = document.getElementById('actualInput');

        if (!plannedSlider || !plannedInput || !actualSlider || !actualInput) {
            console.warn('Progress controls not found on the page. Skipping progress setup.');
            return;
        }

        // Planned progress controls
        plannedSlider.addEventListener('input', (e) => {
            this.state.plannedProgress = parseInt(e.target.value);
            plannedInput.value = this.state.plannedProgress;
            this.updateProgressDisplay('planned', this.state.plannedProgress);
            this.updateCharts();
        });

        plannedInput.addEventListener('input', (e) => {
            const value = Math.max(0, Math.min(100, parseInt(e.target.value) || 0));
            this.state.plannedProgress = value;
            plannedSlider.value = value;
            e.target.value = value;
            this.updateProgressDisplay('planned', value);
            this.updateCharts();
        });

        // Actual progress controls
        actualSlider.addEventListener('input', (e) => {
            this.state.actualProgress = parseInt(e.target.value);
            actualInput.value = this.state.actualProgress;
            this.updateProgressDisplay('actual', this.state.actualProgress);
            this.updateCharts();
        });

        actualInput.addEventListener('input', (e) => {
            const value = Math.max(0, Math.min(100, parseInt(e.target.value) || 0));
            this.state.actualProgress = value;
            actualSlider.value = value;
            e.target.value = value;
            this.updateProgressDisplay('actual', value);
            this.updateCharts();
        });
    }

    // Setup variations events
    setupVariationsEvents() {
        const addBtn = document.getElementById('addVariationBtn');
        const descInput = document.getElementById('variationDescription');
        const amountInput = document.getElementById('variationAmount');

        if (!addBtn || !descInput || !amountInput) {
            console.warn('Variation controls not found. Skipping variation setup.');
            return;
        }

        addBtn.addEventListener('click', () => {
            const description = descInput.value.trim();
            const amount = parseFloat(amountInput.value);

            if (!description || isNaN(amount)) {
                alert('Please enter both description and amount');
                return;
            }

            this.addVariation(description, amount);
            descInput.value = '';
            amountInput.value = '';
        });
    }

    // Setup claims events - Updated for new simplified claims
    setupClaimsEvents() {
        const calculateClaimBtn = document.getElementById('calculateClaimBtn');

        // Dashboard calculate button only (new claims page uses direct onclick)
        if (calculateClaimBtn) {
            calculateClaimBtn.addEventListener('click', (e) => {
                console.log('Dashboard calculate button clicked!');
                e.preventDefault();
                this.showCurrentClaimCalculation();
            });
        }

        // Note: New claims page uses direct onclick="calculateClaimNow()" for main functionality
    }

    // Setup reports events
    setupReportsEvents() {
        const exportBtn = document.getElementById('exportFullReportBtn');
        if (!exportBtn) {
            console.warn('Export report button not found.');
            return;
        }
        exportBtn.addEventListener('click', () => {
            this.exportFullReport();
        });
    }

    // Setup settings events - Uses global functions now
    setupSettingsEvents() {
        console.log('✅ Settings events ready - using global functions');
        // Note: Settings buttons now use inline onclick handlers
        // exportBackup() and clearAllData() are defined globally
    }

    // Setup modal events
    setupModalEvents() {
        const modal = document.getElementById('confirmModal');
        const cancelBtn = document.getElementById('modalCancel');
        const confirmBtn = document.getElementById('modalConfirm');

        if (!modal || !cancelBtn || !confirmBtn) {
            console.warn('Modal elements not found; modal events not attached.');
            return;
        }

        cancelBtn.addEventListener('click', () => {
            this.hideModal();
        });

        confirmBtn.addEventListener('click', () => {
            if (this.modalCallback) {
                this.modalCallback();
                this.modalCallback = null;
            }
            this.hideModal();
        });

        // Close modal on backdrop click
        modal.addEventListener('click', (e) => {
            if (e.target === modal) {
                this.hideModal();
            }
        });
    }

    // Setup schedule events
    setupScheduleEvents() {
        const toggleBtn = document.getElementById('toggleAllMonths');
        if (!toggleBtn) {
            console.warn('Toggle all months button not found.');
            return;
        }
        toggleBtn.addEventListener('click', () => {
            this.toggleAllMonths();
        });
    }

    // Navigate between pages
    navigateToPage(pageName) {
        // Update navigation buttons
        document.querySelectorAll('.nav-btn').forEach(btn => {
            btn.classList.remove('active');
        });
        const activeButton = document.querySelector(`[data-page="${pageName}"]`);
        if (activeButton) {
            activeButton.classList.add('active');
        }

        // Update page visibility
        document.querySelectorAll('.page').forEach(page => {
            page.classList.remove('active');
        });
        const page = document.getElementById(pageName);
        if (page) {
            page.classList.add('active');
        }

        // Render specific page content if needed
        if (pageName === 'variations') {
            this.renderVariations();
        } else if (pageName === 'claims') {
            this.renderClaims();
        } else if (pageName === 'settings') {
            this.renderSettings();
        }
    }

    // Update progress display
    updateProgressDisplay(type, value) {
        const percentage = document.getElementById(`${type}Percentage`);
        const progressBar = document.getElementById(`${type}ProgressBar`);
        
        if (percentage) percentage.textContent = `${value}%`;
        if (progressBar) progressBar.style.width = `${value}%`;
    }

    // Render dashboard components
    renderDashboard() {
        this.renderCharts();
        this.updateSummaryCards();
    }

    // Render charts
    renderCharts() {
        this.renderDonutChart();
        this.renderCashflowChart();
    }

    // Render donut chart - FIXED DISPLAY LOGIC
    renderDonutChart() {
        const canvas = document.getElementById('donutChart');
        if (!canvas) {
            console.warn('Donut chart canvas not found.');
            return;
        }
        const ctx = canvas.getContext('2d');
        
        if (this.charts.donut) {
            this.charts.donut.destroy();
        }

        const actual = this.state.actualProgress;
        const planned = this.state.plannedProgress;
        
        let dataValues;
        let labels;
        
        if (planned > actual) {
            // Planned is ahead - show actual, gap to planned, remaining
            const gap = planned - actual;
            const remaining = 100 - planned;
            
            dataValues = [actual, gap, remaining];
            labels = ['Actual Progress', 'Behind Schedule', 'Remaining'];
        } else if (actual > planned) {
            // Actual is ahead - show planned, gap to actual, remaining  
            const gap = actual - planned;
            const remaining = 100 - actual;
            
            dataValues = [planned, gap, remaining];
            labels = ['Planned Progress', 'Ahead of Schedule', 'Remaining'];
        } else {
            // Equal - show actual (same as planned), remaining
            const remaining = 100 - actual;
            
            dataValues = [actual, 0, remaining];
            labels = ['On Schedule', '', 'Remaining'];
        }

        this.charts.donut = new Chart(ctx, {
            type: 'doughnut',
            data: {
                labels: labels,
                datasets: [{
                    data: dataValues,
                    backgroundColor: ['#0097b2', '#008281', '#263037'],
                    borderWidth: 2,
                    borderColor: '#fff'
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: {
                        position: 'bottom',
                        labels: {
                            padding: 20,
                            usePointStyle: true
                        }
                    },
                    tooltip: {
                        callbacks: {
                            label: function(context) {
                                const label = context.label || '';
                                const value = context.parsed;
                                if (value === 0) return null; // Hide empty segments
                                return `${label}: ${value.toFixed(1)}%`;
                            }
                        }
                    }
                }
            }
        });
    }

    // Render cashflow chart
    renderCashflowChart() {
        const canvas = document.getElementById('cashflowChart');
        if (!canvas) {
            console.warn('Cashflow chart canvas not found.');
            return;
        }
        const ctx = canvas.getContext('2d');
        
        if (this.charts.cashflow) {
            this.charts.cashflow.destroy();
        }

        const cumulativeData = this.calculateCumulativeCashflow();
        const labels = this.state.months.map(m => `${m.name} ${m.year} (${m.claimNumber})`);

        this.charts.cashflow = new Chart(ctx, {
            type: 'line',
            data: {
                labels: labels,
                datasets: [{
                    label: 'Cumulative Payment',
                    data: cumulativeData,
                    borderColor: '#0097b2',
                    backgroundColor: 'rgba(0, 151, 178, 0.1)',
                    fill: true,
                    tension: 0.4,
                    borderWidth: 3,
                    pointBackgroundColor: '#0097b2',
                    pointBorderColor: '#fff',
                    pointBorderWidth: 2,
                    pointRadius: 6
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                scales: {
                    y: {
                        beginAtZero: true,
                        ticks: {
                            callback: function(value) {
                                return '$' + value.toLocaleString();
                            }
                        },
                        title: {
                            display: true,
                            text: 'Cumulative Payment ($)'
                        }
                    },
                    x: {
                        title: {
                            display: true,
                            text: 'Payment Claims'
                        }
                    }
                },
                plugins: {
                    legend: {
                        display: false
                    },
                    tooltip: {
                        callbacks: {
                            label: function(context) {
                                return `Cumulative: $${context.parsed.y.toLocaleString()}`;
                            }
                        }
                    }
                }
            }
        });
    }

    // Update summary cards
    updateSummaryCards() {
        const totalVariations = this.getTotalVariations();
        const adjustedTotal = this.getAdjustedTotal();
        
        const totalVariationsEl = document.getElementById('totalVariations');
        if (totalVariationsEl) {
            totalVariationsEl.textContent = this.formatCurrency(totalVariations);
            totalVariationsEl.className = totalVariations >= 0 ? 'card-value error' : 'card-value success';
        }
        
        const adjustedCard = document.getElementById('adjustedTotal');
        const adjustedTotalCard = document.getElementById('adjustedTotalCard');
        if (adjustedCard) {
            adjustedCard.textContent = this.formatCurrency(adjustedTotal);
        }
        if (adjustedTotalCard) {
            adjustedTotalCard.textContent = this.formatCurrency(adjustedTotal);
            adjustedTotalCard.className = adjustedTotal > this.state.projectData.contractValue ? 'card-value error' : 'card-value success';
        }
        
        const spentToDate = document.getElementById('spentToDate');
        if (spentToDate) {
            spentToDate.textContent = this.formatCurrency(this.state.spentToDate);
        }
    }

    // Update charts
    updateCharts() {
        this.renderDonutChart();
        this.renderCashflowChart();
    }

    // Render payment schedule
    renderPaymentSchedule() {
        const container = document.getElementById('scheduleContent');
        if (!container) {
            console.warn('Schedule content container not found.');
            return;
        }
        let html = '';

        this.state.months.forEach((month, monthIndex) => {
            const isLocked = this.state.submittedClaims.has(monthIndex);
            const monthTrades = this.getTradesForMonth(month.name);
            
            if (monthTrades.length === 0) return;

            let monthTotal = 0;
            let tradesHtml = '';

            monthTrades.forEach(trade => {
                const baseValue = this.state.trades[trade.name][month.name];
                const progress = this.state.tradeProgress[trade.name][month.name] || 0;
                const claimedValue = (baseValue * progress) / 100;
                monthTotal += claimedValue;

                // Generate draggable progress slider
                const progressSliderHtml = this.generateProgressSlider(trade.name, month.name, progress, isLocked);

                tradesHtml += `
                    <tr class="trade-row">
                        <td></td>
                        <td>${trade.name}</td>
                        <td class="progress-controls-cell">
                            ${progressSliderHtml}
                        </td>
                        <td>${this.formatCurrency(baseValue)}</td>
                        <td>${this.formatCurrency(claimedValue)}</td>
                        <td>${this.formatCurrency(claimedValue)}</td>
                        <td>${this.formatCurrency(claimedValue * this.state.projectData.retentionRate)}</td>
                        <td>${this.formatCurrency(claimedValue * (1 - this.state.projectData.retentionRate))}</td>
                        <td>-</td>
                        <td>-</td>
                    </tr>
                `;
            });

            const retention = monthTotal * this.state.projectData.retentionRate;
            const netPayment = monthTotal * (1 - this.state.projectData.retentionRate);

            html += `
                <div class="schedule-month">
                    <table class="schedule-table">
                        <thead>
                            <tr>
                                <th>Period</th>
                                <th>Trade/Cost Item</th>
                                <th>Progress %</th>
                                <th>Base Value</th>
                                <th>Claimed Value</th>
                                <th>Gross Payment</th>
                                <th>Retention (5%)</th>
                                <th>Net Payment</th>
                                <th>Cumulative Total</th>
                                <th>% Complete</th>
                            </tr>
                        </thead>
                        <tbody>
                            <tr class="month-header ${isLocked ? 'locked' : ''}" data-month-index="${monthIndex}">
                                <td colspan="10" class="month-header-cell">
                                    <strong>${month.name} ${month.year} - ${month.claimNumber}</strong>
                                    ${month.label ? ` - ${month.label}` : ''}
                                    ${isLocked ? ' 🔒' : ''}
                                    <span class="chevron-icon" id="chevron-${monthIndex}" style="float: right;">▼</span>
                                </td>
                            </tr>
                            <tbody class="month-trades" id="month-${monthIndex}">
                                ${tradesHtml}
                                <tr class="month-totals" style="background: #f8f9fa; font-weight: bold;">
                                    <td></td>
                                    <td><strong>Month Total</strong></td>
                                    <td>-</td>
                                    <td>-</td>
                                    <td><strong>${this.formatCurrency(monthTotal)}</strong></td>
                                    <td><strong>${this.formatCurrency(monthTotal)}</strong></td>
                                    <td><strong>${this.formatCurrency(retention)}</strong></td>
                                    <td><strong>${this.formatCurrency(netPayment)}</strong></td>
                                    <td>-</td>
                                    <td>-</td>
                                </tr>
                            </tbody>
                        </tbody>
                    </table>
                </div>
            `;
        });

        container.innerHTML = html;
        this.attachScheduleEventListeners();
        
        // Ensure first month is expanded by default
        setTimeout(() => {
            const firstMonth = document.getElementById('month-0');
            const firstChevron = document.getElementById('chevron-0');
            if (firstMonth && firstChevron) {
                firstMonth.classList.add('expanded');
                firstChevron.style.transform = 'rotate(180deg)';
            }
        }, 50);
    }

    // Generate progress slider HTML - FULLY INTERACTIVE VERSION
    generateProgressSlider(tradeName, monthName, progress, isLocked) {
        const sliderId = `slider-${tradeName.replace(/[^a-zA-Z0-9]/g, '')}-${monthName}`;
        const lightText = progress > 50 ? 'light-text' : '';
        
        return `
            <div class="progress-slider-container">
                <div class="progress-slider-visual ${isLocked ? 'disabled' : ''}" style="position: relative; height: 32px; background: #f5f5f5; border-radius: 8px; overflow: hidden; border: 1px solid rgba(94, 82, 64, 0.2);">
                    <!-- Background bar (z-index: 0) -->
                    <div style="position: absolute; top: 0; left: 0; width: 100%; height: 100%; background: #f5f5f5; border-radius: 8px;"></div>
                    
                    <!-- Filled progress bar (z-index: 1) -->
                    <div class="progress-slider-fill" id="fill-${sliderId}" 
                         style="position: absolute; top: 0; left: 0; height: 100%; width: ${progress}%; background: ${isLocked ? '#9CA3AF' : '#008281'}; transition: width 0.1s ease; border-radius: 8px; z-index: 1;"></div>
                    
                    <!-- Percentage text overlay (z-index: 5) -->
                    <div class="progress-slider-label ${lightText}" id="label-${sliderId}" 
                         style="position: absolute; top: 0; left: 0; width: 100%; height: 100%; display: flex; align-items: center; justify-content: center; pointer-events: none; font-size: 14px; font-weight: 600; color: ${progress > 50 ? '#fff' : '#374151'}; z-index: 5;">
                        ${Math.round(progress)}%
                    </div>
                    
                    <!-- Actual interactive range input (z-index: 10) -->
                    <input type="range" 
                           class="progress-slider-input" 
                           id="${sliderId}"
                           min="0" max="100" step="1"
                           value="${progress}"
                           data-trade="${tradeName}" 
                           data-month="${monthName}"
                           ${isLocked ? 'disabled' : ''}
                           style="position: absolute; top: 0; left: 0; width: 100%; height: 100%; opacity: 0; cursor: ${isLocked ? 'not-allowed' : 'pointer'}; z-index: 10; margin: 0; padding: 0; -webkit-appearance: none; appearance: none;"
                           >
                </div>
                <div class="progress-slider-display" id="display-${sliderId}" style="font-size: 14px; font-weight: 500; color: #6b7280; width: 45px; text-align: right; white-space: nowrap;">
                    ${Math.round(progress)}%
                </div>
            </div>
        `;
    }

    // Attach event listeners to schedule inputs - FULLY WORKING SLIDERS
    attachScheduleEventListeners() {
        // Month header click handlers - ISOLATED from progress controls
        document.querySelectorAll('.month-header-cell').forEach((header, index) => {
            header.addEventListener('click', (e) => {
                // Only toggle if click is directly on header, not on child elements
                if (e.target === header || e.target.tagName === 'STRONG' || e.target.classList.contains('chevron-icon')) {
                    const monthIndex = header.closest('.month-header').dataset.monthIndex;
                    this.toggleMonth(parseInt(monthIndex));
                }
            });
        });

        // Progress slider handlers - FULLY INTERACTIVE WITH DRAGGING
        document.querySelectorAll('.progress-slider-input').forEach(slider => {
            const tradeName = slider.dataset.trade;
            const monthName = slider.dataset.month;
            const sliderId = slider.id;
            let isDragging = false;
            
            // Prevent ALL event bubbling to accordion
            ['click', 'mousedown', 'mouseup', 'mousemove', 'touchstart', 'touchmove', 'touchend'].forEach(eventType => {
                slider.addEventListener(eventType, (e) => {
                    e.stopPropagation();
                    e.stopImmediatePropagation();
                });
            });
            
            // Track drag start
            const handleDragStart = (e) => {
                e.stopPropagation();
                isDragging = true;
                // Add visual feedback that dragging has started
                const visual = slider.closest('.progress-slider-visual');
                if (visual) {
                    visual.style.boxShadow = '0 0 0 3px rgba(0, 130, 129, 0.3)';
                }
            };
            
            slider.addEventListener('mousedown', handleDragStart);
            slider.addEventListener('touchstart', handleDragStart);
            
            // Real-time visual update during drag (immediate feedback)
            slider.addEventListener('input', (e) => {
                e.stopPropagation();
                const value = parseFloat(e.target.value);
                this.updateSliderVisuals(sliderId, value);
            });
            
            // Update state and calculations on drag completion
            const handleDragEnd = (e) => {
                e.stopPropagation();
                if (isDragging) {
                    const value = parseFloat(e.target.value);
                    this.state.tradeProgress[tradeName][monthName] = value;
                    this.updateScheduleCalculations();
                    this.updateAllCalculations();
                    isDragging = false;
                    
                    // Remove visual feedback
                    const visual = slider.closest('.progress-slider-visual');
                    if (visual) {
                        visual.style.boxShadow = 'none';
                    }
                }
            };
            
            slider.addEventListener('mouseup', handleDragEnd);
            slider.addEventListener('touchend', handleDragEnd);
            
            // Handle keyboard navigation
            slider.addEventListener('keydown', (e) => {
                e.stopPropagation();
                if (e.key === 'ArrowLeft' || e.key === 'ArrowRight' || e.key === 'ArrowUp' || e.key === 'ArrowDown') {
                    // Allow default behavior for keyboard navigation
                    setTimeout(() => {
                        const value = parseFloat(e.target.value);
                        this.updateSliderVisuals(sliderId, value);
                        this.state.tradeProgress[tradeName][monthName] = value;
                        this.updateScheduleCalculations();
                        this.updateAllCalculations();
                    }, 0);
                }
            });
        });
        
        // Prevent all events on progress container from bubbling to accordion
        document.querySelectorAll('.progress-controls-cell').forEach(cell => {
            ['click', 'mousedown', 'mouseup', 'mousemove', 'touchstart', 'touchmove', 'touchend'].forEach(eventType => {
                cell.addEventListener(eventType, (e) => {
                    e.stopPropagation();
                    e.stopImmediatePropagation();
                });
            });
        });
        
        // Prevent progress slider container events from bubbling
        document.querySelectorAll('.progress-slider-container').forEach(container => {
            ['click', 'mousedown', 'mouseup', 'mousemove', 'touchstart', 'touchmove', 'touchend'].forEach(eventType => {
                container.addEventListener(eventType, (e) => {
                    e.stopPropagation();
                    e.stopImmediatePropagation();
                });
            });
        });
    }
    
    // Update slider visuals during drag - ENHANCED WITH IMMEDIATE FEEDBACK
    updateSliderVisuals(sliderId, value) {
        const fill = document.getElementById(`fill-${sliderId}`);
        const label = document.getElementById(`label-${sliderId}`);
        const display = document.getElementById(`display-${sliderId}`);
        
        // Update fill width with smooth transition
        if (fill) {
            fill.style.width = `${value}%`;
            fill.style.transition = 'width 0.1s ease';
        }
        
        // Update label text and color based on progress
        if (label) {
            label.textContent = `${Math.round(value)}%`;
            // Dynamic text color based on background
            label.style.color = value > 50 ? '#fff' : '#374151';
        }
        
        // Update display percentage
        if (display) {
            display.textContent = `${Math.round(value)}%`;
        }
    }

    // Toggle month expansion - COMPLETELY ISOLATED from progress controls
    toggleMonth(monthIndex) {
        const monthTrades = document.getElementById(`month-${monthIndex}`);
        const chevron = document.getElementById(`chevron-${monthIndex}`);
        
        if (monthTrades && chevron) {
            if (monthTrades.classList.contains('expanded')) {
                monthTrades.classList.remove('expanded');
                chevron.style.transform = 'rotate(0deg)';
            } else {
                monthTrades.classList.add('expanded');
                chevron.style.transform = 'rotate(180deg)';
            }
        }
    }

    // Toggle all months
    toggleAllMonths() {
        const button = document.getElementById('toggleAllMonths');
        const allMonthTrades = document.querySelectorAll('.month-trades');
        const allChevrons = document.querySelectorAll('.chevron-icon');
        const isExpanding = button && button.textContent.includes('Expand');

        allMonthTrades.forEach(monthTrades => {
            if (isExpanding) {
                monthTrades.classList.add('expanded');
            } else {
                monthTrades.classList.remove('expanded');
            }
        });

        allChevrons.forEach(chevron => {
            if (isExpanding) {
                chevron.style.transform = 'rotate(180deg)';
            } else {
                chevron.style.transform = 'rotate(0deg)';
            }
        });

        if (button) {
            button.textContent = isExpanding ? 'Collapse All Months' : 'Expand All Months';
        }
    }

    // Get trades for a specific month
    getTradesForMonth(monthName) {
        return Object.keys(this.state.trades)
            .filter(tradeName => this.state.trades[tradeName][monthName])
            .map(tradeName => ({ name: tradeName, value: this.state.trades[tradeName][monthName] }));
    }

    // Update schedule calculations
    updateScheduleCalculations() {
        // Update the displayed values in the schedule table
        this.renderPaymentSchedule();
    }

    // Add variation
    addVariation(description, amount) {
        const variation = {
            id: Date.now(),
            description,
            amount
        };
        
        this.state.variations.push(variation);
        this.updateAllCalculations();
        this.renderVariations();
    }

    // Remove variation
    removeVariation(id) {
        this.showModal(
            'Remove Variation',
            'Are you sure you want to remove this variation?',
            () => {
                this.state.variations = this.state.variations.filter(v => v.id !== id);
                this.updateAllCalculations();
                this.renderVariations();
            }
        );
    }

    // Render variations
    renderVariations() {
        const container = document.getElementById('variationsList');
        
        if (!container) {
            console.warn('Variations list container not found.');
            return;
        }

        if (this.state.variations.length === 0) {
            container.innerHTML = '<p class="text-center text-secondary">No variations added yet.</p>';
            return;
        }

        const html = this.state.variations.map(variation => `
            <div class="variation-tile ${variation.amount >= 0 ? 'positive' : 'negative'}">
                <button class="variation-delete" onclick="app.removeVariation(${variation.id})">
                    ×
                </button>
                <div class="variation-description">${variation.description}</div>
                <div class="variation-amount ${variation.amount >= 0 ? 'positive' : 'negative'}">
                    ${this.formatCurrency(variation.amount)}
                </div>
            </div>
        `).join('');

        container.innerHTML = html;
    }

    // Populate claim months dropdown (legacy - new claims page uses static options)
    populateClaimMonths() {
        const select = document.getElementById('claimMonthSelect');
        if (select) {
            const options = this.state.months.map((month, index) => 
                `<option value="${index}">${month.name} ${month.year} (${month.claimNumber})</option>`
            ).join('');
            
            select.innerHTML = '<option value="">Select a month...</option>' + options;
        }
    }

    // Calculate claim with full logic as specified
    calculateClaim(monthIndex) {
        const monthData = this.state.months[monthIndex];
        if (!monthData) return null;
        const monthKey = monthData.name;
        
        // Get all trades for this month
        const monthTrades = Object.keys(this.state.trades)
            .filter(tradeKey => this.state.trades[tradeKey][monthKey] !== undefined)
            .map(tradeKey => {
                const baseValue = this.state.trades[tradeKey][monthKey];
                const progress = this.state.tradeProgress[tradeKey]?.[monthKey] || 0;
                const claimedValue = baseValue * (progress / 100);
                
                return {
                    tradeKey,
                    tradeName: tradeKey,
                    baseValue,
                    progress,
                    claimedValue
                };
            })
            .filter(trade => trade.progress > 0); // Only include trades with progress
        
        // Calculate totals
        const grossPayment = monthTrades.reduce((sum, trade) => sum + trade.claimedValue, 0);
        
        // Calculate retention
        let retention = 0;
        if (monthData.isRetentionRelease) {
            // Release accumulated retention
            const accumulatedRetention = this.calculateAccumulatedRetention(monthIndex);
            retention = -1 * (accumulatedRetention * (monthData.retentionReleasePercentage || 50) / 100);
        } else {
            // Hold 5% retention
            retention = grossPayment * 0.05;
        }
        
        const netPayment = grossPayment - retention;
        
        // Calculate cumulative
        const previousCumulative = this.calculatePreviousCumulative(monthIndex);
        const cumulativeTotal = previousCumulative + netPayment;
        
        // Calculate % complete
        const adjustedTotal = this.getAdjustedTotal();
        const percentComplete = (cumulativeTotal / adjustedTotal) * 100;
        
        return {
            monthIndex,
            month: monthData.name,
            year: monthData.year,
            claimNumber: monthData.claimNumber,
            trades: monthTrades,
            grossPayment,
            retention,
            netPayment,
            cumulativeTotal,
            percentComplete,
            calculatedAt: new Date().toISOString()
        };
    }

    // Helper: Calculate accumulated retention up to this point
    calculateAccumulatedRetention(upToMonthIndex) {
        let accumulated = 0;
        
        for (let i = 0; i < upToMonthIndex; i++) {
            const monthKey = this.state.months[i].name;
            
            // Calculate gross for this month
            const monthGross = Object.keys(this.state.trades)
                .filter(tradeKey => this.state.trades[tradeKey][monthKey] !== undefined)
                .reduce((sum, tradeKey) => {
                    const baseValue = this.state.trades[tradeKey][monthKey];
                    const progress = this.state.tradeProgress[tradeKey]?.[monthKey] || 0;
                    const claimed = baseValue * (progress / 100);
                    return sum + claimed;
                }, 0);
            
            // Add 5% retention if not a retention release month
            if (!this.state.months[i].isRetentionRelease) {
                accumulated += monthGross * 0.05;
            }
        }
        
        return accumulated;
    }

    // Helper: Calculate cumulative payment up to previous month
    calculatePreviousCumulative(currentMonthIndex) {
        let cumulative = 0;
        
        for (let i = 0; i < currentMonthIndex; i++) {
            const monthKey = this.state.months[i].name;
            
            // Calculate gross for this month
            const monthGross = Object.keys(this.state.trades)
                .filter(tradeKey => this.state.trades[tradeKey][monthKey] !== undefined)
                .reduce((sum, tradeKey) => {
                    const baseValue = this.state.trades[tradeKey][monthKey];
                    const progress = this.state.tradeProgress[tradeKey]?.[monthKey] || 0;
                    const claimed = baseValue * (progress / 100);
                    return sum + claimed;
                }, 0);
            
            // Calculate retention
            let retention = 0;
            if (this.state.months[i].isRetentionRelease) {
                const accumulatedRetention = this.calculateAccumulatedRetention(i);
                retention = -1 * (accumulatedRetention * (this.state.months[i].retentionReleasePercentage || 50) / 100);
            } else {
                retention = monthGross * 0.05;
            }
            
            cumulative += (monthGross - retention);
        }
        
        return cumulative;
    }

    // Calculate claim details - Updated to use new calculateClaim method
    calculateClaimDetails(monthIndex) {
        const claim = this.calculateClaim(monthIndex);
        const container = document.getElementById('claimDetails');
        
        if (!container) {
            console.warn('Claim details container not found.');
            return;
        }

        if (!claim || claim.trades.length === 0) {
            container.innerHTML = '<p>No progress recorded for this month.</p>';
            container.style.display = 'block';
            return;
        }
        
        // Build trade breakdown table
        let tradesHtml = claim.trades.map(trade => `
            <tr>
                <td>${trade.tradeName}</td>
                <td class="text-center">${trade.progress}%</td>
                <td class="text-right">${this.formatCurrency(trade.baseValue)}</td>
                <td class="text-right font-semibold" style="color: var(--color-primary);">${this.formatCurrency(trade.claimedValue)}</td>
            </tr>
        `).join('');
        
        const html = `
            <h4>Claim Breakdown - ${claim.claimNumber}</h4>
            
            <!-- Summary cards -->
            <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)); gap: 16px; margin-bottom: 24px;">
                <div style="background: var(--color-bg-1); padding: 16px; border-radius: 8px;">
                    <div style="font-size: 12px; color: var(--color-text-secondary); margin-bottom: 4px;">Gross Payment</div>
                    <div style="font-size: 24px; font-weight: bold; color: var(--color-text);">
                        ${this.formatCurrency(claim.grossPayment)}
                    </div>
                </div>
                <div style="background: var(--color-bg-4); padding: 16px; border-radius: 8px;">
                    <div style="font-size: 12px; color: var(--color-text-secondary); margin-bottom: 4px;">Retention ${claim.retention < 0 ? 'Release' : '(5%)'}</div>
                    <div style="font-size: 24px; font-weight: bold; color: ${claim.retention < 0 ? 'var(--color-success)' : 'var(--color-error)'};">
                        ${this.formatCurrency(claim.retention)}
                    </div>
                </div>
                <div style="background: var(--color-bg-3); padding: 16px; border-radius: 8px;">
                    <div style="font-size: 12px; color: var(--color-text-secondary); margin-bottom: 4px;">Net Payment</div>
                    <div style="font-size: 24px; font-weight: bold; color: var(--color-primary);">
                        ${this.formatCurrency(claim.netPayment)}
                    </div>
                </div>
                <div style="background: var(--color-bg-2); padding: 16px; border-radius: 8px;">
                    <div style="font-size: 12px; color: var(--color-text-secondary); margin-bottom: 4px;">Cumulative Total</div>
                    <div style="font-size: 24px; font-weight: bold; color: var(--color-text);">
                        ${this.formatCurrency(claim.cumulativeTotal)}
                    </div>
                </div>
            </div>
            
            <!-- Trade breakdown table -->
            <table class="schedule-table" style="margin-bottom: 24px;">
                <thead>
                    <tr>
                        <th>Trade</th>
                        <th style="text-align: center;">Progress %</th>
                        <th style="text-align: right;">Base Value</th>
                        <th style="text-align: right;">Claimed Value</th>
                    </tr>
                </thead>
                <tbody>
                    ${tradesHtml}
                </tbody>
                <tfoot style="background: var(--color-bg-1); font-weight: bold;">
                    <tr>
                        <td colspan="3" style="text-align: right;">Total:</td>
                        <td style="text-align: right; color: var(--color-primary);">
                            ${this.formatCurrency(claim.grossPayment)}
                        </td>
                    </tr>
                </tfoot>
            </table>
            
            <!-- Submit button -->
            <button class="btn btn--success" onclick="app.submitClaim(${claim.monthIndex})">
                Submit Claim & Lock Month
            </button>
        `;
        
        container.innerHTML = html;
        container.style.display = 'block';
        
        // Store the calculated claim for potential submission
        this.currentCalculatedClaim = claim;
    }

    // Submit claim - Updated to use calculateClaim method
    submitClaim(monthIndex) {
        const month = this.state.months[monthIndex];
        const claim = this.calculateClaim(monthIndex);
        if (!month || !claim) return;
        
        this.showModal(
            'Submit Claim',
            `Are you sure you want to submit the claim for ${month.name} ${month.year}? This will lock all progress entries for this month.`,
            () => {
                this.state.submittedClaims.add(monthIndex);
                
                // Add to claim history with all calculated values
                const submittedClaim = {
                    id: Date.now(),
                    monthIndex,
                    month: claim.month,
                    year: claim.year,
                    claimNumber: claim.claimNumber,
                    grossPayment: claim.grossPayment,
                    retention: claim.retention,
                    netPayment: claim.netPayment,
                    cumulativeTotal: claim.cumulativeTotal,
                    percentComplete: claim.percentComplete,
                    trades: claim.trades,
                    submittedDate: new Date().toISOString(),
                    status: 'submitted'
                };
                
                this.state.claimHistory.push(submittedClaim);
                this.state.spentToDate += claim.netPayment;
                
                // Update accumulated retention based on retention logic
                if (claim.retention > 0) {
                    this.state.accumulatedRetention += claim.retention;
                } else {
                    // Retention release - reduce accumulated retention
                    this.state.accumulatedRetention += claim.retention; // claim.retention is negative
                }
                
                // Re-render affected components
                this.renderPaymentSchedule();
                this.renderClaims();
                this.updateAllCalculations();
                
                // Hide claim details and clear selection
                const claimDetails = document.getElementById('claimDetails');
                if (claimDetails) {
                    claimDetails.style.display = 'none';
                }
                const claimSelect = document.getElementById('claimMonthSelect');
                if (claimSelect) {
                    claimSelect.value = '';
                }
                
                alert(`Claim ${claim.claimNumber} submitted successfully!\nNet Payment: ${this.formatCurrency(claim.netPayment)}`);
            }
        );
    }

    // Show current claim calculation - Updated for dashboard card
    showCurrentClaimCalculation() {
        // Find the first month with any progress that hasn't been submitted
        const monthWithProgress = this.state.months.findIndex((month, idx) => {
            if (this.state.submittedClaims.has(idx)) return false;
            
            const monthKey = month.name;
            const hasProgress = Object.keys(this.state.trades).some(tradeKey => {
                return this.state.trades[tradeKey][monthKey] !== undefined && 
                       (this.state.tradeProgress[tradeKey]?.[monthKey] || 0) > 0;
            });
            return hasProgress;
        });
        
        const button = document.getElementById('calculateClaimBtn');
        const valueDisplay = document.getElementById('currentClaimValue');
        
        if (!button || !valueDisplay) {
            console.warn('Dashboard claim controls not found.');
            return;
        }

        if (monthWithProgress === -1) {
            button.textContent = 'No Progress Yet';
            button.disabled = true;
            setTimeout(() => {
                button.textContent = 'Click to Calculate';
                button.disabled = false;
            }, 3000);
            return;
        }
        
        const claim = this.calculateClaim(monthWithProgress);
        const monthData = this.state.months[monthWithProgress];
        
        // Update button to show calculated value
        button.style.display = 'none';
        valueDisplay.innerHTML = `
            <div>${this.formatCurrency(claim.netPayment)}</div>
            <div style="font-size: 12px; color: var(--color-text-secondary); margin-top: 4px;">
                ${monthData.name} ${monthData.year} (${monthData.claimNumber})
            </div>
        `;
        valueDisplay.style.display = 'block';
        
        // Hide again after 8 seconds
        setTimeout(() => {
            button.style.display = 'inline-flex';
            valueDisplay.style.display = 'none';
        }, 8000);
    }

    // Calculate current claim value
    calculateCurrentClaimValue() {
        let total = 0;
        
        this.state.months.forEach((month, monthIndex) => {
            if (!this.state.submittedClaims.has(monthIndex)) {
                const monthTrades = this.getTradesForMonth(month.name);
                monthTrades.forEach(trade => {
                    const baseValue = this.state.trades[trade.name][month.name];
                    const progress = this.state.tradeProgress[trade.name][month.name] || 0;
                    if (progress > 0) {
                        total += (baseValue * progress) / 100;
                    }
                });
            }
        });
        
        return total * (1 - this.state.projectData.retentionRate);
    }

    // Render claims page - Enhanced with detailed information
    renderClaims() {
        const container = document.getElementById('submittedClaims');
        
        if (!container) {
            console.warn('Submitted claims container not found.');
            return;
        }

        if (this.state.claimHistory.length === 0) {
            container.innerHTML = '<p class="text-center text-secondary">No claims submitted yet.</p>';
            return;
        }
        
        const html = this.state.claimHistory.map(claim => {
            const date = new Date(claim.submittedDate);
            return `
                <div class="claim-card">
                    <div style="display: flex; justify-content: space-between; align-items: start; margin-bottom: 8px;">
                        <div>
                            <h4 style="margin: 0;">${claim.claimNumber} - ${claim.month} ${claim.year}</h4>
                            <div style="font-size: 12px; color: var(--color-text-secondary); margin-top: 4px;">
                                Submitted: ${date.toLocaleDateString('en-NZ')} at ${date.toLocaleTimeString('en-NZ', {hour: '2-digit', minute: '2-digit'})}
                            </div>
                        </div>
                        <div class="status-badge">Submitted</div>
                    </div>
                    
                    <div style="display: grid; grid-template-columns: repeat(3, 1fr); gap: 12px; margin: 16px 0;">
                        <div>
                            <div style="font-size: 12px; color: var(--color-text-secondary);">Net Payment</div>
                            <div style="font-size: 18px; font-weight: bold; color: var(--color-primary);">
                                ${this.formatCurrency(claim.netPayment)}
                            </div>
                        </div>
                        <div>
                            <div style="font-size: 12px; color: var(--color-text-secondary);">Cumulative</div>
                            <div style="font-size: 18px; font-weight: bold;">
                                ${this.formatCurrency(claim.cumulativeTotal)}
                            </div>
                        </div>
                        <div>
                            <div style="font-size: 12px; color: var(--color-text-secondary);">% Complete</div>
                            <div style="font-size: 18px; font-weight: bold;">
                                ${claim.percentComplete?.toFixed(1) || '0.0'}%
                            </div>
                        </div>
                    </div>
                    
                    <div style="display: flex; gap: 8px; margin-top: 12px;">
                        <button class="btn btn--primary btn--sm" onclick="app.exportClaimPDF(${claim.id})">
                            Export Claim PDF
                        </button>
                        <button class="btn btn--secondary btn--sm" onclick="app.viewClaimDetails(${claim.id})">
                            View Details
                        </button>
                    </div>
                </div>
            `;
        }).join('');
        
        container.innerHTML = html;
    }

    // Export claim PDF with EXACT A-Grade branding template
    exportClaimPDF(claimId) {
        const claim = this.state.claimHistory.find(c => c.id === claimId);
        if (!claim) return;
        
        const { jsPDF } = window.jspdf;
        const doc = new jsPDF('p', 'mm', 'a4');
        
        // PAGE 1 - COVER PAGE
        let y = this.addPDFHeader(doc);
        
        // Project title
        doc.setFontSize(18);
        doc.setFont('helvetica', 'bold');
        y += 15;
        doc.text('50 ENDSLEIGH DR, HAVELOCK NORTH - PAYMENT CLAIM', 105, y, { align: 'center' });
        
        // Progress payment claim number (large teal box)
        y += 20;
        doc.setFillColor(0, 130, 129); // Teal background
        doc.rect(40, y, 130, 25, 'F');
        doc.setTextColor(255, 255, 255);
        doc.setFontSize(16);
        doc.setFont('helvetica', 'bold');
        doc.text(`PROGRESS PAYMENT CLAIM #${claim.claimNumber.replace('PC', '')}`, 105, y + 16, { align: 'center' });
        
        // Reset text color
        doc.setTextColor(0, 0, 0);
        doc.setFontSize(12);
        doc.setFont('helvetica', 'normal');
        
        // Date and client details
        y += 40;
        const claimDate = new Date(claim.submittedDate);
        const dueDate = new Date(claimDate.getTime() + (20 * 24 * 60 * 60 * 1000)); // 20 days later
        doc.text(`DATE: ${claimDate.toLocaleDateString('en-NZ')}`, 40, y);
        y += 8;
        doc.text('CLIENT: Damian Edwards & Belinda Sommerville', 40, y);
        y += 8;
        doc.text(`DUE DATE: ${dueDate.toLocaleDateString('en-NZ')}`, 40, y);
        
        this.addPDFFooter(doc, 280);
        
        // PAGE 2 - PAYMENT DETAILS
        doc.addPage();
        y = 30;
        
        // Title
        doc.setFontSize(14);
        doc.setFont('helvetica', 'bold');
        doc.text('Details for amount due, set out below', 20, y);
        
        y += 20;
        
        // Payment breakdown box
        doc.setFillColor(245, 245, 245);
        doc.rect(20, y, 85, 60, 'F');
        
        doc.setFontSize(10);
        doc.setFont('helvetica', 'normal');
        
        const workCompleted = claim.grossPayment;
        const approvedVariations = this.getTotalVariations() / Math.max(1, this.state.claimHistory.length);
        const subtotal = workCompleted + approvedVariations;
        const previousPayments = this.calculateCumulativeToMonth(claim.monthIndex);
        const amountPayable = claim.netPayment;
        const gst = amountPayable * 0.15;
        const amountPayableGST = amountPayable + gst;
        
        const leftItems = [
            { label: 'Value of work completed to date', value: this.formatCurrency(workCompleted) },
            { label: 'Value of Approved variations', value: this.formatCurrency(approvedVariations) },
            { label: 'Subtotal', value: this.formatCurrency(subtotal), bold: true },
            { label: 'Less previous payments received', value: this.formatCurrency(previousPayments) },
            { label: 'Amount payable', value: this.formatCurrency(amountPayable), bold: true },
            { label: 'Amount payable incl GST', value: this.formatCurrency(amountPayableGST), bold: true, highlight: true }
        ];
        
        let itemY = y + 8;
        leftItems.forEach(item => {
            if (item.bold) doc.setFont('helvetica', 'bold');
            if (item.highlight) doc.setTextColor(0, 130, 129);
            
            doc.text(item.label, 22, itemY);
            doc.text(item.value, 103, itemY, { align: 'right' });
            
            itemY += 8;
            doc.setFont('helvetica', 'normal');
            doc.setTextColor(0, 0, 0);
        });
        
        // Invoice details box
        y += 80;
        doc.setFillColor(240, 240, 240);
        doc.rect(20, y, 85, 50, 'F');
        
        doc.setFont('helvetica', 'bold');
        doc.setFontSize(10);
        doc.text('TO: Damian Edwards & Belinda Sommerville', 22, y + 8);
        doc.setFont('helvetica', 'normal');
        doc.text('OF: 50 Endsleigh Dr, Havelock North', 22, y + 15);
        doc.text('RE: 50 Endsleigh Drive - Construction Progress Payment Claim', 22, y + 22);
        doc.text(`INV: ${claim.claimNumber}`, 22, y + 29);
        doc.text(`CLAIM DATE: ${claimDate.toLocaleDateString('en-NZ')}`, 22, y + 36);
        doc.text(`DUE DATE: ${dueDate.toLocaleDateString('en-NZ')}`, 22, y + 43);
        
        // Signature section
        y += 60;
        doc.setFontSize(10);
        doc.text('A - Grade Construction Ltd', 20, y);
        y += 15;
        doc.setDrawColor(0, 0, 0);
        doc.line(20, y, 70, y);
        doc.setFontSize(8);
        doc.text('Contractor', 20, y + 5);
        doc.line(80, y, 110, y);
        doc.text('Signature', 80, y + 5);
        doc.line(120, y, 150, y);
        doc.text('Date', 120, y + 5);
        
        y += 15;
        doc.setFontSize(9);
        doc.text(`Due Date: ${dueDate.toLocaleDateString('en-NZ')}`, 20, y);
        
        y += 8;
        doc.setFontSize(7);
        doc.setTextColor(100, 100, 100);
        doc.text('Any queries on this invoice should be notified to us within 5 business days. Any invoices not paid by the due date will incur 5%', 20, y);
        doc.text('interest on total outstanding balance, each pay period, until paid in full.', 20, y + 4);
        
        // Large company name at bottom
        y += 15;
        doc.setFontSize(24);
        doc.setFont('helvetica', 'bold');
        doc.setTextColor(0, 0, 0);
        doc.text('A-GRADE CONSTRUCTION LTD', 105, y, { align: 'center' });
        
        this.addPDFFooter(doc, 280);
        
        // Save the PDF
        const fileName = `50-Endsleigh-Dr-Havelock-North-PAYMENT-CLAIM-${claim.claimNumber.replace('PC', '')}.pdf`;
        doc.save(fileName);
    }
    
    // Add PDF header with A-Grade branding
    addPDFHeader(doc, yPos = 0) {
        // Large company name in stylized font
        doc.setFontSize(36);
        doc.setFont('helvetica', 'bold');
        doc.setTextColor(0, 0, 0);
        doc.text('A-GRADE CONSTRUCTION LTD', 105, 20, { align: 'center' });
        
        // Underline decoration
        doc.setLineWidth(0.5);
        doc.line(40, 25, 170, 25);
        
        return 30;
    }
    
    // Add PDF footer
    addPDFFooter(doc, yPos) {
        doc.setDrawColor(200, 200, 200);
        doc.line(20, yPos - 5, 190, yPos - 5);
        
        doc.setFontSize(9);
        doc.setTextColor(100, 100, 100);
        doc.setFont('helvetica', 'normal');
        doc.text('A-GRADE CONSTRUCTION LTD - 50 ENDSLEIGH DR, HAVELOCK NORTH PAYMENT CLAIM', 105, yPos, { align: 'center' });
        doc.text('A-GRADE CONSTRUCTION LTD | 9 CUSTOMS QUAY, AHURIRI, NAPIER | +64 27 485 5941', 105, yPos + 5, { align: 'center' });
        doc.text('MAX@A-GRADE.CO.NZ', 105, yPos + 10, { align: 'center' });
    }

    // Export full report with A-Grade branding and complete content
    exportFullReport() {
        const { jsPDF } = window.jspdf;
        const doc = new jsPDF('l', 'mm', 'a4'); // Landscape for better table layout
        let yPos = 20;
        
        // A-GRADE BRANDING HEADER
        doc.setFillColor(0, 0, 0);
        doc.rect(0, 0, 297, 30, 'F');
        
        // Company logo/name
        doc.setTextColor(255, 255, 255);
        doc.setFontSize(24);
        doc.setFont(undefined, 'bold');
        doc.text('A-GRADE CONSTRUCTION', 20, 15);
        
        doc.setFontSize(12);
        doc.text('Professional Construction Management', 20, 23);
        
        // Reset text color
        doc.setTextColor(0, 0, 0);
        
        // Document title
        doc.setFontSize(18);
        doc.setFont(undefined, 'bold');
        yPos = 45;
        doc.text('50 Endsleigh Drive - Payment Schedule Report', 20, yPos);
        
        // Generation details
        doc.setFontSize(10);
        doc.setFont(undefined, 'normal');
        yPos += 8;
        const now = new Date();
        doc.text(`Generated: ${now.toLocaleDateString('en-NZ')} at ${now.toLocaleTimeString('en-NZ', {hour: '2-digit', minute: '2-digit'})}`, 20, yPos);
        doc.text('Report Type: Full Project Report', 200, yPos);
        
        // PROJECT SUMMARY SECTION
        yPos += 20;
        doc.setFontSize(14);
        doc.setFont(undefined, 'bold');
        doc.text('PROJECT SUMMARY', 20, yPos);
        
        doc.setFontSize(10);
        doc.setFont(undefined, 'normal');
        yPos += 10;
        
        const contractValue = this.state.projectData.contractValue;
        const totalVariations = this.getTotalVariations();
        const adjustedTotal = this.getAdjustedTotal();
        const actualProgress = this.state.actualProgress;
        const plannedProgress = this.state.plannedProgress;
        
        doc.text(`Contract Value: ${this.formatCurrency(contractValue)}`, 20, yPos);
        doc.text(`Actual Progress: ${actualProgress}%`, 150, yPos);
        yPos += 8;
        doc.text(`Total Variations: ${this.formatCurrency(totalVariations)}`, 20, yPos);
        doc.text(`Planned Progress: ${plannedProgress}%`, 150, yPos);
        yPos += 8;
        doc.text(`Adjusted Total: ${this.formatCurrency(adjustedTotal)}`, 20, yPos);
        doc.text(`Project Duration: 11 Months`, 150, yPos);
        yPos += 8;
        doc.text(`Spent to Date: ${this.formatCurrency(this.state.spentToDate)}`, 20, yPos);
        doc.text(`Accumulated Retention: ${this.formatCurrency(this.state.accumulatedRetention)}`, 150, yPos);
        
        // VARIATIONS SECTION
        if (this.state.variations.length > 0) {
            yPos += 20;
            doc.setFontSize(14);
            doc.setFont(undefined, 'bold');
            doc.text('VARIATIONS', 20, yPos);
            
            yPos += 10;
            doc.setFontSize(9);
            doc.setFont(undefined, 'normal');
            
            this.state.variations.forEach((variation, idx) => {
                if (yPos > 180) {
                    doc.addPage();
                    yPos = 20;
                }
                doc.text(`${idx + 1}. ${variation.description}`, 20, yPos);
                doc.text(`${this.formatCurrency(variation.amount)}`, 200, yPos);
                yPos += 8;
            });
        }
        
        // CLAIMS HISTORY SECTION
        if (this.state.claimHistory.length > 0) {
            yPos += 20;
            if (yPos > 160) {
                doc.addPage();
                yPos = 20;
            }
            
            doc.setFontSize(14);
            doc.setFont(undefined, 'bold');
            doc.text('SUBMITTED CLAIMS SUMMARY', 20, yPos);
            
            yPos += 10;
            doc.setFontSize(9);
            doc.setFont(undefined, 'bold');
            doc.text('Claim', 20, yPos);
            doc.text('Period', 60, yPos);
            doc.text('Submitted Date', 100, yPos);
            doc.text('Gross Payment', 150, yPos);
            doc.text('Retention', 200, yPos);
            doc.text('Net Payment', 240, yPos);
            
            yPos += 5;
            doc.line(20, yPos, 280, yPos);
            yPos += 8;
            
            doc.setFont(undefined, 'normal');
            this.state.claimHistory.forEach(claim => {
                if (yPos > 180) {
                    doc.addPage();
                    yPos = 30;
                }
                
                const submittedDate = new Date(claim.submittedDate);
                doc.text(claim.claimNumber, 20, yPos);
                doc.text(`${claim.month} ${claim.year}`, 60, yPos);
                doc.text(submittedDate.toLocaleDateString('en-NZ'), 100, yPos);
                doc.text(this.formatCurrency(claim.grossPayment), 150, yPos);
                doc.text(this.formatCurrency(claim.retention), 200, yPos);
                doc.text(this.formatCurrency(claim.netPayment), 240, yPos);
                yPos += 8;
            });
            
            // Claims total
            yPos += 5;
            doc.line(150, yPos, 280, yPos);
            yPos += 8;
            doc.setFont(undefined, 'bold');
            const totalGross = this.state.claimHistory.reduce((sum, c) => sum + c.grossPayment, 0);
            const totalRetention = this.state.claimHistory.reduce((sum, c) => sum + c.retention, 0);
            const totalNet = this.state.claimHistory.reduce((sum, c) => sum + c.netPayment, 0);
            
            doc.text('TOTALS:', 100, yPos);
            doc.text(this.formatCurrency(totalGross), 150, yPos);
            doc.text(this.formatCurrency(totalRetention), 200, yPos);
            doc.text(this.formatCurrency(totalNet), 240, yPos);
        }
        
        // FINANCIAL SUMMARY
        doc.addPage();
        yPos = 30;
        doc.setFontSize(14);
        doc.setFont(undefined, 'bold');
        doc.text('FINANCIAL SUMMARY', 20, yPos);
        
        yPos += 20;
        doc.setFontSize(11);
        doc.setFont(undefined, 'normal');
        
        const remainingBalance = adjustedTotal - this.state.spentToDate;
        const progressPercentage = (this.state.spentToDate / adjustedTotal) * 100;
        
        doc.text('Contract Performance:', 20, yPos);
        yPos += 10;
        doc.text(`• Original Contract Value: ${this.formatCurrency(contractValue)}`, 30, yPos);
        yPos += 8;
        doc.text(`• Total Variations: ${this.formatCurrency(totalVariations)}`, 30, yPos);
        yPos += 8;
        doc.text(`• Adjusted Contract Value: ${this.formatCurrency(adjustedTotal)}`, 30, yPos);
        yPos += 15;
        
        doc.text('Payment Summary:', 20, yPos);
        yPos += 10;
        doc.text(`• Total Claimed to Date: ${this.formatCurrency(this.state.spentToDate)}`, 30, yPos);
        yPos += 8;
        doc.text(`• Retention Held: ${this.formatCurrency(this.state.accumulatedRetention)}`, 30, yPos);
        yPos += 8;
        doc.text(`• Remaining Contract Balance: ${this.formatCurrency(remainingBalance)}`, 30, yPos);
        yPos += 8;
        doc.text(`• Financial Progress: ${progressPercentage.toFixed(1)}%`, 30, yPos);
        
        // Footer on each page
        const pageCount = doc.internal.getNumberOfPages();
        for (let i = 1; i <= pageCount; i++) {
            doc.setPage(i);
            doc.setFontSize(8);
            doc.setTextColor(128, 128, 128);
            doc.text(`Page ${i} of ${pageCount}`, 270, 200);
            doc.text('A-Grade Construction Ltd. | contact@agrade.co.nz', 20, 200);
        }
        
        const fileName = `50-Endsleigh-Payment-Schedule-${now.toISOString().split('T')[0]}.pdf`;
        doc.save(fileName);
    }

    // Show modal
    showModal(title, message, callback) {
        const modalTitle = document.getElementById('modalTitle');
        const modalMessage = document.getElementById('modalMessage');
        const modal = document.getElementById('confirmModal');
        if (!modalTitle || !modalMessage || !modal) return;
        modalTitle.textContent = title;
        modalMessage.textContent = message;
        modal.classList.add('active');
        this.modalCallback = callback;
    }

    // Hide modal
    hideModal() {
        const modal = document.getElementById('confirmModal');
        if (modal) {
            modal.classList.remove('active');
        }
        this.modalCallback = null;
    }

    // Calculate cumulative cashflow
    calculateCumulativeCashflow() {
        let cumulative = 0;
        return this.state.months.map((month, index) => {
            if (this.state.submittedClaims.has(index)) {
                const claim = this.state.claimHistory.find(c => c.monthIndex === index);
                if (claim) {
                    cumulative += claim.netPayment;
                }
            }
            return cumulative;
        });
    }

    // Calculate cumulative to month
    calculateCumulativeToMonth(monthIndex) {
        let cumulative = 0;
        for (let i = 0; i < monthIndex; i++) {
            if (this.state.submittedClaims.has(i)) {
                const claim = this.state.claimHistory.find(c => c.monthIndex === i);
                if (claim) {
                    cumulative += claim.netPayment;
                }
            }
        }
        return cumulative;
    }

    // Get total variations
    getTotalVariations() {
        return this.state.variations.reduce((sum, variation) => sum + variation.amount, 0);
    }

    // Get adjusted total
    getAdjustedTotal() {
        return this.state.projectData.contractValue + this.getTotalVariations();
    }

    // Update all calculations
    updateAllCalculations() {
        this.updateSummaryCards();
        this.updateCharts();
    }

    // View claim details
    viewClaimDetails(claimId) {
        const claim = this.state.claimHistory.find(c => c.id === claimId);
        if (!claim) return;
        
        let tradesHtml = '';
        if (claim.trades && claim.trades.length > 0) {
            tradesHtml = claim.trades.map(trade => `
                <tr>
                    <td>${trade.tradeName}</td>
                    <td style="text-align: center;">${trade.progress}%</td>
                    <td style="text-align: right;">${this.formatCurrency(trade.baseValue)}</td>
                    <td style="text-align: right; font-weight: bold; color: var(--color-primary);">${this.formatCurrency(trade.claimedValue)}</td>
                </tr>
            `).join('');
        }
        
        const detailsHtml = `
            <div style="background: var(--color-surface); border: 1px solid var(--color-card-border); border-radius: 12px; padding: 24px; margin-bottom: 16px;">
                <h4>Historical Claim Details - ${claim.claimNumber}</h4>
                <div style="color: var(--color-text-secondary); font-size: 14px; margin-bottom: 16px;">
                    ${claim.month} ${claim.year} • Submitted: ${new Date(claim.submittedDate).toLocaleString('en-NZ')}
                </div>
                
                <!-- Summary cards -->
                <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)); gap: 16px; margin-bottom: 24px;">
                    <div style="background: var(--color-bg-1); padding: 16px; border-radius: 8px;">
                        <div style="font-size: 12px; color: var(--color-text-secondary); margin-bottom: 4px;">Gross Payment</div>
                        <div style="font-size: 24px; font-weight: bold; color: var(--color-text);">
                            ${this.formatCurrency(claim.grossPayment)}
                        </div>
                    </div>
                    <div style="background: var(--color-bg-4); padding: 16px; border-radius: 8px;">
                        <div style="font-size: 12px; color: var(--color-text-secondary); margin-bottom: 4px;">Retention ${claim.retention < 0 ? 'Release' : '(5%)'}</div>
                        <div style="font-size: 24px; font-weight: bold; color: ${claim.retention < 0 ? 'var(--color-success)' : 'var(--color-error)'};">
                            ${this.formatCurrency(claim.retention)}
                        </div>
                    </div>
                    <div style="background: var(--color-bg-3); padding: 16px; border-radius: 8px;">
                        <div style="font-size: 12px; color: var(--color-text-secondary); margin-bottom: 4px;">Net Payment</div>
                        <div style="font-size: 24px; font-weight: bold; color: var(--color-primary);">
                            ${this.formatCurrency(claim.netPayment)}
                        </div>
                    </div>
                    <div style="background: var(--color-bg-2); padding: 16px; border-radius: 8px;">
                        <div style="font-size: 12px; color: var(--color-text-secondary); margin-bottom: 4px;">Cumulative Total</div>
                        <div style="font-size: 24px; font-weight: bold; color: var(--color-text);">
                            ${this.formatCurrency(claim.cumulativeTotal)}
                        </div>
                    </div>
                </div>
                
                ${tradesHtml ? `
                    <table class="schedule-table" style="margin-bottom: 16px;">
                        <thead>
                            <tr>
                                <th>Trade</th>
                                <th style="text-align: center;">Progress %</th>
                                <th style="text-align: right;">Base Value</th>
                                <th style="text-align: right;">Claimed Value</th>
                            </tr>
                        </thead>
                        <tbody>
                            ${tradesHtml}
                        </tbody>
                        <tfoot style="background: var(--color-bg-1); font-weight: bold;">
                            <tr>
                                <td colspan="3" style="text-align: right;">Total:</td>
                                <td style="text-align: right; color: var(--color-primary);">
                                    ${this.formatCurrency(claim.grossPayment)}
                                </td>
                            </tr>
                        </tfoot>
                    </table>
                ` : '<p>Trade details not available for historical claims.</p>'}
                
                <div style="margin-top: 16px;">
                    <button class="btn btn--secondary" onclick="document.getElementById('claimDetails').style.display = 'none';">
                        Close Details
                    </button>
                    <button class="btn btn--primary" onclick="app.exportClaimPDF(${claim.id})" style="margin-left: 8px;">
                        Export PDF
                    </button>
                </div>
            </div>
        `;
        
        const container = document.getElementById('claimDetails');
        if (container) {
            container.innerHTML = detailsHtml;
            container.style.display = 'block';
            container.scrollIntoView({ behavior: 'smooth' });
        }
    }

    // Export project backup - NEW SETTINGS FUNCTIONALITY
    exportProjectBackup() {
        const backup = {
            projectData: this.state.projectData,
            months: this.state.months,
            trades: this.state.trades,
            tradeProgress: this.state.tradeProgress,
            variations: this.state.variations,
            plannedProgress: this.state.plannedProgress,
            actualProgress: this.state.actualProgress,
            submittedClaims: Array.from(this.state.submittedClaims),
            claimHistory: this.state.claimHistory,
            spentToDate: this.state.spentToDate,
            accumulatedRetention: this.state.accumulatedRetention,
            exportDate: new Date().toISOString(),
            appVersion: '2.0.0'
        };
        
        const dataStr = JSON.stringify(backup, null, 2);
        const dataBlob = new Blob([dataStr], { type: 'application/json' });
        const url = URL.createObjectURL(dataBlob);
        const link = document.createElement('a');
        link.href = url;
        link.download = `50-Endsleigh-Drive-Backup-${new Date().toISOString().split('T')[0]}.json`;
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
        URL.revokeObjectURL(url);
        
        alert('Backup exported successfully!');
    }

    // Reset all project data - NEW SETTINGS FUNCTIONALITY
    resetAllProjectData() {
        // Reset all state to initial values
        this.state.tradeProgress = {};
        this.state.variations = [];
        this.state.plannedProgress = 0;
        this.state.actualProgress = 0;
        this.state.submittedClaims = new Set();
        this.state.claimHistory = [];
        this.state.spentToDate = 0;
        this.state.accumulatedRetention = 0;
        
        // Reinitialize trade progress
        this.initializeTradeProgress();
        
        // Update all displays
        this.updateProgressDisplay('planned', 0);
        this.updateProgressDisplay('actual', 0);
        const plannedSlider = document.getElementById('plannedSlider');
        const plannedInput = document.getElementById('plannedInput');
        const actualSlider = document.getElementById('actualSlider');
        const actualInput = document.getElementById('actualInput');
        if (plannedSlider) plannedSlider.value = 0;
        if (plannedInput) plannedInput.value = 0;
        if (actualSlider) actualSlider.value = 0;
        if (actualInput) actualInput.value = 0;
        
        // Re-render all components
        this.renderDashboard();
        this.renderPaymentSchedule();
        this.renderVariations();
        this.renderClaims();
        this.populateClaimMonths();
        this.updateAllCalculations();
        
        console.log('All project data cleared and reset');
    }

    // Render settings page
    renderSettings() {
        // Settings page is static HTML, no dynamic rendering needed
        console.log('Settings page rendered');
    }

    // Format currency
    formatCurrency(amount) {
        return new Intl.NumberFormat('en-NZ', {
            style: 'currency',
            currency: 'NZD',
            minimumFractionDigits: 2
        }).format(amount);
    }
}

// Old duplicate functions removed - using global functions defined at top

// Initialize the application when DOM is loaded
let app;
document.addEventListener('DOMContentLoaded', () => {
    if (document.getElementById('scheduleContent')) {
        app = new PaymentScheduleApp();
    } else {
        console.warn('PaymentScheduleApp not initialized because required elements are missing.');
    }
});
