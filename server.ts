import express from "express";
import { createServer as createViteServer } from "vite";
import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // Mock Data & State
  let alerts = [
    {
      id: "100001",
      type: "BIN Attack",
      severity: "High",
      status: "Pending",
      timestamp: new Date().toISOString(),
      previousAlerts: ["100000-X", "100000-Y"],
      details: {
        bin: "453211",
        merchant: "GlobalShop Inc",
        caid: "CAID-9921",
        geography: "South East Asia",
        issuerName: "Chase Bank",
        acquirerBank: "J.P. Morgan",
        issuerCountry: "USA",
        merchantCountry: "Singapore",
        attackTaxonomy: "High Volume BIN Attack",
      }
    },
    {
      id: "100002",
      type: "ATM Cashout",
      severity: "Medium",
      status: "Pending",
      timestamp: new Date(Date.now() - 1000 * 60 * 15).toISOString(),
      previousAlerts: [],
      details: {
        bin: "512299",
        merchant: "FastPay Services",
        caid: "CAID-4412",
        geography: "Europe",
        issuerName: "Barclays",
        acquirerBank: "HSBC",
        issuerCountry: "UK",
        merchantCountry: "Germany",
        attackTaxonomy: "Cross-Border Velocity Surge",
      }
    },
    {
      id: "100003",
      type: "CNP Alert",
      severity: "High",
      status: "Pending",
      timestamp: new Date(Date.now() - 1000 * 60 * 45).toISOString(),
      previousAlerts: ["100000-Z"],
      details: {
        bin: "411111",
        merchant: "DigitalStream Sub",
        caid: "CAID-1022",
        geography: "North America",
        issuerName: "Wells Fargo",
        acquirerBank: "Stripe",
        issuerCountry: "USA",
        merchantCountry: "USA",
        attackTaxonomy: "Small Amount Card Testing",
      }
    },
    {
      id: "100004",
      type: "POS Alert",
      severity: "High",
      status: "Pending",
      timestamp: new Date(Date.now() - 1000 * 60 * 120).toISOString(),
      previousAlerts: [],
      details: {
        bin: "400022",
        merchant: "LuxuryRetail",
        caid: "CAID-5567",
        geography: "Middle East",
        issuerName: "Emirates NBD",
        acquirerBank: "Network Intl",
        issuerCountry: "UAE",
        merchantCountry: "UAE",
        attackTaxonomy: "High Value ATO Pattern",
      }
    },
    {
      id: "100005",
      type: "PRA Alert",
      severity: "Low",
      status: "Pending",
      timestamp: new Date(Date.now() - 1000 * 60 * 180).toISOString(),
      previousAlerts: ["100000-W"],
      details: {
        bin: "491288",
        merchant: "HolidayTravels",
        caid: "CAID-8821",
        geography: "Global",
        issuerName: "CitiBank",
        acquirerBank: "WorldPay",
        issuerCountry: "Global",
        merchantCountry: "Global",
        attackTaxonomy: "Organic Seasonal Growth",
      }
    }
  ];

  let tickets = [];

  // API Routes
  app.get("/api/alerts", (req, res) => {
    res.json(alerts);
  });

  app.post("/api/alerts/:id/pick", (req, res) => {
    const { id } = req.params;
    alerts = alerts.map(a => a.id === id ? { ...a, status: "Investigating" } : a);
    res.json({ success: true });
  });

  app.get("/api/diagnosis/:id", (req, res) => {
    const { id } = req.params;
    const alert = alerts.find(a => a.id === id);
    if (!alert) return res.status(404).json({ error: "Alert not found" });

    const isFalsePositive = id === "100005";

    const fvrData = Array.from({ length: 24 }, (_, i) => ({
      time: `${i}:00`,
      txns: isFalsePositive ? Math.floor(Math.random() * 50) + 100 : Math.floor(Math.random() * 100) + (i > 18 ? 500 : 20),
      fraud: isFalsePositive ? Math.floor(Math.random() * 2) : Math.floor(Math.random() * 10) + (i > 18 ? 450 : 2),
    }));

    const sixMonthTrend = [
      { month: 'Oct', txns: 1200, fraud: 12 },
      { month: 'Nov', txns: 4500, fraud: 45 },
      { month: 'Dec', txns: 8900, fraud: 120 },
      { month: 'Jan', txns: 2100, fraud: 15 },
      { month: 'Feb', txns: 2300, fraud: 18 },
      { month: 'Mar', txns: isFalsePositive ? 18000 : 15600, fraud: isFalsePositive ? 10 : 4200 },
    ];

    const historicalPerformance = Array.from({ length: 30 }, (_, i) => ({
      date: `2026-02-${String(i + 1).padStart(2, '0')}`,
      approvals: Math.floor(Math.random() * 1000) + 500,
      declines: Math.floor(Math.random() * 200) + (isFalsePositive ? 10 : 300),
    }));

    const responseCodeBreakdown = [
      { code: '00', count: 4500, description: 'Approved' },
      { code: '05', count: isFalsePositive ? 50 : 1200, description: 'Do Not Honor' },
      { code: '51', count: isFalsePositive ? 30 : 800, description: 'Insufficient Funds' },
      { code: '62', count: isFalsePositive ? 10 : 450, description: 'Restricted Card' },
      { code: 'N7', count: isFalsePositive ? 5 : 300, description: 'CVV2 Failure' },
    ];

    const panHistoryList = Array.from({ length: 100 }, (_, i) => ({
      pan: `**** **** **** ${Math.floor(Math.random() * 9000) + 1000}`,
      hasHistory: isFalsePositive ? Math.random() > 0.1 : Math.random() > 0.7,
      lastTxnDate: '2026-03-01',
      totalSpend: Math.floor(Math.random() * 5000),
    }));

    const attackTaxonomyDetails = {
      posEntryModeShift: isFalsePositive ? "No significant shift" : "Shift from EMV (05) to Keyed (01) observed in 70% of traffic",
      concentrationAmount: isFalsePositive ? "Normal distribution" : "High concentration at $49.99 and $99.99 (90% of txns)",
      historicalActivity: isFalsePositive ? "Consistent with seasonal trends" : "New merchant/CAID combination with no prior history",
    };

    if (isFalsePositive) {
      return res.json({
        fvrData,
        sixMonthTrend,
        historicalPerformance,
        responseCodeBreakdown,
        panHistoryList,
        attackTaxonomyDetails,
        sixMonthSummary: {
          panHistory: "92% of impacted PANs are long-term customers with established travel profiles.",
          similarTxns: "Identical volume spikes observed during Spring Break 2024 and 2025.",
          mfaStatus: "99.8% of transactions passed 3DS 2.0 with biometric authentication.",
          patterns: [
            "Spike correlates with 'Early Bird' summer booking campaign.",
            "Transactions originate from verified customer devices.",
            "Merchant is a Tier-1 trusted travel partner."
          ],
          declineAnalysis: "Decline rate is < 1%, primarily due to standard credit limit issues, not fraud indicators.",
          velocityRetries: "Zero suspicious retry patterns identified."
        },
        recommendation: "False Positive",
        summary: "The surge is organic growth driven by a seasonal marketing campaign. High MFA success rates and historical consistency confirm this is genuine consumer behavior."
      });
    }

    res.json({
      fvrData,
      sixMonthTrend,
      historicalPerformance,
      responseCodeBreakdown,
      panHistoryList,
      attackTaxonomyDetails,
      sixMonthSummary: {
        panHistory: "35% of impacted PANs have 3+ transactions with this merchant in the last 6 months.",
        similarTxns: "Similar high-velocity patterns observed during Black Friday 2025.",
        mfaStatus: "85% of suspicious transactions bypassed MFA (3DS 1.0 or No 3DS).",
        patterns: [
          "Transactions occurring every 15th of the month.",
          "Surge aligns with Lunar New Year festival in Singapore.",
          "Merchant currently running 'Flash Sale' event."
        ],
        declineAnalysis: "High volume of response code 05 (Do Not Honor) and 51 (Insufficient Funds) followed by immediate retries with different amounts.",
        velocityRetries: "Average of 4 retries per PAN within 60 seconds."
      },
      recommendation: "True Positive",
      recommendedBlockRule: {
        rule: "IF (BIN = 453211 AND Merchant = 'GlobalShop Inc' AND Amount < 100 AND MFA_Status = 'None') THEN BLOCK",
        variables: ["Issuer_BIN", "Merchant_ID", "Transaction_Amount", "MFA_Indicator"],
        impact: "Estimated to stop 94% of current attack with < 0.1% impact on genuine traffic."
      },
      summary: "The surge aligns with a known BIN attack pattern. High MFA bypass rate and rapid retry velocity confirm malicious intent despite the concurrent merchant sale event."
    });
  });

  app.get("/api/sop/:id", (req, res) => {
    res.json({
      analysis: [
        { step: "Validate Transaction Activity", guidance: "Verify FVR surge start time and peak volume against merchant baseline." },
        { step: "Attack Taxonomy Review", guidance: "Check for shifts in POS Entry Mode (EMV vs Keyed) and amount concentration." }
      ],
      containment: [
        { step: "Block Parameter Identification", guidance: "Identify CAID, Merchant, BIN, and Amount thresholds for the block." },
        { step: "Rule Simulation", guidance: "Run impact simulation to ensure < 0.1% genuine traffic impact." }
      ],
      communication: [
        { step: "Issuer Notification", guidance: "Send standardized email notification to the impacted issuer fraud team." },
        { step: "Acquirer Briefing", guidance: "Notify the acquirer if the merchant appears compromised." }
      ],
      verification: [
        { step: "Rule Performance Monitoring", guidance: "Monitor block logs for the next 4 hours to verify fraud capture." },
        { step: "False Positive Audit", guidance: "Review any genuine customer complaints related to the new block." }
      ],
      postIncident: [
        { step: "Documentation Sync", guidance: "Ensure all FVR reports and MFA logs are attached to the ticket." },
        { step: "Ticket Closure", guidance: "Close ticket after 3 days of zero recurring activity." }
      ]
    });
  });

  app.get("/api/email-template/:issuer", (req, res) => {
    const { issuer } = req.params;
    const now = new Date();
    const expiry = new Date(now.getTime() + 72 * 60 * 60 * 1000);
    
    const formattedNow = now.toLocaleString();
    const formattedExpiry = expiry.toLocaleString();

    res.json({
      issuer,
      subject: `URGENT: Fraud Alert - Potential BIN Attack Notification [${issuer}]`,
      body: `Dear ${issuer} Fraud Team,\n\nOur monitoring systems have identified a high-risk BIN attack targeting your cards at GlobalShop Inc. \n\nBlock Parameters:\n- BIN: 453211\n- Merchant: GlobalShop Inc\n- Threshold: > $50\n\nBlock Details:\n- Effective Date/Time: ${formattedNow}\n- Validity: 72 hours (Expires: ${formattedExpiry})\n\nPlease review and confirm if you require additional blocks.\n\nRegards,\nFraud Monitoring Team`
    });
  });

  app.get("/api/artifacts/:id", (req, res) => {
    const { id } = req.params;
    res.json([
      { name: `FVR_Report_${id}.xlsx`, type: "Excel", size: "1.2 MB" },
      { name: "Historical_Analysis_6M.xlsx", type: "Excel", size: "4.5 MB" },
      { name: "MFA_Audit_Log.csv", type: "CSV", size: "850 KB" }
    ]);
  });

  // Vite middleware for development
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    app.use(express.static(path.join(__dirname, "dist")));
    app.get("*", (req, res) => {
      res.sendFile(path.join(__dirname, "dist", "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
