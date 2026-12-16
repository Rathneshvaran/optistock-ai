import React, { useEffect, useMemo, useState } from "react";
import { createRoot } from "react-dom/client";
import {
  Activity, AlertTriangle, ArrowDownRight, ArrowUpRight, BarChart3, Boxes,
  Check, ChevronDown, CircleHelp, CloudUpload, Command, Download, FileText,
  Gauge, Layers3, Menu, Package, RefreshCw, Search, Settings2, ShieldCheck,
  Sparkles, Truck, Workflow, X, Zap
} from "lucide-react";
import {
  Area, AreaChart, Bar, BarChart, CartesianGrid, Cell, ComposedChart,
  Line, Pie, PieChart, ResponsiveContainer, Tooltip, XAxis, YAxis
} from "recharts";
import "./styles.css";

const NAV = [
  { id: "overview", label: "Overview", icon: Gauge },
  { id: "demand", label: "Demand intelligence", icon: BarChart3 },
  { id: "inventory", label: "Inventory health", icon: Boxes },
  { id: "process", label: "Process mining", icon: Workflow }
];

const demoDemand = {
  status: "success",
  data: {
    products_analyzed: 3,
    forecasts: [
      { product_id: "SKU001", total_forecasted_demand: 440.85, daily_forecasts: [
        { forecast_date: "2026-06-30", predicted_demand: 46.22, model_mae: 6.02 },
        { forecast_date: "2026-07-01", predicted_demand: 62.04, model_mae: 6.02 },
        { forecast_date: "2026-07-02", predicted_demand: 61.65, model_mae: 6.02 },
        { forecast_date: "2026-07-03", predicted_demand: 62.05, model_mae: 6.02 },
        { forecast_date: "2026-07-04", predicted_demand: 71.69, model_mae: 6.02 },
        { forecast_date: "2026-07-05", predicted_demand: 72.94, model_mae: 6.02 },
        { forecast_date: "2026-07-06", predicted_demand: 64.26, model_mae: 6.02 }
      ]},
      { product_id: "SKU002", total_forecasted_demand: 297.43, daily_forecasts: [
        { forecast_date: "2026-06-30", predicted_demand: 33.26, model_mae: 5.55 },
        { forecast_date: "2026-07-01", predicted_demand: 41.67, model_mae: 5.55 },
        { forecast_date: "2026-07-02", predicted_demand: 41.77, model_mae: 5.55 },
        { forecast_date: "2026-07-03", predicted_demand: 42.18, model_mae: 5.55 },
        { forecast_date: "2026-07-04", predicted_demand: 46.21, model_mae: 5.55 },
        { forecast_date: "2026-07-05", predicted_demand: 45.56, model_mae: 5.55 },
        { forecast_date: "2026-07-06", predicted_demand: 46.70, model_mae: 5.55 }
      ]},
      { product_id: "SKU003", total_forecasted_demand: 626.32, daily_forecasts: [
        { forecast_date: "2026-06-30", predicted_demand: 78.36, model_mae: 6.48 },
        { forecast_date: "2026-07-01", predicted_demand: 83.51, model_mae: 6.48 },
        { forecast_date: "2026-07-02", predicted_demand: 86.73, model_mae: 6.48 },
        { forecast_date: "2026-07-03", predicted_demand: 89.45, model_mae: 6.48 },
        { forecast_date: "2026-07-04", predicted_demand: 101.02, model_mae: 6.48 },
        { forecast_date: "2026-07-05", predicted_demand: 100.68, model_mae: 6.48 },
        { forecast_date: "2026-07-06", predicted_demand: 86.57, model_mae: 6.48 }
      ]}
    ]
  }
};
const demoInventory = {
  status: "success",
  data: {
    products_analyzed: 3,
    stockout_risks: [
      { product_id: "SKU001", current_stock: 250, forecasted_demand: 440.85, stockout_risk_percentage: 43.29, risk_level: "MEDIUM" },
      { product_id: "SKU002", current_stock: 100, forecasted_demand: 297.43, stockout_risk_percentage: 66.38, risk_level: "HIGH" },
      { product_id: "SKU003", current_stock: 600, forecasted_demand: 626.32, stockout_risk_percentage: 4.2, risk_level: "MEDIUM" }
    ],
    reorder_parameters: [
      { product_id: "SKU001", average_daily_demand: 60.77, daily_demand_std: 13.21, lead_time_days: 7, safety_stock: 58, reorder_point: 483 },
      { product_id: "SKU002", average_daily_demand: 43.91, daily_demand_std: 11.32, lead_time_days: 7, safety_stock: 49, reorder_point: 357 },
      { product_id: "SKU003", average_daily_demand: 87.91, daily_demand_std: 19.37, lead_time_days: 7, safety_stock: 85, reorder_point: 700 }
    ],
    optimization: [
      { product_id: "SKU001", current_stock: 250, reorder_point: 483, target_stock: 1334, recommended_order_quantity: 1084, action: "REORDER NOW" },
      { product_id: "SKU002", current_stock: 100, reorder_point: 357, target_stock: 972, recommended_order_quantity: 872, action: "REORDER NOW" },
      { product_id: "SKU003", current_stock: 600, reorder_point: 700, target_stock: 1931, recommended_order_quantity: 1331, action: "REORDER NOW" }
    ]
  }
};
const demoProcess = {
  total_cases: 2, total_events: 12,
  workflow: [
    { from: "Order Created", to: "Stock Check", frequency: 2 },
    { from: "Stock Check", to: "Purchase Requested", frequency: 2 },
    { from: "Purchase Requested", to: "Manager Approval", frequency: 2 },
    { from: "Manager Approval", to: "Supplier Order Sent", frequency: 2 },
    { from: "Supplier Order Sent", to: "Goods Received", frequency: 2 }
  ],
  bottlenecks: [
    { activity: "Supplier Order Sent", average_delay_hours: 48, severity: "HIGH", affected_cases: ["PO1001", "PO1002"], priority_score: 96, priority: "CRITICAL" },
    { activity: "Manager Approval", average_delay_hours: 24.5, severity: "HIGH", affected_cases: ["PO1001"], priority_score: 24.5, priority: "HIGH" }
  ],
  recommendations: [
    { activity: "Supplier Order Sent", suggestion: "Automate supplier order processing." },
    { activity: "Manager Approval", suggestion: "Introduce automatic approval escalation." }
  ],
  deviations: [],
  department_performance: [
    { department: "Procurement", average_delay_hours: 25.25, total_activities: 4 },
    { department: "Management", average_delay_hours: 24.5, total_activities: 2 },
    { department: "Inventory", average_delay_hours: 0.71, total_activities: 2 },
    { department: "Sales", average_delay_hours: 0.29, total_activities: 2 }
  ]
};


const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || "";

async function getJson(url) {
  const response = await fetch(`${API_BASE_URL}${url}`);
  if (!response.ok) throw new Error(`${response.status} ${response.statusText}`);
  return response.json();
}


function unwrap(payload) { return payload?.data ?? payload; }
function currency(n) { return new Intl.NumberFormat("en-IN", { maximumFractionDigits: 0 }).format(Number(n || 0)); }

function orderWorkflowTransitions(edges = []) {
  const transitions = Array.isArray(edges) ? edges : [];
  if (transitions.length < 2) return transitions;

  const incoming = new Set(transitions.map(edge => edge.to));
  const starts = [...new Set(transitions.map(edge => edge.from))]
    .filter(activity => !incoming.has(activity));

  const rank = new Map();
  const queue = starts.map(activity => ({ activity, depth: 0 }));
  starts.forEach(activity => rank.set(activity, 0));

  while (queue.length) {
    const current = queue.shift();
    const nextEdges = transitions
      .filter(edge => edge.from === current.activity)
      .sort((a, b) => Number(b.frequency || 0) - Number(a.frequency || 0));

    for (const edge of nextEdges) {
      if (!rank.has(edge.to)) {
        rank.set(edge.to, current.depth + 1);
        queue.push({ activity: edge.to, depth: current.depth + 1 });
      }
    }
  }

  return [...transitions].sort((a, b) => {
    const fromDifference = (rank.get(a.from) ?? Number.MAX_SAFE_INTEGER)
      - (rank.get(b.from) ?? Number.MAX_SAFE_INTEGER);
    if (fromDifference !== 0) return fromDifference;

    const toDifference = (rank.get(a.to) ?? Number.MAX_SAFE_INTEGER)
      - (rank.get(b.to) ?? Number.MAX_SAFE_INTEGER);
    if (toDifference !== 0) return toDifference;

    return Number(b.frequency || 0) - Number(a.frequency || 0);
  });
}

function shortDate(s) {
  if (!s) return "";
  const d = new Date(s);
  return Number.isNaN(d.getTime()) ? s : d.toLocaleDateString("en-IN", { day: "numeric", month: "short" });
}

function App() {
  const [page, setPage] = useState("overview");
  const [mobileNav, setMobileNav] = useState(false);
  const [demand, setDemand] = useState(null);
  const [inventory, setInventory] = useState(null);
  const [process, setProcess] = useState(null);
  const [health, setHealth] = useState(null);
  const [loading, setLoading] = useState(false);
  const [apiError, setApiError] = useState("");
  const [lastUpdated, setLastUpdated] = useState(null);
  const [processFile, setProcessFile] = useState(null);
  const [processLoading, setProcessLoading] = useState(false);
  const [processMessage, setProcessMessage] = useState("");

  async function refreshAll() {
    setLoading(true);
    setApiError("");
    const results = await Promise.allSettled([
      getJson("/api/v1/demand/forecast"),
      getJson("/api/v1/inventory/analyze"),
      getJson("/health")
    ]);
    if (results[0].status === "fulfilled") setDemand(unwrap(results[0].value));
    else { setDemand(demoDemand.data); setApiError("Demand API unavailable — showing illustrative sample data."); }
    if (results[1].status === "fulfilled") setInventory(unwrap(results[1].value));
    else { setInventory(demoInventory.data); setApiError("One or more APIs unavailable — sample data is shown where needed."); }
    if (results[2].status === "fulfilled") setHealth(results[2].value);
    else setHealth(null);
    setLastUpdated(new Date());
    setLoading(false);
  }

  useEffect(() => { refreshAll(); }, []);

  const d = demand || demoDemand.data;
  const inv = inventory || demoInventory.data;
  const p = process || demoProcess;
  const forecastProducts = d?.forecasts || [];
  const riskRows = inv?.stockout_risks || [];
  const reorderRows = inv?.reorder_parameters || [];
  const optimizeRows = inv?.optimization || [];
  const forecastChart = useMemo(() => {
    const dates = forecastProducts[0]?.daily_forecasts || [];
    return dates.map((item, index) => {
      const point = { date: shortDate(item.forecast_date) };
      forecastProducts.forEach(product => {
        point[product.product_id] = product.daily_forecasts?.[index]?.predicted_demand ?? 0;
      });
      return point;
    });
  }, [demand]);
  const totalForecast = forecastProducts.reduce((sum, item) => sum + Number(item.total_forecasted_demand || 0), 0);
  const highRisk = riskRows.filter(x => String(x.risk_level).toUpperCase() === "HIGH" || String(x.risk_level).toUpperCase() === "CRITICAL").length;
  const totalOrders = optimizeRows.reduce((sum, x) => sum + Number(x.recommended_order_quantity || 0), 0);
  const bottlenecks = p?.bottlenecks || [];
  const dept = p?.department_performance || [];
  const workflow = p?.workflow || [];

  function exportOperationsReport() {
    const rows = [
      ["OptiStock AI Operations Report", ""],
      ["Generated at", new Date().toLocaleString()],
      ["", ""],
      ["DEMAND FORECAST", ""],
      ["Product", "7-day predicted demand"],
      ...(d?.forecasts || []).map(x => [x.product_id, Number(x.total_forecasted_demand || 0).toFixed(2)]),
      ["", ""],
      ["INVENTORY RISK", ""],
      ["Product", "Current stock", "Forecast demand", "Stockout risk %", "Risk level"],
      ...(inv?.stockout_risks || []).map(x => [x.product_id, x.current_stock, x.forecasted_demand, x.stockout_risk_percentage, x.risk_level]),
      ["", ""],
      ["REPLENISHMENT", ""],
      ["Product", "Reorder point", "Recommended order quantity", "Action"],
      ...(inv?.optimization || []).map(x => [x.product_id, x.reorder_point, x.recommended_order_quantity, x.action]),
      ["", ""],
      ["PROCESS BOTTLENECKS", ""],
      ["Activity", "Average delay hours", "Severity", "Priority"],
      ...(p?.bottlenecks || []).map(x => [x.activity, x.average_delay_hours, x.severity, x.priority || ""]),
      ["", ""],
      ["RECOMMENDATIONS", ""],
      ["Activity", "Suggested improvement"],
      ...(p?.recommendations || []).map(x => [x.activity, x.suggestion])
    ];
    const csv = rows.map(row => row.map(value => `"${String(value ?? "").replaceAll('"', '""')}"`).join(",")).join("\r\n");
    const blob = new Blob(["\uFEFF" + csv], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `optistock-operations-report-${new Date().toISOString().slice(0,10)}.csv`;
    document.body.appendChild(link);
    link.click();
    link.remove();
    URL.revokeObjectURL(url);
  }

  async function runProcessAnalysis() {
    if (!processFile) { setProcessMessage("Choose a workflow CSV file first."); return; }
    setProcessLoading(true); setProcessMessage("");
    try {
      const form = new FormData();
      form.append("file", processFile);
      const response = await fetch("/api/v1/process/analyze", { method: "POST", body: form });
      if (!response.ok) throw new Error(`${response.status} ${response.statusText}`);
      const result = await response.json();
      setProcess(unwrap(result));
      setProcessMessage("Workflow analysis completed successfully.");
    } catch (error) {
      setProcessMessage(`Could not analyse the file: ${error.message}. Check that the backend is running.`);
    } finally { setProcessLoading(false); }
  }

  const nav = (id) => { setPage(id); setMobileNav(false); };
  const activeTitle = NAV.find(x => x.id === page)?.label || "Overview";

  return (
    <div className="app-shell">
      <aside className={`sidebar ${mobileNav ? "sidebar-open" : ""}`}>
        <div className="brand">
          <div className="brand-mark"><Command size={20}/></div>
          <div><div className="brand-name">opti<span>stock</span></div><div className="brand-sub">OPERATIONS STUDIO</div></div>
          <button className="mobile-close icon-button" onClick={() => setMobileNav(false)}><X size={18}/></button>
        </div>
        <div className="workspace-label">WORKSPACE</div>
        <div className="nav-list">
          {NAV.map(item => {
            const Icon = item.icon;
            return <button key={item.id} className={`nav-item ${page === item.id ? "active" : ""}`} onClick={() => nav(item.id)}>
              <Icon size={18}/><span>{item.label}</span>{item.id === "inventory" && highRisk > 0 && <i className="nav-dot"/>}
            </button>;
          })}
        </div>
        <div className="sidebar-spacer"/>
        <div className="sidebar-card">
          <div className="sparkle-icon"><Sparkles size={17}/></div>
          <strong>Small signals.<br/>Smarter decisions.</strong>
          <p>One connected view of demand, stock and operations.</p>
        </div>
        <div className="sidebar-foot"><span className="status-pulse"/><span>OPTISTOCK AI</span><span className="version">v1.0</span></div>
      </aside>

      {mobileNav && <button className="mobile-scrim" onClick={() => setMobileNav(false)} aria-label="Close menu"/>}

      <main className="main-area">
        <header className="topbar">
          <div className="top-left">
            <button className="mobile-menu icon-button" onClick={() => setMobileNav(true)}><Menu size={20}/></button>
            <div className="breadcrumb">Workspace <span>/</span> <b>{activeTitle}</b></div>
          </div>
          <div className="top-actions">
            <div className={`connection ${health ? "connected" : "checking"}`}><span className="status-pulse"/>{health ? "Backend connected" : "Checking backend"}</div>
            <button className="refresh-button" onClick={refreshAll} disabled={loading}><RefreshCw size={15} className={loading ? "spin" : ""}/><span>{loading ? "Refreshing" : "Refresh data"}</span></button>
            <div className="avatar">OS</div>
          </div>
        </header>

        <div className="page-wrap">
          <div className="page-heading">
            <div><div className="eyebrow">YOUR OPERATIONS, IN BETTER FOCUS</div><h1>{page === "overview" ? "Good operations start with clarity." : activeTitle}</h1>
              <p>{page === "overview" ? "A bright, connected view of what is moving, what is slowing down, and what needs attention." : page === "demand" ? "See what customers may need next, powered by your XGBoost forecasting engine." : page === "inventory" ? "Keep stock levels in step with demand, lead times and replenishment decisions." : "Discover the real flow of work and spot the stages creating delays."}</p>
            </div>
            <div className="heading-actions"><span className="updated-label">{lastUpdated ? `Updated ${lastUpdated.toLocaleTimeString([], {hour:"2-digit", minute:"2-digit"})}` : "Waiting for data"}</span><button className="soft-button" onClick={refreshAll}><RefreshCw size={15}/> Sync now</button></div>
          </div>

          {apiError && <div className="notice notice-warn"><AlertTriangle size={16}/><span>{apiError} Check that your FastAPI server is running. The displayed fallback values are illustrative.</span></div>}

          {page === "overview" && <Overview demand={d} inventory={inv} process={p} forecastChart={forecastChart} totalForecast={totalForecast} highRisk={highRisk} totalOrders={totalOrders} bottlenecks={bottlenecks} nav={nav} exportOperationsReport={exportOperationsReport} />}
          {page === "demand" && <DemandPage demand={d} forecastChart={forecastChart} totalForecast={totalForecast}/>}
          {page === "inventory" && <InventoryPage inventory={inv} riskRows={riskRows} reorderRows={reorderRows} optimizeRows={optimizeRows}/>}
          {page === "process" && <ProcessPage process={p} bottlenecks={bottlenecks} dept={dept} workflow={workflow} processFile={processFile} setProcessFile={setProcessFile} runProcessAnalysis={runProcessAnalysis} processLoading={processLoading} processMessage={processMessage}/>}
          <footer className="footer"><span>OPTISTOCK AI <b>·</b> OPERATIONS STUDIO</span><span>Demand <i/> Inventory <i/> Process Intelligence</span></footer>
        </div>
      </main>
    </div>
  );
}

function MetricCard({ label, value, note, icon: Icon, tone = "peach", trend }) {
  return <div className={`metric-card tone-${tone}`}><div className="metric-top"><span>{label}</span><div className="metric-icon"><Icon size={18}/></div></div><div className="metric-value">{value}</div><div className="metric-note">{trend && <span className="trend"><ArrowUpRight size={13}/>{trend}</span>}{note}</div></div>;
}
function Panel({ title, subtitle, action, children, className = "" }) {
  return <section className={`panel ${className}`}><div className="panel-head"><div><h3>{title}</h3>{subtitle && <p>{subtitle}</p>}</div>{action}</div>{children}</section>;
}
const PRODUCT_COLORS = ["#e77c61", "#8d86d9", "#5cae9c"];
const tooltipStyle = { border: "1px solid #eee5d9", borderRadius: 12, boxShadow: "0 8px 28px #55412a12", fontSize: 12 };

function Overview({ demand, inventory, process, forecastChart, totalForecast, highRisk, totalOrders, bottlenecks, nav, exportOperationsReport }) {
  const [selectedProduct, setSelectedProduct] = useState("ALL");
  const [dateWindow, setDateWindow] = useState("7");
  const allProducts = demand?.forecasts || [];
  const productRows = selectedProduct === "ALL"
    ? allProducts
    : allProducts.filter(x => x.product_id === selectedProduct);
  const visibleRisks = (inventory?.stockout_risks || []).filter(x =>
    selectedProduct === "ALL" || x.product_id === selectedProduct
  );
  const visibleOrders = (inventory?.optimization || []).filter(x =>
    selectedProduct === "ALL" || x.product_id === selectedProduct
  );
  const visibleChart = dateWindow === "3" ? forecastChart.slice(-3) : forecastChart;
  const visibleTotalForecast = productRows.reduce((sum, item) => {
    const dailyRows = item.daily_forecasts || [];
    const selectedDays = dateWindow === "3" ? dailyRows.slice(-3) : dailyRows;
    return sum + selectedDays.reduce((dailySum, row) => dailySum + Number(row.predicted_demand || 0), 0);
  }, 0);
  const visibleHighRisk = visibleRisks.filter(x => ["HIGH", "CRITICAL"].includes(String(x.risk_level).toUpperCase())).length;
  const visibleOrderUnits = visibleOrders.reduce((sum, item) => sum + Number(item.recommended_order_quantity || 0), 0);
  const productColors = Object.fromEntries(allProducts.map((x, i) => [x.product_id, PRODUCT_COLORS[i % PRODUCT_COLORS.length]]));
  const processDelays = (process?.bottlenecks || []).slice(0, 2);
  const risks = visibleRisks;

  return <>
    <div className="overview-filters">
      <label className="filter-control">
        <span>Date range</span>
        <select value={dateWindow} onChange={e => setDateWindow(e.target.value)}>
          <option value="7">Last 7 days</option>
          <option value="3">Last 3 days</option>
        </select>
      </label>
      <label className="filter-control">
        <span>Product</span>
        <select value={selectedProduct} onChange={e => setSelectedProduct(e.target.value)}>
          <option value="ALL">All products</option>
          {allProducts.map(x => <option key={x.product_id} value={x.product_id}>{x.product_id}</option>)}
        </select>
      </label>
      <div className="filter-context">{selectedProduct === "ALL" ? "Showing the complete product catalogue" : `Focused view · ${selectedProduct}`}</div>
    </div>
    <div className="metric-grid">
      <MetricCard label={`${dateWindow}-day demand outlook`} value={currency(visibleTotalForecast)} note={`Predicted units across ${productRows.length} product${productRows.length === 1 ? "" : "s"}`} icon={BarChart3} tone="peach"/>
      <MetricCard label="Products at high risk" value={visibleHighRisk} note="Need closer stock attention" icon={AlertTriangle} tone="lilac"/>
      <MetricCard label="Suggested replenishment" value={currency(visibleOrderUnits)} note="Units across selected products" icon={Package} tone="mint"/>
      <MetricCard label="Process bottlenecks" value={bottlenecks.length} note="Stages flagged for improvement" icon={Workflow} tone="butter"/>
    </div>
    <div className="content-grid overview-grid">
      <Panel title="Demand, at a glance" subtitle={`${dateWindow}-day predicted sales · ${selectedProduct === "ALL" ? "all products" : selectedProduct}`} action={<button className="text-link" onClick={() => nav("demand")}>Explore forecast <ArrowUpRight size={14}/></button>} className="chart-panel">
        <div className="chart-legend">{productRows.map(x=><span key={x.product_id}><i style={{background:productColors[x.product_id]}}/>{x.product_id}</span>)}</div>
        <div className="chart-area"><ResponsiveContainer width="100%" height="100%"><AreaChart data={visibleChart} margin={{top:12,right:8,left:-20,bottom:0}}><CartesianGrid stroke="#f0ece4" strokeDasharray="3 5" vertical={false}/><XAxis dataKey="date" tickLine={false} axisLine={false} tick={{fill:"#a29b91",fontSize:11}}/><YAxis tickLine={false} axisLine={false} tick={{fill:"#a29b91",fontSize:11}}/><Tooltip contentStyle={tooltipStyle}/>{productRows.map(x=><Area key={x.product_id} type="monotone" dataKey={x.product_id} name={x.product_id} stroke={productColors[x.product_id]} fill={productColors[x.product_id]} fillOpacity={0.09} strokeWidth={2.5}/>)}</AreaChart></ResponsiveContainer></div>
      </Panel>
      <Panel title="Inventory pulse" subtitle="Current stockout exposure" action={<button className="text-link" onClick={() => nav("inventory")}>View inventory <ArrowUpRight size={14}/></button>}>
        <div className="risk-list">{risks.map((r)=><div className="risk-item" key={r.product_id}><div className="risk-top"><strong>{r.product_id}</strong><span className={`risk-pill ${String(r.risk_level).toLowerCase()}`}>{r.risk_level} RISK</span></div><div className="risk-track"><span style={{width:`${Math.max(2,Math.min(100,r.stockout_risk_percentage))}%`,background:r.risk_level==="HIGH"?"#df725f":r.risk_level==="LOW"?"#64ad91":"#dfa45a"}}/></div><div className="risk-meta"><span>{currency(r.current_stock)} units on hand</span><b>{Number(r.stockout_risk_percentage).toFixed(1)}%</b></div></div>)}
          {!risks.length && <div className="empty-state">No inventory data for this product.</div>}
        </div>
      </Panel>
    </div>
    <div className="content-grid lower-grid">
      <Panel title="Needs a closer look" subtitle="Signals surfaced by your intelligence modules">
        <div className="attention-list">
          {risks.filter(x=>["HIGH","CRITICAL"].includes(String(x.risk_level).toUpperCase())).map(x=><div className="attention-row" key={x.product_id}><div className="attention-icon coral"><AlertTriangle size={17}/></div><div><strong>{x.product_id} has elevated stockout exposure</strong><p>{Number(x.stockout_risk_percentage).toFixed(1)}% risk against the current 7-day demand outlook.</p></div><span className="attention-tag">Inventory</span></div>)}
          {processDelays.map(x=><div className="attention-row" key={x.activity}><div className="attention-icon violet"><Workflow size={17}/></div><div><strong>{x.activity} is slowing the workflow</strong><p>Average transition delay: {Number(x.average_delay_hours).toFixed(1)} hours.</p></div><span className="attention-tag">Process</span></div>)}
          {!risks.some(x=>["HIGH","CRITICAL"].includes(String(x.risk_level).toUpperCase())) && !processDelays.length && <div className="empty-state">No high-priority signals in the current data.</div>}
        </div>
      </Panel>
      <Panel title="Quick actions" subtitle="Jump into a focused workspace">
        <div className="quick-actions">
          <button onClick={()=>nav("demand")}><div className="quick-icon peach"><BarChart3 size={18}/></div><span><strong>Review demand</strong><small>Explore the 7-day outlook</small></span><ArrowUpRight size={16}/></button>
          <button onClick={()=>nav("inventory")}><div className="quick-icon mint"><Boxes size={18}/></div><span><strong>Plan replenishment</strong><small>Check reorder suggestions</small></span><ArrowUpRight size={16}/></button>
          <button onClick={()=>nav("process")}><div className="quick-icon lilac"><Workflow size={18}/></div><span><strong>Inspect workflow</strong><small>Find operational delays</small></span><ArrowUpRight size={16}/></button>
          <button onClick={exportOperationsReport}><div className="quick-icon peach"><FileText size={18}/></div><span><strong>Export report</strong><small>Download an operations summary</small></span><Download size={16}/></button>
        </div>
      </Panel>
    </div>
  </>;
}

function DemandPage({ demand, forecastChart, totalForecast }) {
  const products = demand?.forecasts || [];
  const [selected, setSelected] = useState("SKU001");
  const active = products.find(x=>x.product_id===selected) || products[0];
  return <>
    <div className="metric-grid three">
      <MetricCard label="Total forecast demand" value={currency(totalForecast)} note="Across the next 7 days" icon={BarChart3} tone="peach"/>
      <MetricCard label="Products modelled" value={products.length} note="Individual product forecasts" icon={Package} tone="lilac"/>
      <MetricCard label="Forecast horizon" value="7 days" note="Rolling prediction window" icon={Activity} tone="mint"/>
    </div>
    <Panel title="Demand forecast explorer" subtitle="Compare predicted daily units across your product catalogue" className="large-panel">
      <div className="selector-row">{products.map((x,i)=><button key={x.product_id} className={`product-select ${selected===x.product_id?"selected":""}`} onClick={()=>setSelected(x.product_id)}><i style={{background:PRODUCT_COLORS[i]}}/>{x.product_id}<span>{currency(x.total_forecasted_demand)} units</span></button>)}</div>
      <div className="chart-area tall"><ResponsiveContainer width="100%" height="100%"><ComposedChart data={active?.daily_forecasts || []} margin={{top:16,right:12,left:-15,bottom:0}}><CartesianGrid stroke="#f0ece4" strokeDasharray="3 5" vertical={false}/><XAxis dataKey="forecast_date" tickFormatter={shortDate} tickLine={false} axisLine={false} tick={{fill:"#a29b91",fontSize:11}}/><YAxis tickLine={false} axisLine={false} tick={{fill:"#a29b91",fontSize:11}}/><Tooltip labelFormatter={shortDate} contentStyle={tooltipStyle}/><Area type="monotone" dataKey="predicted_demand" fill="#f8d9cb" stroke="#e77c61" strokeWidth={3}/><Line type="monotone" dataKey="predicted_demand" stroke="#df795e" strokeWidth={2} dot={{r:4,fill:"#fff",stroke:"#df795e",strokeWidth:2}}/></ComposedChart></ResponsiveContainer></div>
      <div className="forecast-table-wrap"><table><thead><tr><th>Forecast date</th><th>Predicted demand</th><th>Model MAE</th></tr></thead><tbody>{(active?.daily_forecasts || []).map(row=><tr key={row.forecast_date}><td>{shortDate(row.forecast_date)}</td><td><strong>{Number(row.predicted_demand).toFixed(2)} units</strong></td><td>{Number(row.model_mae).toFixed(2)}</td></tr>)}</tbody></table></div>
    </Panel>
    <div className="notice notice-info"><Sparkles size={17}/><span>Forecasts are generated by your XGBoost model. MAE is the model's average absolute error on its held-out test data; it is not a guarantee of future accuracy.</span></div>
  </>;
}

function InventoryPage({ inventory, riskRows, reorderRows, optimizeRows }) {
  return <>
    <div className="metric-grid three">
      <MetricCard label="Products monitored" value={riskRows.length} note="Current inventory dataset" icon={Boxes} tone="peach"/>
      <MetricCard label="High-risk products" value={riskRows.filter(x=>["HIGH","CRITICAL"].includes(String(x.risk_level).toUpperCase())).length} note="Require replenishment attention" icon={AlertTriangle} tone="lilac"/>
      <MetricCard label="Suggested order units" value={currency(optimizeRows.reduce((s,x)=>s+Number(x.recommended_order_quantity||0),0))} note="Across the current catalogue" icon={Truck} tone="mint"/>
    </div>
    <Panel title="Stockout risk monitor" subtitle="Available inventory compared with forecast demand">
      <div className="inventory-cards">{riskRows.map(x=><div className="inventory-product" key={x.product_id}><div className="product-head"><div className="product-avatar">{x.product_id.slice(-1)}</div><div><strong>{x.product_id}</strong><small>Product inventory</small></div><span className={`risk-pill ${String(x.risk_level).toLowerCase()}`}>{x.risk_level}</span></div><div className="inventory-big">{Number(x.current_stock).toLocaleString()}<small> units in stock</small></div><div className="risk-track thick"><span style={{width:`${Math.max(2,Math.min(100,x.stockout_risk_percentage))}%`,background:x.risk_level==="HIGH"?"#df725f":"#dfa45a"}}/></div><div className="risk-meta"><span>Stockout risk</span><b>{Number(x.stockout_risk_percentage).toFixed(2)}%</b></div><div className="mini-stats"><div><small>7-day demand</small><b>{Number(x.forecasted_demand).toFixed(1)}</b></div><div><small>Reorder point</small><b>{currency(reorderRows.find(r=>r.product_id===x.product_id)?.reorder_point)}</b></div></div></div>)}</div>
    </Panel>
    <div className="content-grid lower-grid">
      <Panel title="Safety stock & reorder points" subtitle="Calculated with a 7-day lead-time assumption">
        <div className="forecast-table-wrap"><table><thead><tr><th>Product</th><th>Safety stock</th><th>Reorder point</th></tr></thead><tbody>{reorderRows.map(x=><tr key={x.product_id}><td><strong>{x.product_id}</strong></td><td>{x.safety_stock} units</td><td>{currency(x.reorder_point)} units</td></tr>)}</tbody></table></div>
      </Panel>
      <Panel title="Replenishment recommendations" subtitle="Suggested quantities from the inventory optimizer">
        <div className="recommend-list">{optimizeRows.map(x=><div className="recommend-row" key={x.product_id}><div><strong>{x.product_id}</strong><small>{x.action}</small></div><div className="recommend-qty">+{currency(x.recommended_order_quantity)}<small>units</small></div></div>)}</div>
      </Panel>
    </div>
    <div className="notice notice-warn"><AlertTriangle size={17}/><span>Reorder quantities use the configured demand coverage and lead-time assumptions. Confirm supplier constraints, storage capacity and purchasing budgets before placing orders.</span></div>
  </>;
}

function ProcessPage({ process, bottlenecks, dept, workflow, processFile, setProcessFile, runProcessAnalysis, processLoading, processMessage }) {
  const [expanded, setExpanded] = useState(false);
  const orderedWorkflow = useMemo(() => orderWorkflowTransitions(workflow), [workflow]);
  return <>
    <div className="metric-grid three">
      <MetricCard label="Cases analysed" value={process?.total_cases ?? "—"} note="Distinct workflow cases" icon={Layers3} tone="peach"/>
      <MetricCard label="Events analysed" value={process?.total_events ?? "—"} note="Recorded process activities" icon={Activity} tone="lilac"/>
      <MetricCard label="Bottlenecks detected" value={bottlenecks.length} note="Stages with significant delays" icon={AlertTriangle} tone="butter"/>
    </div>
    <Panel title="Analyse a workflow event log" subtitle="Upload a CSV with case_id, activity, timestamp, department and resource columns" className="upload-panel">
      <div className="upload-box"><CloudUpload size={28}/><div><strong>{processFile ? processFile.name : "Drop your workflow CSV here"}</strong><p>Or choose a file from your computer</p></div><label className="soft-button file-button">Choose CSV<input type="file" accept=".csv,text/csv" onChange={e=>setProcessFile(e.target.files?.[0] || null)}/></label><button className="primary-button" onClick={runProcessAnalysis} disabled={processLoading || !processFile}>{processLoading ? "Analysing…" : "Run process analysis"}<Zap size={15}/></button></div>
      {processMessage && <div className="inline-message">{processMessage}</div>}
    </Panel>
    <div className="content-grid process-grid">
      <Panel title="Workflow sequence" subtitle="Most frequent transitions discovered in the event log">
        <div className="workflow-list">{orderedWorkflow.map((x,i)=><div className="workflow-step" key={`${x.from}-${x.to}`}><div className="workflow-number">{i+1}</div><div className="workflow-content"><strong>{x.from}</strong><span>{x.to}</span></div><div className="workflow-frequency">{x.frequency}<small>times</small></div></div>)}</div>
      </Panel>
      <Panel title="Bottleneck analysis" subtitle="Activities with the highest average transition delays">
        <div className="bottleneck-list">{bottlenecks.map(x=><div className="bottleneck-row" key={x.activity}><div className="bottleneck-icon"><AlertTriangle size={17}/></div><div className="bottleneck-main"><strong>{x.activity}</strong><small>{x.affected_cases?.length || 0} affected cases</small></div><div className="bottleneck-delay">{Number(x.average_delay_hours).toFixed(1)}<small>hours</small></div><span className={`risk-pill ${String(x.severity).toLowerCase()}`}>{x.severity}</span></div>)}</div>
      </Panel>
    </div>
    <Panel title="Department performance" subtitle="Average delay by department">
      <div className="chart-area medium"><ResponsiveContainer width="100%" height="100%"><BarChart data={dept} layout="vertical" margin={{top:4,right:24,left:12,bottom:4}}><CartesianGrid stroke="#f0ece4" strokeDasharray="3 5" horizontal={false}/><XAxis type="number" tickLine={false} axisLine={false} tick={{fill:"#a29b91",fontSize:11}}/><YAxis type="category" dataKey="department" width={100} tickLine={false} axisLine={false} tick={{fill:"#777168",fontSize:11}}/><Tooltip contentStyle={tooltipStyle}/><Bar dataKey="average_delay_hours" fill="#9a91d8" radius={[0,8,8,0]} barSize={24}/></BarChart></ResponsiveContainer></div>
    </Panel>
    <Panel title="Recommended improvements" subtitle="Actions suggested from detected bottlenecks">
      <div className="recommend-list">{(process?.recommendations || []).map((x,i)=><div className="recommend-row" key={`${x.activity}-${i}`}><div><strong>{x.activity}</strong><small>Process recommendation</small></div><p>{x.suggestion}</p></div>)}</div>
    </Panel>
  </>;
}

createRoot(document.getElementById("root")).render(<App />);
