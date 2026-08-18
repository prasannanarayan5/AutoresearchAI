import { useState } from "react";
import {
  ArrowLeft,
  Search,
  FileText,
  Globe,
  Upload,
  BookOpen,
  Sparkles,
  Check,
  ChevronDown,
} from "lucide-react";

function NewResearch({ onBack, onStart }) {
  const [topic, setTopic] = useState("");
  const [depth, setDepth] = useState("standard");

  const [sources, setSources] = useState({
    papers: true,
    web: true,
    documents: false,
  });

  const [output, setOutput] = useState("research");

  const toggleSource = (source) => {
    setSources({
      ...sources,
      [source]: !sources[source],
    });
  };

  const handleStart = () => {
    if (!topic.trim()) {
      alert("Please enter a research topic.");
      return;
    }
    const researchConfig = {
      topic,
      depth,
      sources,
      output,
    };

    console.log("Research Configuration:", researchConfig);
    onStart(researchConfig);
  };
  return (
    <div className="new-research-page">

      {/* TOP BAR */}

      <div className="research-topbar">

        <button
          className="back-button"
          onClick={onBack}
        >
          <ArrowLeft size={17} />
          Back to Dashboard
        </button>

        <div className="research-breadcrumb">
          Research / New Research
        </div>

      </div>


      {/* MAIN */}

      <div className="research-container">

        {/* HEADER */}

        <div className="research-header">

          <div className="research-title-icon">
            <Sparkles size={23} />
          </div>

          <div>
            <h1>Start New Research</h1>

            <p>
              Let AutoResearch AI investigate your topic,
              retrieve relevant sources and generate a
              structured research report.
            </p>
          </div>

        </div>


        {/* TOPIC */}

        <section className="research-section">

          <div className="section-heading">

            <div>
              <h2>What would you like to research?</h2>

              <p>
                Enter a research question or topic.
              </p>
            </div>

            <span className="required">
              Required
            </span>

          </div>


          <div className="topic-input-wrapper">

            <Search size={19} />

            <textarea
              value={topic}
              onChange={(e) => setTopic(e.target.value)}
              placeholder="Example: Impact of Generative AI on Software Engineering"
              rows={4}
            />

          </div>

          <div className="input-footer">

            <span>
              {topic.length} characters
            </span>

            <span>
              AI will automatically create research sub-questions
            </span>

          </div>

        </section>


        {/* RESEARCH DEPTH */}

        <section className="research-section">

          <div className="section-heading">

            <div>
              <h2>Research Depth</h2>

              <p>
                Choose how extensively AutoResearch AI should investigate.
              </p>
            </div>

          </div>


          <div className="depth-grid">

            <DepthCard
              title="Quick"
              description="Fast overview of the topic"
              sources="5–10 sources"
              time="~2 min"
              value="quick"
              selected={depth === "quick"}
              onClick={() => setDepth("quick")}
            />

            <DepthCard
              title="Standard"
              description="Balanced research with multiple sources"
              sources="15–25 sources"
              time="~5 min"
              value="standard"
              selected={depth === "standard"}
              onClick={() => setDepth("standard")}
              recommended
            />

            <DepthCard
              title="Deep"
              description="Extensive research and synthesis"
              sources="30+ sources"
              time="~10 min"
              value="deep"
              selected={depth === "deep"}
              onClick={() => setDepth("deep")}
            />

          </div>

        </section>


        {/* SOURCES */}

        <section className="research-section">

          <div className="section-heading">

            <div>
              <h2>Research Sources</h2>

              <p>
                Select where AutoResearch AI should retrieve information.
              </p>
            </div>

          </div>


          <div className="source-options">

            <SourceCard
              icon={<BookOpen size={21} />}
              title="Research Papers"
              description="Academic papers and scientific publications"
              selected={sources.papers}
              onClick={() => toggleSource("papers")}
            />

            <SourceCard
              icon={<Globe size={21} />}
              title="Web Sources"
              description="Real-time information from the web"
              selected={sources.web}
              onClick={() => toggleSource("web")}
            />

            <SourceCard
              icon={<Upload size={21} />}
              title="Uploaded Documents"
              description="Use your own PDFs and documents"
              selected={sources.documents}
              onClick={() => toggleSource("documents")}
            />

          </div>

        </section>


        {/* OUTPUT */}

        <section className="research-section">

          <div className="section-heading">

            <div>
              <h2>Output Format</h2>

              <p>
                Choose the type of research document to generate.
              </p>
            </div>

          </div>


          <div className="output-grid">

            <OutputCard
              icon={<FileText size={20} />}
              title="Research Report"
              description="Complete structured report"
              value="research"
              selected={output === "research"}
              onClick={() => setOutput("research")}
            />

            <OutputCard
              icon={<BookOpen size={20} />}
              title="Literature Review"
              description="Compare and synthesize existing research"
              value="literature"
              selected={output === "literature"}
              onClick={() => setOutput("literature")}
            />

            <OutputCard
              icon={<FileText size={20} />}
              title="Technical Report"
              description="Detailed technical analysis"
              value="technical"
              selected={output === "technical"}
              onClick={() => setOutput("technical")}
            />

          </div>

        </section>


        {/* SUMMARY */}

        <section className="configuration-summary">

          <div>

            <span>Research topic</span>

            <strong>
              {topic || "Not specified"}
            </strong>

          </div>

          <div>

            <span>Research depth</span>

            <strong>
              {depth.charAt(0).toUpperCase() + depth.slice(1)}
            </strong>

          </div>

          <div>

            <span>Sources</span>

            <strong>
              {Object.values(sources).filter(Boolean).length} selected
            </strong>

          </div>

          <div>

            <span>Output</span>

            <strong>
              {output === "research"
                ? "Research Report"
                : output === "literature"
                ? "Literature Review"
                : "Technical Report"}
            </strong>

          </div>

        </section>


        {/* ACTIONS */}

        <div className="research-actions">

          <button
            className="cancel-button"
            onClick={onBack}
          >
            Cancel
          </button>

          <button
            className="start-button"
            onClick={handleStart}
          >
            <Sparkles size={17} />
            Start Research
          </button>

        </div>

      </div>

    </div>
  );
}


/* ================= DEPTH CARD ================= */

function DepthCard({
  title,
  description,
  sources,
  time,
  selected,
  onClick,
  recommended,
}) {

  return (

    <button
      className={`depth-card ${selected ? "selected" : ""}`}
      onClick={onClick}
    >

      {recommended && (
        <span className="recommended">
          Recommended
        </span>
      )}

      <div className="selection-circle">

        {selected && <Check size={12} />}

      </div>

      <h3>{title}</h3>

      <p>{description}</p>

      <div className="depth-info">

        <span>{sources}</span>

        <span>{time}</span>

      </div>

    </button>

  );
}


/* ================= SOURCE CARD ================= */

function SourceCard({
  icon,
  title,
  description,
  selected,
  onClick,
}) {

  return (

    <button
      className={`source-card ${selected ? "selected" : ""}`}
      onClick={onClick}
    >

      <div className="source-icon">
        {icon}
      </div>

      <div className="source-content">

        <h3>{title}</h3>

        <p>{description}</p>

      </div>

      <div className="checkbox">

        {selected && <Check size={13} />}

      </div>

    </button>

  );
}


/* ================= OUTPUT CARD ================= */

function OutputCard({
  icon,
  title,
  description,
  selected,
  onClick,
}) {

  return (

    <button
      className={`output-card ${selected ? "selected" : ""}`}
      onClick={onClick}
    >

      <div className="output-icon">
        {icon}
      </div>

      <div>

        <h3>{title}</h3>

        <p>{description}</p>

      </div>

      <div className="selection-circle">

        {selected && <Check size={12} />}

      </div>

    </button>

  );
}

export default NewResearch;