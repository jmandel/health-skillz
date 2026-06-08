import { useState, useCallback } from 'react';
import { Link } from 'react-router-dom';
import RecordsHeaderBar from '../components/RecordsHeaderBar';

const SKILL_URL = window.location.origin + '/skill.zip';
const BASE_DOMAIN = window.location.hostname;
const CLAUDE_SKILLS_URL = 'https://claude.ai/customize/skills';

const CLAUDE_WEB_MESSAGE = 'Use the health-record-assistant skill I just installed. Help me connect my health records.';
const CLI_MESSAGE = 'I downloaded health-record-assistant.zip, the AI Connector, to my Downloads folder. Install or use it, then help me fetch my health records.';
const CLI_WEB_MESSAGE = `Download the AI Connector from ${SKILL_URL}, install or use it, then help me fetch my health records.`;

export default function HomePage() {
  const [copiedTarget, setCopiedTarget] = useState<string | null>(null);
  const [showCliDirect, setShowCliDirect] = useState(false);

  const handleCopy = useCallback((target: string, message: string) => {
    navigator.clipboard.writeText(message).then(() => {
      setCopiedTarget(target);
      setTimeout(() => setCopiedTarget(null), 2000);
    });
  }, []);

  return (
    <div className="page-top with-records-nav">
      <RecordsHeaderBar current="about" />
      <div className="home-header">
        <h1>Health Skillz</h1>
        <p>Connect, collect, and securely share your health records with AI.</p>
        <div className="home-quick-actions">
          <Link to="/records" className="btn btn-primary">Go to My Records</Link>
          <Link to="/records/add" className="btn btn-secondary">Connect to new provider</Link>
        </div>
      </div>

      <div className="container home-container">
        <div className="card home-section">
          <h2>Get started</h2>

          <div className="step-text">
            <strong>Choose how AI gets your records</strong>
            <div className="transfer-options">
                <section className="transfer-card">
                  <div className="transfer-title">AI Connector</div>
                  <p>
                    Does not contain records. Install this small skill first, then your AI agent creates a secure link
                    and you choose what to share.
                  </p>

                  <div className="transfer-subtitle">Claude.ai web app</div>
                  <div className="transfer-actions">
                    <a className="btn btn-primary" href="/skill.zip" download="health-record-assistant.zip">
                      Download AI Connector
                    </a>
                    <a className="btn btn-secondary" href={CLAUDE_SKILLS_URL} target="_blank" rel="noopener">
                      Open Claude Skills
                    </a>
                  </div>
                  <ol className="transfer-steps">
                    <li>In Claude.ai, go to <strong>Customize → Skills</strong>.</li>
                    <li>Click the plus button and choose <strong>Upload a skill</strong>.</li>
                    <li>Select the downloaded <code>health-record-assistant.zip</code>.</li>
                    <li>Start a new Claude chat and paste this:</li>
                  </ol>
                  <div
                    className="copy-box"
                    onClick={() => handleCopy('claude-web', CLAUDE_WEB_MESSAGE)}
                  >
                    {CLAUDE_WEB_MESSAGE}
                  </div>
                  <button
                    className="copy-button-inline"
                    onClick={() => handleCopy('claude-web', CLAUDE_WEB_MESSAGE)}
                  >
                    {copiedTarget === 'claude-web' ? 'Copied' : 'Copy chat prompt'}
                  </button>

                  <div className="transfer-subtitle">CLI agents</div>
                  <p>
                    Use the same AI Connector with Claude Code, Codex CLI, or another local terminal agent.
                  </p>
                  <div className="transfer-actions">
                    <a className="btn btn-primary" href="/skill.zip" download="health-record-assistant.zip">
                      Download AI Connector
                    </a>
                  </div>
                  <p className="transfer-copy-intro">
                    After the download finishes, paste this into your CLI agent:
                  </p>
                  <div className="copy-box" onClick={() => handleCopy('cli', CLI_MESSAGE)}>
                    {CLI_MESSAGE}
                  </div>
                  <button
                    className="copy-button-inline"
                    onClick={() => handleCopy('cli', CLI_MESSAGE)}
                  >
                    {copiedTarget === 'cli' ? 'Copied' : 'Copy CLI prompt'}
                  </button>
                  <button className="help-toggle" style={{ marginTop: 10 }} onClick={() => setShowCliDirect(!showCliDirect)}>
                    {showCliDirect ? '▾' : '▸'} Direct-download prompt for agents with web access
                  </button>
                  {showCliDirect && (
                    <div className="help-detail">
                      <p>
                        Some CLI agents can download directly from <code>{BASE_DOMAIN}</code> without a manual file step.
                      </p>
                      <div className="copy-box" onClick={() => handleCopy('cli-web', CLI_WEB_MESSAGE)}>
                        {CLI_WEB_MESSAGE}
                      </div>
                      <button
                        className="copy-button-inline"
                        onClick={() => handleCopy('cli-web', CLI_WEB_MESSAGE)}
                      >
                        {copiedTarget === 'cli-web' ? 'Copied' : 'Copy direct-download prompt'}
                      </button>
                    </div>
                  )}

                  <p className="transfer-next-step">
                    <strong>Then:</strong> the AI will send you a link. Click it, choose which records to share,
                    and they are encrypted end-to-end before sending.
                  </p>
                </section>

                <section className="transfer-card">
                  <div className="transfer-title">Health Records Bundle</div>
                  <p>
                    Contains selected records. Use this when you want to collect records in this browser first,
                    then hand one zip file to Claude.ai, Claude Code, Codex CLI, or another AI tool.
                  </p>
                  <div className="transfer-actions">
                    <Link className="btn btn-primary" to="/records">
                      Go to My Records
                    </Link>
                    <Link className="btn btn-secondary" to="/records/add">
                      Collect records
                    </Link>
                  </div>
                  <ol className="transfer-steps">
                    <li>Connect one or more providers.</li>
                    <li>Select the records you want to include.</li>
                    <li>Download the <strong>Health Records Bundle</strong>.</li>
                    <li>Upload or point your AI tool at that zip file.</li>
                  </ol>
                  <p className="transfer-next-step">
                    This bundle includes health data, so store and share it like a medical record export.
                  </p>
                </section>
            </div>
          </div>
        </div>

      </div>

    </div>
  );
}
