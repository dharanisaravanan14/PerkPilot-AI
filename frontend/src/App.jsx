import { useEffect, useState } from "react";
import axios from "axios";

import {
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

import "./App.css";

const API = "http://localhost:8000";

function App() {
  const [dashboard, setDashboard] = useState(null);
  const [customers, setCustomers] = useState([]);
  const [allCustomers, setAllCustomers] = useState([]);
  const [categories, setCategories] = useState([]);

  const [showAllCustomers, setShowAllCustomers] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");

  const [selectedCustomer, setSelectedCustomer] = useState(null);

  // NEW: Priority filter
  const [priorityFilter, setPriorityFilter] = useState("ALL");

  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadData() {
      try {
        const [
          dashboardRes,
          customersRes,
          categoriesRes,
          allCustomersRes,
        ] = await Promise.all([
          axios.get(`${API}/api/dashboard`),
          axios.get(`${API}/api/top-customers`),
          axios.get(`${API}/api/categories`),
          axios.get(`${API}/api/customers`),
        ]);

        setDashboard(dashboardRes.data);
        setCustomers(customersRes.data);
        setCategories(categoriesRes.data);
        setAllCustomers(allCustomersRes.data);
      } catch (error) {
        console.error("Error loading dashboard:", error);
      } finally {
        setLoading(false);
      }
    }

    loadData();
  }, []);

  if (loading) {
    return (
      <div className="loading">
        Loading PerkPilot AI...
      </div>
    );
  }

  if (!dashboard) {
    return (
      <div className="error">
        Unable to connect to the PerkPilot backend.
      </div>
    );
  }

  /* -----------------------------
     BENEFIT USAGE DATA
  ----------------------------- */

  const benefitUsageData = [
    {
      name: "Benefits Used",
      value: dashboard.total_benefit_used,
    },
    {
      name: "Unclaimed Benefits",
      value: dashboard.total_unclaimed_benefit,
    },
  ];

  /* -----------------------------
     TOP CATEGORIES
  ----------------------------- */

  const topCategories = [...categories]
    .sort(
      (a, b) =>
        b.unclaimed_benefit - a.unclaimed_benefit
    )
    .slice(0, 8);

  const largestOpportunity =
    topCategories.length > 0
      ? topCategories[0]
      : null;

  /* -----------------------------
     CUSTOMER LIST
  ----------------------------- */

  const customerList = showAllCustomers
    ? allCustomers
    : customers;

  /* -----------------------------
     SEARCH + PRIORITY FILTER
  ----------------------------- */

  const filteredCustomers = customerList.filter(
    (customer) => {
      const fullName =
        `${customer.first} ${customer.last}`.toLowerCase();

      const matchesSearch =
        fullName.includes(
          searchTerm.toLowerCase()
        );

      const matchesPriority =
        priorityFilter === "ALL" ||
        customer.priority === priorityFilter;

      return (
        matchesSearch &&
        matchesPriority
      );
    }
  );

  return (
    <div className="app">

      {/* =================================
          HEADER
      ================================= */}

      <header className="header">

        <div>
          <h1>PerkPilot AI</h1>

          <p>
            Benefit Underutilization Analytics &
            Realization Engine
          </p>
        </div>

        <div className="status">
          <span></span>
          System Online
        </div>

      </header>


      <main className="container">

        {/* =================================
            KPI CARDS
        ================================= */}

        <section className="kpi-grid">

          <div className="card">

            <div className="card-label">

              <span className="card-icon">
                👥
              </span>

              <span>
                Total Customers
              </span>

            </div>

            <h2>
              {dashboard.total_customers.toLocaleString()}
            </h2>

            <p className="card-description">
              Customers analyzed
            </p>

          </div>


          <div className="card">

            <div className="card-label">

              <span className="card-icon">
                💳
              </span>

              <span>
                Eligible Benefits
              </span>

            </div>

            <h2>
              ₹
              {dashboard.total_eligible_benefit.toLocaleString()}
            </h2>

            <p className="card-description">
              Total available benefit value
            </p>

          </div>


          <div className="card">

            <div className="card-label">

              <span className="card-icon">
                ✅
              </span>

              <span>
                Benefits Used
              </span>

            </div>

            <h2>
              ₹
              {dashboard.total_benefit_used.toLocaleString()}
            </h2>

            <p className="card-description">
              Realized benefit value
            </p>

          </div>


          <div className="card danger">

            <div className="card-label">

              <span className="card-icon">
                ⚠️
              </span>

              <span>
                Unclaimed Benefits
              </span>

            </div>

            <h2>
              ₹
              {dashboard.total_unclaimed_benefit.toLocaleString()}
            </h2>

            <p className="card-description">
              Potential value left unused
            </p>

          </div>


          <div className="card">

            <div className="card-label">

              <span className="card-icon">
                📊
              </span>

              <span>
                Utilization Rate
              </span>

            </div>

            <h2>
              {dashboard.utilization_rate}%
            </h2>

            <p className="card-description">
              Overall benefit realization
            </p>

          </div>


          <div className="card warning">

            <div className="card-label">

              <span className="card-icon">
                🎯
              </span>

              <span>
                High Priority
              </span>

            </div>

            <h2>
              {dashboard.high_priority_customers.toLocaleString()}
            </h2>

            <p className="card-description">
              Customers needing attention
            </p>

          </div>

        </section>


        {/* =================================
            AI INSIGHTS
        ================================= */}

        <section className="section">

          <div className="section-header">

            <div>

              <h2>
                🤖 PerkPilot AI Insights
              </h2>

              <p>
                Automated insights from customer
                benefit behavior
              </p>

            </div>

          </div>


          <div className="insights-grid">

            <div className="insight-card">

              <div className="insight-icon">
                💰
              </div>

              <div>

                <h3>
                  Unclaimed Opportunity
                </h3>

                <p>
                  ₹
                  {dashboard.total_unclaimed_benefit.toLocaleString()}
                  {" "}
                  in benefits remain unclaimed.
                </p>

              </div>

            </div>


            <div className="insight-card">

              <div className="insight-icon">
                🏆
              </div>

              <div>

                <h3>
                  Largest Opportunity
                </h3>

                <p>

                  {largestOpportunity
                    ? `${largestOpportunity.benefit_name} has ₹${largestOpportunity.unclaimed_benefit.toLocaleString()} in unclaimed value.`
                    : "No category data available."}

                </p>

              </div>

            </div>


            <div className="insight-card">

              <div className="insight-icon">
                🎯
              </div>

              <div>

                <h3>
                  High Priority Customers
                </h3>

                <p>

                  {dashboard.high_priority_customers.toLocaleString()}
                  {" "}
                  customers require targeted
                  engagement.

                </p>

              </div>

            </div>


            <div className="insight-card">

              <div className="insight-icon">
                💡
              </div>

              <div>

                <h3>
                  Recommended Action
                </h3>

                <p>

                  Focus customer engagement on
                  high-value unused benefits to
                  improve realization.

                </p>

              </div>

            </div>

          </div>

        </section>
{/* =================================
    POTENTIAL VALUE RECOVERY
================================= */}

<section className="section">

  <div className="section-header">

    <div>
      <h2>
        💰 Potential Value Recovery
      </h2>

      <p>
        Estimated opportunity from currently
        unclaimed benefits
      </p>
    </div>

  </div>


  <div className="recovery-grid">

    {/* CURRENT UNCLAIMED */}

    <div className="recovery-card">

      <div className="recovery-icon">
        ⚠️
      </div>

      <div>

        <p>
          Current Unclaimed Value
        </p>

        <h2>
          ₹
          {dashboard.total_unclaimed_benefit.toLocaleString()}
        </h2>

        <span>
          Total benefit opportunity
        </span>

      </div>

    </div>


    {/* 25% RECOVERY */}

    <div className="recovery-card highlight">

      <div className="recovery-icon">
        🚀
      </div>

      <div>

        <p>
          Potential Recovery
        </p>

        <h2>
          ₹
          {(
            dashboard.total_unclaimed_benefit * 0.25
          ).toLocaleString()}
        </h2>

        <span>
          If 25% of unclaimed benefits
          are realized
        </span>

      </div>

    </div>


    {/* REMAINING */}

    <div className="recovery-card">

      <div className="recovery-icon">
        📈
      </div>

      <div>

        <p>
          Remaining Opportunity
        </p>

        <h2>
          ₹
          {(
            dashboard.total_unclaimed_benefit * 0.75
          ).toLocaleString()}
        </h2>

        <span>
          Additional value still available
        </span>

      </div>

    </div>

  </div>

</section>

        {/* =================================
            BENEFIT REALIZATION
        ================================= */}

        <section className="section">

          <div className="section-header">

            <div>

              <h2>
                Benefit Realization Overview
              </h2>

              <p>
                Used vs unclaimed benefit value
              </p>

            </div>

          </div>


          <div className="overview-card">

            <div className="donut-container">

              <ResponsiveContainer
                width="100%"
                height={300}
              >

                <PieChart>

                  <Pie
                    data={benefitUsageData}
                    dataKey="value"
                    nameKey="name"
                    cx="50%"
                    cy="50%"
                    innerRadius={80}
                    outerRadius={115}
                    paddingAngle={3}
                  >

                    <Cell />
                    <Cell />

                  </Pie>

                  <Tooltip
                    formatter={(value) =>
                      `₹${Number(
                        value
                      ).toLocaleString()}`
                    }
                  />

                </PieChart>

              </ResponsiveContainer>


              <div className="donut-center">

                <strong>
                  {dashboard.utilization_rate}%
                </strong>

                <span>
                  Utilized
                </span>

              </div>

            </div>


            <div className="usage-summary">

              <div className="usage-item">

                <span className="usage-dot"></span>

                <div>

                  <strong>
                    Benefits Used
                  </strong>

                  <p>
                    ₹
                    {dashboard.total_benefit_used.toLocaleString()}
                  </p>

                </div>

              </div>


              <div className="usage-item">

                <span className="usage-dot unclaimed"></span>

                <div>

                  <strong>
                    Unclaimed Benefits
                  </strong>

                  <p>
                    ₹
                    {dashboard.total_unclaimed_benefit.toLocaleString()}
                  </p>

                </div>

              </div>

            </div>

          </div>

        </section>


        {/* =================================
            CATEGORY ANALYSIS
        ================================= */}

        <section className="section">

          <div className="section-header">

            <div>

              <h2>
                Benefit Underutilization
              </h2>

              <p>
                Top 8 categories by unclaimed
                benefit value
              </p>

            </div>

          </div>


          <div className="chart-card">

            <ResponsiveContainer
              width="100%"
              height={350}
            >

              <BarChart data={topCategories}>

                <XAxis
                  dataKey="benefit_name"
                  angle={-20}
                  textAnchor="end"
                  height={80}
                  interval={0}
                />

                <YAxis />

                <Tooltip
                  formatter={(value) =>
                    `₹${Number(
                      value
                    ).toLocaleString()}`
                  }
                />

                <Bar
                  dataKey="unclaimed_benefit"
                  name="Unclaimed Benefit"
                />

              </BarChart>

            </ResponsiveContainer>

          </div>

        </section>


        {/* =================================
            CUSTOMER ANALYSIS
        ================================= */}

        <section className="section">

          <div className="section-header customer-header">

            <div>

              <h2>

                {showAllCustomers
                  ? "All Customers"
                  : "Top Opportunity Customers"}

              </h2>

              <p>

                {showAllCustomers
                  ? `Showing ${filteredCustomers.length.toLocaleString()} of ${allCustomers.length.toLocaleString()} customers`
                  : "Customers with the highest benefit realization opportunity"}

              </p>

            </div>


            <button
              className="view-all-button"
              onClick={() => {

                setShowAllCustomers(
                  !showAllCustomers
                );

                setSearchTerm("");

                setPriorityFilter("ALL");

              }}
            >

              {showAllCustomers
                ? "Show Top 10"
                : "View All Customers"}

            </button>

          </div>


         {/* PRIORITY DISTRIBUTION */}

<div className="card priority-distribution">

  <div className="card-label">

    <span className="card-icon">
      🎯
    </span>

    <span>
      Priority Distribution
    </span>

  </div>

  <div className="priority-counts">

    <div className="priority-count high-count">

      <span>🔴</span>

      <div>
        <strong>
          {allCustomers.filter(
            (customer) =>
              customer.priority === "HIGH"
          ).length.toLocaleString()}
        </strong>

        <small>
          HIGH
        </small>
      </div>

    </div>


    <div className="priority-count medium-count">

      <span>🟠</span>

      <div>
        <strong>
          {allCustomers.filter(
            (customer) =>
              customer.priority === "MEDIUM"
          ).length.toLocaleString()}
        </strong>

        <small>
          MEDIUM
        </small>
      </div>

    </div>


    <div className="priority-count low-count">

      <span>🟢</span>

      <div>
        <strong>
          {allCustomers.filter(
            (customer) =>
              customer.priority === "LOW"
          ).length.toLocaleString()}
        </strong>

        <small>
          LOW
        </small>
      </div>

    </div>

  </div>

  <p className="card-description">
    Customer priority segmentation
  </p>

</div>

          {/* =================================
              SEARCH
          ================================= */}

          <div className="customer-search">

            <span className="search-icon">
              🔍
            </span>

            <input
              type="text"
              placeholder="Search customer by name..."
              value={searchTerm}
              onChange={(e) =>
                setSearchTerm(e.target.value)
              }
            />

            {searchTerm && (

              <button
                className="clear-search"
                onClick={() =>
                  setSearchTerm("")
                }
              >
                ✕
              </button>

            )}

          </div>


          {/* =================================
              CUSTOMER TABLE
          ================================= */}

          <div className="table-card">

            <table>

              <thead>

                <tr>

                  <th>
                    Customer
                  </th>

                  <th>
                    Unclaimed Benefit
                  </th>

                  <th>
                    Score
                  </th>

                  <th>
                    Priority
                  </th>

                  <th>
                    Recommendation
                  </th>

                </tr>

              </thead>


              <tbody>

                {filteredCustomers.length > 0 ? (

                  filteredCustomers.map(
                    (customer) => (

                      <tr
                        key={customer.cc_num}
                        className="customer-row"
                        onClick={() =>
                          setSelectedCustomer(
                            customer
                          )
                        }
                      >

                        <td>

                          {customer.first}{" "}
                          {customer.last}

                        </td>


                        <td>

                          ₹
                          {customer.total_unclaimed_benefit.toLocaleString()}

                        </td>


                        <td>

                          {customer.opportunity_score}

                        </td>


                        <td>

                          <span
                            className={`priority ${customer.priority.toLowerCase()}`}
                          >

                            {customer.priority}

                          </span>

                        </td>


                        <td className="recommendation">

                          {customer.recommendation}

                        </td>

                      </tr>

                    )
                  )

                ) : (

                  <tr>

                    <td
                      colSpan="5"
                      className="no-results"
                    >

                      No customers found.

                    </td>

                  </tr>

                )}

              </tbody>

            </table>

          </div>

        </section>


        {/* =================================
            CUSTOMER PROFILE MODAL
        ================================= */}

        {selectedCustomer && (

          <div
            className="modal-overlay"
            onClick={() =>
              setSelectedCustomer(null)
            }
          >

            <div
              className="customer-modal"
              onClick={(e) =>
                e.stopPropagation()
              }
            >

              <button
                className="modal-close"
                onClick={() =>
                  setSelectedCustomer(null)
                }
              >
                ✕
              </button>


              <div className="profile-icon">
                👤
              </div>


              <h2>

                {selectedCustomer.first}{" "}
                {selectedCustomer.last}

              </h2>


              <p className="profile-subtitle">
                Customer Benefit Profile
              </p>


              <div className="profile-grid">

                <div className="profile-card">

                  <span>
                    💰
                  </span>

                  <div>

                    <p>
                      Unclaimed Benefit
                    </p>

                    <strong>

                      ₹
                      {selectedCustomer.total_unclaimed_benefit.toLocaleString()}

                    </strong>

                  </div>

                </div>


                <div className="profile-card">

                  <span>
                    🎯
                  </span>

                  <div>

                    <p>
                      Opportunity Score
                    </p>

                    <strong>

                      {selectedCustomer.opportunity_score}

                    </strong>

                  </div>

                </div>


                <div className="profile-card">

                  <span>
                    🚨
                  </span>

                  <div>

                    <p>
                      Priority
                    </p>

                    <strong
                      className={`profile-priority ${selectedCustomer.priority.toLowerCase()}`}
                    >

                      {selectedCustomer.priority}

                    </strong>

                  </div>

                </div>

              </div>


              <div className="recommendation-box">

                <h3>
                  💡 Recommended Action
                </h3>

                <p>

                  {selectedCustomer.recommendation}

                </p>

              </div>

            </div>

          </div>

        )}

      </main>

    </div>
  );
}

export default App;