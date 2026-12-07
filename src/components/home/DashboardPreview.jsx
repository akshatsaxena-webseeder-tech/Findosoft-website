import {
  TrendingUp,
  Wallet,
  Boxes,
  ShoppingCart,
  ArrowUpRight,
  Clock3,
  Package,
  MoreHorizontal,
  CheckCircle2,
  AlertTriangle,
} from "lucide-react";

const metrics = [
  {
    label: "Total Sales",
    value: "AED 84,250",
    change: "+12.8%",
    positive: true,
    icon: TrendingUp,
    style: "blue",
  },
  {
    label: "Receivables",
    value: "AED 18,420",
    change: "+5.2%",
    positive: true,
    icon: Wallet,
    style: "green",
  },
  {
    label: "Stock Value",
    value: "AED 1,26,800",
    change: "Healthy",
    positive: true,
    icon: Boxes,
    style: "purple",
  },
  {
    label: "Purchases",
    value: "AED 42,600",
    change: "+8.4%",
    positive: true,
    icon: ShoppingCart,
    style: "orange",
  },
];

const months = [
  { month: "Jul", sales: 45, purchases: 30 },
  { month: "Aug", sales: 62, purchases: 42 },
  { month: "Sep", sales: 52, purchases: 36 },
  { month: "Oct", sales: 78, purchases: 50 },
  { month: "Nov", sales: 67, purchases: 43 },
  { month: "Dec", sales: 91, purchases: 60 },
];

const quickActions = [
  "New Sale",
  "New Purchase",
  "Add Product",
  "Add Customer",
];

function DashboardPreview() {
  return (
    <div
      className="dashboard-preview"
      role="img"
      aria-label="Illustrative findoSoft ERP dashboard showing sample business KPIs, sales chart, quick actions and stock alerts"
    >
      <div className="dashboard-preview__window">

        {/* Dashboard Header */}

        <div className="dashboard-topbar">

          <div className="dashboard-brand">
            <div className="dashboard-brand__icon">
              f
            </div>

            <div>
              <strong>findoSoft</strong>
              <span>Business Overview</span>
            </div>
          </div>

          <div className="dashboard-topbar__right">
            <span className="dashboard-preview-label">
              Preview Data
            </span>

            <div className="dashboard-avatar">
              F
            </div>
          </div>

        </div>

        {/* Dashboard Main Content */}

        <div className="dashboard-content">

          <div className="dashboard-welcome">
            <div>
              <p>Business Overview</p>
              <span>Your business at a glance</span>
            </div>

            <span className="dashboard-date">
              <Clock3 size={13} />
              This Month
            </span>
          </div>

          {/* KPI Cards */}

          <div className="dashboard-metrics">

            {metrics.map((metric) => {
              const Icon = metric.icon;

              return (
                <div
                  className="dashboard-metric"
                  key={metric.label}
                >
                  <div className="dashboard-metric__top">

                    <div
                      className={`dashboard-metric__icon dashboard-metric__icon--${metric.style}`}
                    >
                      <Icon size={17} />
                    </div>

                    <MoreHorizontal size={17} />
                  </div>

                  <span className="dashboard-metric__label">
                    {metric.label}
                  </span>

                  <strong className="dashboard-metric__value">
                    {metric.value}
                  </strong>

                  <span
                    className={`dashboard-metric__change ${
                      metric.positive ? "is-positive" : ""
                    }`}
                  >
                    <ArrowUpRight size={12} />
                    {metric.change}
                  </span>
                </div>
              );
            })}

          </div>

          {/* Quick Access */}

          <div className="dashboard-panel dashboard-quick">

            <div className="dashboard-panel__header">
              <div>
                <strong>Quick Access</strong>
                <span>Frequently used actions</span>
              </div>

              <span>View all</span>
            </div>

            <div className="dashboard-quick__grid">
              {quickActions.map((action, index) => (
                <div
                  className="dashboard-quick__item"
                  key={action}
                >
                  <span className={`quick-icon quick-icon--${index}`}>
                    {["+", "↗", "▦", "♙"][index]}
                  </span>

                  <span>{action}</span>
                </div>
              ))}
            </div>

          </div>

          {/* Chart and Activity */}

          <div className="dashboard-bottom-grid">

            {/* Sales Chart */}

            <div className="dashboard-panel dashboard-chart">

              <div className="dashboard-panel__header">
                <div>
                  <strong>Sales vs Purchases</strong>
                  <span>Business performance trend</span>
                </div>

                <MoreHorizontal size={19} />
              </div>

              <div className="dashboard-chart__legend">
                <span>
                  <i className="legend-sales" />
                  Sales
                </span>

                <span>
                  <i className="legend-purchases" />
                  Purchases
                </span>
              </div>

              <div className="chart-bars">
                {months.map((month) => (
                  <div
                    className="chart-month"
                    key={month.month}
                  >
                    <div className="chart-month__bars">

                      <div className="chart-bar chart-bar--sales">
                        <div style={{ height: `${month.sales}%` }} />
                      </div>

                      <div className="chart-bar chart-bar--purchases">
                        <div style={{ height: `${month.purchases}%` }} />
                      </div>

                    </div>

                    <span>{month.month}</span>
                  </div>
                ))}
              </div>

            </div>

            {/* Activity */}

            <div className="dashboard-panel dashboard-activity">

              <div className="dashboard-panel__header">
                <div>
                  <strong>Recent Activity</strong>
                  <span>Latest updates</span>
                </div>

                <MoreHorizontal size={18} />
              </div>

              <div className="activity-item">
                <span className="activity-item__icon activity-item__icon--green">
                  <CheckCircle2 size={15} />
                </span>

                <div>
                  <strong>Invoice created</strong>
                  <span>B2B sales invoice</span>
                </div>
              </div>

              <div className="activity-item">
                <span className="activity-item__icon activity-item__icon--blue">
                  <Package size={15} />
                </span>

                <div>
                  <strong>Stock updated</strong>
                  <span>Batch intake recorded</span>
                </div>
              </div>

              <div className="activity-item">
                <span className="activity-item__icon activity-item__icon--orange">
                  <AlertTriangle size={15} />
                </span>

                <div>
                  <strong>Stock alert</strong>
                  <span>Reorder threshold reached</span>
                </div>
              </div>

            </div>

          </div>

        </div>

      </div>
    </div>
  );
}

export default DashboardPreview;