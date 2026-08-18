import { useState } from "react";
import {
  Search,
  Plus,
  LayoutDashboard,
  BookOpen,
  FileText,
  Link,
  History,
  Settings,
  HelpCircle,
  ChevronDown,
  Lock,
  Star,
  Trash2,
  Bot,
  Database,
  Globe,
  FileSearch,
  Sparkles,
  Clock3,
  MoreHorizontal,
} from "lucide-react";
import "./App.css";
import NewResearch from "./pages/newResearch";

function App() {
  const [activeMenu, setActiveMenu] = useState("Dashboard");
  const [search, setSearch] = useState("");
  const [currentPage, setCurrentPage] = useState("dashboard");

  const menuItems = [
    {
      name: "Dashboard",
      icon: <LayoutDashboard size={17} />,
    },
    {
      name: "Research",
      icon: <BookOpen size={17} />,
    },
    {
      name: "Reports",
      icon: <FileText size={17} />,
    },
    {
      name: "Sources",
      icon: <Link size={17} />,
    },
    {
      name: "History",
      icon: <History size={17} />,
    },
  ];

  const researchCards = [
    {
      icon: <Bot size={25} />,
      title: "AI Research",
      description: "Autonomous research workspace",
      count: "24 queries",
      type: "research",
    },
    {
      icon: <FileText size={25} />,
      title: "Generated Reports",
      description: "AI-generated research reports",
      count: "18 reports",
      type: "reports",
    },
    {
      icon: <Database size={25} />,
      title: "Knowledge Base",
      description: "Semantic research knowledge",
      count: "1,248 sources",
      type: "sources",
    },
  ];

  const recentResearch = [
    {
      title: "Generative AI in Healthcare",
      status: "Completed",
      sources: 32,
      date: "Today",
    },
    {
      title: "Large Language Models in Education",
      status: "In Progress",
      sources: 18,
      date: "Today",
    },
    {
      title: "Multi-Agent Systems",
      status: "Completed",
      sources: 27,
      date: "Yesterday",
    },
    {
      title: "Retrieval-Augmented Generation",
      status: "Completed",
      sources: 41,
      date: "2 days ago",
    },
    {
      title: "AI Agent Architectures",
      status: "Draft",
      sources: 12,
      date: "3 days ago",
    },
  ];

  if (currentPage === "new-research") {
  return (
    <NewResearch
      onBack={() => setCurrentPage("dashboard")}
      onStart={(config) => {
        console.log("Starting AutoResearch:", config);

        alert(
          "Research started!\n\nTopic: " +
          config.topic
        );
      }}
    />
  );
}

  return (
    <div className="app">

      {/* ================= SIDEBAR ================= */}

      <aside className="sidebar">

        <div className="brand">
          <div className="brand-icon">
            <Sparkles size={19} />
          </div>

          <div>
            <h3>AutoResearch</h3>
            <span>AI Research Workspace</span>
          </div>

          <ChevronDown size={15} className="brand-arrow" />
        </div>


        {/* Search */}

        <div className="sidebar-search">
          <Search size={16} />
          <input
            placeholder="Search"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
          <span>⌘K</span>
        </div>


        {/* Main Menu */}

        <div className="menu-section">

          <p className="section-label">
            Workspace
          </p>

          {menuItems.map((item) => (
            <button
              key={item.name}
              className={`menu-item ${
                activeMenu === item.name ? "active" : ""
              }`}
              onClick={() => setActiveMenu(item.name)}
            >
              {item.icon}
              <span>{item.name}</span>
            </button>
          ))}

        </div>


        {/* Research Channels */}

        <div className="menu-section">

          <p className="section-label">
            Research Channels
          </p>

          <button className="channel">
            <span className="channel-dot blue"></span>
            AI & Machine Learning
          </button>

          <button className="channel">
            <span className="channel-dot purple"></span>
            Software Engineering
          </button>

          <button className="channel">
            <span className="channel-dot green"></span>
            Computer Science
          </button>

          <button className="channel">
            <span className="channel-dot orange"></span>
            Emerging Technology
          </button>

          <button className="create-channel">
            <Plus size={15} />
            Create channel
          </button>

        </div>


        {/* Bottom */}

        <div className="sidebar-bottom">

          <button className="menu-item">
            <HelpCircle size={17} />
            Help
          </button>

          <button className="menu-item">
            <Settings size={17} />
            Settings
          </button>

        </div>

      </aside>


      {/* ================= MAIN ================= */}

      <main className="main">

        {/* TOPBAR */}

        <header className="topbar">

          <div className="breadcrumb">
            <span>Workspace</span>
            <span>/</span>
            <strong>{activeMenu}</strong>
          </div>


          <div className="top-actions">

            <div className="global-search">

              <Search size={16} />

              <input
                placeholder="Search research..."
              />

            </div>
        <button className="create-button"
  onClick={() => setCurrentPage("new-research")}
>
  <Plus size={16} />
  New Research
</button>

          </div>

        </header>


        {/* CONTENT */}

        <div className="content">

          {/* MAIN CONTENT */}

          <section className="content-main">

            <div className="page-heading">

              <div>
                <h1>Your Research</h1>
                <p>
                  Explore, analyze and generate research with AI agents.
                </p>
              </div>

              <button className="view-button">
                View all →
              </button>

            </div>


            {/* RESEARCH CARDS */}

            <div className="research-grid">

              {researchCards.map((card) => (

                <div
                  className={`research-card ${card.type}`}
                  key={card.title}
                >

                  <div className="card-top">

                    <div className="card-icon">
                      {card.icon}
                    </div>

                    <button className="more-button">
                      <MoreHorizontal size={18} />
                    </button>

                  </div>


                  <h3>{card.title}</h3>

                  <p>
                    {card.description}
                  </p>

                  <div className="card-footer">

                    <span>
                      {card.count}
                    </span>

                    <span>
                      →
                    </span>

                  </div>

                </div>

              ))}

            </div>


            {/* RECENT RESEARCH */}

            <div className="table-section">

              <div className="table-heading">

                <div>
                  <h2>Recent Research</h2>
                  <p>
                    Your latest autonomous research sessions
                  </p>
                </div>

                <div className="table-actions">

                  <button>
                    Search
                  </button>

                  <button>
                    Filter
                  </button>

                </div>

              </div>


              <div className="research-table">

                <div className="table-header">

                  <span>Research Topic</span>
                  <span>Status</span>
                  <span>Sources</span>
                  <span>Last Activity</span>
                  <span></span>

                </div>


                {recentResearch.map((research) => (

                  <div
                    className="table-row"
                    key={research.title}
                  >

                    <div className="topic-cell">

                      <div className="document-icon">
                        <FileSearch size={17} />
                      </div>

                      <div>

                        <strong>
                          {research.title}
                        </strong>

                        <small>
                          Autonomous Research
                        </small>

                      </div>

                    </div>


                    <div>

                      <span
                        className={`status ${research.status
                          .toLowerCase()
                          .replace(" ", "-")}`}
                      >
                        {research.status}
                      </span>

                    </div>


                    <span>
                      {research.sources}
                    </span>

                    <span>
                      {research.date}
                    </span>

                    <button className="row-more">
                      <MoreHorizontal size={18} />
                    </button>

                  </div>

                ))}
              </div>
            </div>
          </section>

          {/* ================= RIGHT PANEL ================= */}

          <aside className="right-panel">

            {/* Daily Summary */}

            <section className="panel-section">

              <h3>
                Daily Summary
              </h3>

              <p className="summary-text">
                Your research agents processed
                <strong> 42 sources</strong> and generated
                <strong> 3 reports</strong> today.
              </p>

              <div className="summary-card">

                <div>
                  <span>Research Progress</span>

                  <strong>
                    78%
                  </strong>
                </div>

                <div className="progress">

                  <div
                    className="progress-bar"
                    style={{ width: "78%" }}
                  />

                </div>

              </div>

            </section>


            {/* Quick Access */}

            <section className="panel-section">

              <h3>
                Quick Access
              </h3>

              <div className="quick-grid">

                <button>
                  <Lock size={19} />
                  <span>Saved</span>
                </button>

                <button>
                  <Star size={19} />
                  <span>Favorites</span>
                </button>

                <button>
                  <Trash2 size={19} />
                  <span>Archive</span>
                </button>

                <button>
                  <Clock3 size={19} />
                  <span>History</span>
                </button>

              </div>

            </section>


            {/* Statistics */}

            <section className="panel-section">

              <h3>
                Research Statistics
              </h3>

              <div className="stats">

                <div className="stat">

                  <div className="stat-icon">
                    <Globe size={17} />
                  </div>

                  <div>
                    <small>Sources</small>
                    <strong>1,248</strong>
                  </div>

                </div>


                <div className="stat">

                  <div className="stat-icon">
                    <FileText size={17} />
                  </div>

                  <div>
                    <small>Reports</small>
                    <strong>18</strong>
                  </div>

                </div>


                <div className="stat">

                  <div className="stat-icon">
                    <Search size={17} />
                  </div>

                  <div>
                    <small>Queries</small>
                    <strong>42</strong>
                  </div>

                </div>

              </div>

            </section>


            {/* Agents */}

            <section className="panel-section">

              <h3>
                AI Agent Status
              </h3>

              <div className="agent-list">

                <Agent
                  name="Planner Agent"
                  status="Running"
                />

                <Agent
                  name="Research Agent"
                  status="Running"
                />

                <Agent
                  name="RAG Agent"
                  status="Completed"
                />

                <Agent
                  name="Report Agent"
                  status="Waiting"
                />

              </div>

            </section>

          </aside>

        </div>

      </main>

    </div>
  );
}


/* ================= AGENT COMPONENT ================= */

function Agent({ name, status }) {

  return (

    <div className="agent">

      <div className="agent-name">

        <span
          className={`agent-dot ${status.toLowerCase()}`}
        />

        {name}

      </div>

      <span className="agent-status">
        {status}
      </span>

    </div>

  );
}

export default App;