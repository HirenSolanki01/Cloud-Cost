const cloudData = {
  months: [
    { month: "Jan", spend: 84200 },
    { month: "Feb", spend: 88100 },
    { month: "Mar", spend: 93600 },
    { month: "Apr", spend: 101400 },
    { month: "May", spend: 112900 },
    { month: "Jun", spend: 124800 },
  ],
  services: [
    { service: "Compute", team: "Platform", cost: 48200, utilization: 44, waste: 0.24 },
    { service: "Managed Database", team: "Data", cost: 28800, utilization: 59, waste: 0.12 },
    { service: "Object Storage", team: "Product", cost: 17100, utilization: 36, waste: 0.2 },
    { service: "Observability", team: "Engineering", cost: 13400, utilization: 68, waste: 0.08 },
    { service: "Data Transfer", team: "Growth", cost: 9700, utilization: 81, waste: 0.05 },
    { service: "Kubernetes", team: "Platform", cost: 7600, utilization: 41, waste: 0.18 },
  ],
  recommendations: [
    {
      id: "rec-001",
      title: "Rightsize low-utilization compute groups",
      team: "Platform",
      priority: "High",
      savings: 9200,
      confidence: 88,
      effort: "Medium",
      action: "Downsize 18 steady-state instances and move batch workers to scheduled autoscaling windows.",
    },
    {
      id: "rec-002",
      title: "Convert stable database load to commitments",
      team: "Data",
      priority: "High",
      savings: 6100,
      confidence: 82,
      effort: "Low",
      action: "Apply a one-year no-upfront commitment to the primary database cluster after confirming growth forecast.",
    },
    {
      id: "rec-003",
      title: "Archive cold storage after 45 days",
      team: "Product",
      priority: "Medium",
      savings: 3400,
      confidence: 79,
      effort: "Low",
      action: "Add lifecycle policies for exports, audit snapshots, and inactive tenant attachments.",
    },
    {
      id: "rec-004",
      title: "Reduce duplicate log ingestion",
      team: "Engineering",
      priority: "Medium",
      savings: 2100,
      confidence: 74,
      effort: "Medium",
      action: "Drop debug-level events from production services and sample high-volume health-check traces.",
    },
    {
      id: "rec-005",
      title: "Tune cross-region replication paths",
      team: "Growth",
      priority: "Low",
      savings: 900,
      confidence: 68,
      effort: "High",
      action: "Route analytics exports through the regional warehouse before global replication.",
    },
  ],
  anomalies: [
    {
      title: "Compute spend rose 19% in 7 days",
      detail: "Platform preview environments stayed active over the weekend.",
    },
    {
      title: "Storage growth is outpacing active tenants",
      detail: "Object count grew 14% while active tenant count grew 4%.",
    },
    {
      title: "Observability retention changed",
      detail: "Trace retention moved from 14 to 30 days for two production services.",
    },
  ],
};

const formatMoney = (value) =>
  new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 0,
  }).format(value);

const teamFilter = document.querySelector("#teamFilter");
const priorityFilter = document.querySelector("#priorityFilter");
const forecastCost = document.querySelector("#forecastCost");
const costTrend = document.querySelector("#costTrend");
const savingsTotal = document.querySelector("#savingsTotal");
const optimizationScore = document.querySelector("#optimizationScore");
const serviceCount = document.querySelector("#serviceCount");
const serviceBreakdown = document.querySelector("#serviceBreakdown");
const recommendations = document.querySelector("#recommendations");
const anomalyList = document.querySelector("#anomalyList");
const apiPreview = document.querySelector("#apiPreview");
const exportButton = document.querySelector("#exportButton");
const chartCanvas = document.querySelector("#spendChart");

function uniqueTeams() {
  return [...new Set(cloudData.services.map((item) => item.team))].sort();
}

function activeData() {
  const team = teamFilter.value;
  const priority = priorityFilter.value;

  const services = cloudData.services.filter((item) => team === "all" || item.team === team);
  const recs = cloudData.recommendations.filter(
    (item) => (team === "all" || item.team === team) && (priority === "all" || item.priority === priority),
  );

  return { services, recs };
}

function drawSpendChart() {
  const ctx = chartCanvas.getContext("2d");
  const rect = chartCanvas.getBoundingClientRect();
  const scale = window.devicePixelRatio || 1;
  chartCanvas.width = rect.width * scale;
  chartCanvas.height = 180 * scale;
  ctx.scale(scale, scale);

  const width = rect.width;
  const height = 180;
  const padding = 26;
  const values = cloudData.months.map((item) => item.spend);
  const min = Math.min(...values) * 0.94;
  const max = Math.max(...values) * 1.04;
  const points = cloudData.months.map((item, index) => {
    const x = padding + (index * (width - padding * 2)) / (cloudData.months.length - 1);
    const y = height - padding - ((item.spend - min) / (max - min)) * (height - padding * 2);
    return { ...item, x, y };
  });

  ctx.clearRect(0, 0, width, height);
  ctx.strokeStyle = "#dce4ec";
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.moveTo(padding, height - padding);
  ctx.lineTo(width - padding, height - padding);
  ctx.stroke();

  ctx.strokeStyle = "#0f766e";
  ctx.lineWidth = 3;
  ctx.beginPath();
  points.forEach((point, index) => {
    if (index === 0) ctx.moveTo(point.x, point.y);
    else ctx.lineTo(point.x, point.y);
  });
  ctx.stroke();

  points.forEach((point) => {
    ctx.fillStyle = "#ffffff";
    ctx.strokeStyle = "#2563eb";
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.arc(point.x, point.y, 5, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    ctx.fillStyle = "#617086";
    ctx.font = "700 11px Inter, system-ui, sans-serif";
    ctx.textAlign = "center";
    ctx.fillText(point.month, point.x, height - 6);
  });
}

function renderSummary(services, recs) {
  const current = cloudData.months.at(-1).spend;
  const previous = cloudData.months.at(-2).spend;
  const trend = ((current - previous) / previous) * 100;
  const totalSavings = recs.reduce((sum, item) => sum + item.savings, 0);
  const weightedWaste = services.reduce((sum, item) => sum + item.cost * item.waste, 0);
  const totalCost = services.reduce((sum, item) => sum + item.cost, 0) || 1;
  const score = Math.max(41, Math.round(94 - (weightedWaste / totalCost) * 160));

  forecastCost.textContent = formatMoney(current);
  costTrend.textContent = `+${trend.toFixed(1)}% vs May`;
  savingsTotal.textContent = formatMoney(totalSavings);
  optimizationScore.textContent = `${score}/100`;
}

function renderServices(services) {
  const maxCost = Math.max(...cloudData.services.map((item) => item.cost));
  serviceCount.textContent = `${services.length} services`;
  serviceBreakdown.innerHTML = services
    .sort((a, b) => b.cost - a.cost)
    .map(
      (item) => `
        <article class="service-row">
          <div class="service-head">
            <p class="service-name">${item.service}</p>
            <span class="service-cost">${formatMoney(item.cost)}</span>
          </div>
          <div class="bar" aria-hidden="true"><span style="width: ${(item.cost / maxCost) * 100}%"></span></div>
          <div class="recommendation-meta">
            <span class="pill">${item.team}</span>
            <span class="pill">${item.utilization}% utilized</span>
            <span class="pill">${Math.round(item.waste * 100)}% waste</span>
          </div>
        </article>
      `,
    )
    .join("");
}

function renderRecommendations(recs) {
  recommendations.innerHTML = recs.length
    ? recs
        .sort((a, b) => b.savings - a.savings)
        .map(
          (item) => `
            <article class="recommendation">
              <div class="recommendation-head">
                <p class="recommendation-title">${item.title}</p>
                <span class="savings">${formatMoney(item.savings)}/mo</span>
              </div>
              <p>${item.action}</p>
              <div class="recommendation-meta">
                <span class="pill ${item.priority.toLowerCase()}">${item.priority}</span>
                <span class="pill">${item.team}</span>
                <span class="pill">${item.confidence}% confidence</span>
                <span class="pill">${item.effort} effort</span>
              </div>
            </article>
          `,
        )
        .join("")
    : `<article class="compact-item"><strong>No matches</strong><span>Change filters to see other recommendations.</span></article>`;
}

function renderAnomalies() {
  anomalyList.innerHTML = cloudData.anomalies
    .map(
      (item) => `
        <article class="compact-item">
          <strong>${item.title}</strong>
          <span>${item.detail}</span>
        </article>
      `,
    )
    .join("");
}

function renderApiPreview(recs) {
  const payload = {
    endpoint: "GET /v1/recommendations?team=Platform&priority=High",
    response: {
      items: recs.slice(0, 2).map((item) => ({
        id: item.id,
        title: item.title,
        monthlySavings: item.savings,
        priority: item.priority,
        ownerTeam: item.team,
        confidence: item.confidence,
      })),
    },
  };
  apiPreview.textContent = JSON.stringify(payload, null, 2);
}

function exportRecommendations() {
  const { recs } = activeData();
  const rows = [
    ["id", "title", "team", "priority", "monthly_savings", "confidence", "effort", "action"],
    ...recs.map((item) => [
      item.id,
      item.title,
      item.team,
      item.priority,
      item.savings,
      item.confidence,
      item.effort,
      item.action,
    ]),
  ];
  const csv = rows.map((row) => row.map((cell) => `"${String(cell).replaceAll('"', '""')}"`).join(",")).join("\n");
  const blob = new Blob([csv], { type: "text/csv" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = "cloud-cost-recommendations.csv";
  link.click();
  URL.revokeObjectURL(url);
}

function render() {
  const { services, recs } = activeData();
  renderSummary(services, recs);
  renderServices(services);
  renderRecommendations(recs);
  renderAnomalies();
  renderApiPreview(recs);
  drawSpendChart();
}

function init() {
  uniqueTeams().forEach((team) => {
    const option = document.createElement("option");
    option.value = team;
    option.textContent = team;
    teamFilter.append(option);
  });

  teamFilter.addEventListener("change", render);
  priorityFilter.addEventListener("change", render);
  exportButton.addEventListener("click", exportRecommendations);
  window.addEventListener("resize", drawSpendChart);
  render();
}

init();
