import fs from 'node:fs'
import path from 'node:path'

const outHtmlPath = path.resolve('SmartEdu_Mini_Project_Report.html')

const svgSystemArchitecture = `
<svg viewBox="0 0 860 440" xmlns="http://www.w3.org/2000/svg" class="diagram-svg">
  <defs>
    <marker id="arrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#1e3a8a"/>
    </marker>
  </defs>
  <rect x="10" y="10" width="840" height="420" rx="12" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.5"/>
  <text x="430" y="36" text-anchor="middle" font-size="14" font-weight="700" fill="#0f172a">SmartEdu — Three-Tier Full-Stack System Architecture</text>

  <rect x="30" y="55" width="800" height="105" rx="8" fill="#eff6ff" stroke="#3b82f6" stroke-width="1.5"/>
  <text x="45" y="75" font-size="12" font-weight="700" fill="#1d4ed8">TIER 1: CLIENT PRESENTATION LAYER (Vercel Edge CDN — React 19 + TypeScript + Vite 8)</text>
  <rect x="50" y="88" width="170" height="58" rx="6" fill="#ffffff" stroke="#60a5fa"/>
  <text x="135" y="110" text-anchor="middle" font-size="11" font-weight="600" fill="#0f172a">Role Dashboards</text>
  <text x="135" y="128" text-anchor="middle" font-size="10" fill="#475569">HOD / Admin / Faculty</text>

  <rect x="240" y="88" width="180" height="58" rx="6" fill="#ffffff" stroke="#60a5fa"/>
  <text x="330" y="110" text-anchor="middle" font-size="11" font-weight="600" fill="#0f172a">Academic &amp; Risk Engines</text>
  <text x="330" y="128" text-anchor="middle" font-size="10" fill="#475569">academicCalc.ts &amp; riskEngine.ts</text>

  <rect x="440" y="88" width="180" height="58" rx="6" fill="#ffffff" stroke="#60a5fa"/>
  <text x="530" y="110" text-anchor="middle" font-size="11" font-weight="600" fill="#0f172a">Analytics &amp; Charts</text>
  <text x="530" y="128" text-anchor="middle" font-size="10" fill="#475569">Recharts + Tailwind + Lucide</text>

  <rect x="640" y="88" width="170" height="58" rx="6" fill="#ffffff" stroke="#60a5fa"/>
  <text x="725" y="110" text-anchor="middle" font-size="11" font-weight="600" fill="#0f172a">Export Subsystems</text>
  <text x="725" y="128" text-anchor="middle" font-size="10" fill="#475569">jsPDF + AutoTable + XLSX</text>

  <line x1="250" y1="160" x2="250" y2="195" stroke="#1e3a8a" stroke-width="2" marker-end="url(#arrow)"/>
  <line x1="610" y1="160" x2="610" y2="195" stroke="#1e3a8a" stroke-width="2" marker-end="url(#arrow)"/>
  <text x="260" y="182" font-size="10" fill="#1e3a8a">HTTPS / JWT Bearer</text>
  <text x="620" y="182" font-size="10" fill="#1e3a8a">Supabase JS SDK</text>

  <rect x="30" y="198" width="800" height="100" rx="8" fill="#ecfdf5" stroke="#10b981" stroke-width="1.5"/>
  <text x="45" y="218" font-size="12" font-weight="700" fill="#047857">TIER 2: SUPABASE AUTHENTICATION, API GATEWAY &amp; EDGE FUNCTIONS</text>
  <rect x="50" y="230" width="230" height="56" rx="6" fill="#ffffff" stroke="#34d399"/>
  <text x="165" y="252" text-anchor="middle" font-size="11" font-weight="600" fill="#0f172a">Supabase Auth (GoTrue)</text>
  <text x="165" y="270" text-anchor="middle" font-size="10" fill="#475569">Email/Password JWT + Sessions</text>

  <rect x="310" y="230" width="230" height="56" rx="6" fill="#ffffff" stroke="#34d399"/>
  <text x="425" y="252" text-anchor="middle" font-size="11" font-weight="600" fill="#0f172a">PostgREST API Gateway</text>
  <text x="425" y="270" text-anchor="middle" font-size="10" fill="#475569">Auto-generated REST + RLS Context</text>

  <rect x="570" y="230" width="240" height="56" rx="6" fill="#ffffff" stroke="#34d399"/>
  <text x="690" y="252" text-anchor="middle" font-size="11" font-weight="600" fill="#0f172a">Deno Edge Functions</text>
  <text x="690" y="270" text-anchor="middle" font-size="10" fill="#475569">create-faculty-account | send-assignment-email</text>

  <line x1="425" y1="298" x2="425" y2="332" stroke="#1e3a8a" stroke-width="2" marker-end="url(#arrow)"/>
  <line x1="690" y1="298" x2="690" y2="332" stroke="#1e3a8a" stroke-width="2" marker-end="url(#arrow)"/>

  <rect x="30" y="335" width="520" height="82" rx="8" fill="#fefce8" stroke="#eab308" stroke-width="1.5"/>
  <text x="45" y="355" font-size="12" font-weight="700" fill="#a16207">TIER 3: POSTGRESQL 17 DATABASE &amp; RLS</text>
  <text x="45" y="376" font-size="10.5" fill="#334155">• 19+ Normalized Tables (Migrations 0001–0012) • Row Level Security (RLS) Policies</text>
  <text x="45" y="395" font-size="10.5" fill="#334155">• Real vs Demo Partitioning (is_demo) • Immutable Audit Logs &amp; Triggers</text>

  <rect x="570" y="335" width="260" height="82" rx="8" fill="#fef2f2" stroke="#ef4444" stroke-width="1.5"/>
  <text x="585" y="355" font-size="12" font-weight="700" fill="#b91c1c">EXTERNAL MAIL SERVICE</text>
  <text x="585" y="376" font-size="10.5" fill="#334155">• Gmail SMTP (smtp.gmail.com:465)</text>
  <text x="585" y="395" font-size="10.5" fill="#334155">• Encrypted Supabase Edge Secrets</text>
</svg>
`

const svgRbacBlock = `
<svg viewBox="0 0 860 360" xmlns="http://www.w3.org/2000/svg" class="diagram-svg">
  <defs>
    <marker id="arrow2" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#0f172a"/>
    </marker>
  </defs>
  <rect x="10" y="10" width="840" height="340" rx="12" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.5"/>
  <text x="430" y="36" text-anchor="middle" font-size="14" font-weight="700" fill="#0f172a">Role-Based Access Control (RBAC) &amp; Database RLS Enforcement Flow</text>

  <rect x="35" y="65" width="160" height="60" rx="8" fill="#dbeafe" stroke="#2563eb" stroke-width="1.5"/>
  <text x="115" y="90" text-anchor="middle" font-size="12" font-weight="700" fill="#1e40af">HOD</text>
  <text x="115" y="108" text-anchor="middle" font-size="10" fill="#1e3a8a">Full Dept Control</text>

  <rect x="35" y="150" width="160" height="60" rx="8" fill="#e0e7ff" stroke="#4f46e5" stroke-width="1.5"/>
  <text x="115" y="175" text-anchor="middle" font-size="12" font-weight="700" fill="#3730a3">Admin</text>
  <text x="115" y="193" text-anchor="middle" font-size="10" fill="#312e81">Operations &amp; Records</text>

  <rect x="35" y="235" width="160" height="60" rx="8" fill="#dcfce7" stroke="#16a34a" stroke-width="1.5"/>
  <text x="115" y="260" text-anchor="middle" font-size="12" font-weight="700" fill="#166534">Faculty</text>
  <text x="115" y="278" text-anchor="middle" font-size="10" fill="#14532d">Assigned Classes Only</text>

  <line x1="195" y1="95" x2="265" y2="165" stroke="#0f172a" stroke-width="1.6" marker-end="url(#arrow2)"/>
  <line x1="195" y1="180" x2="265" y2="180" stroke="#0f172a" stroke-width="1.6" marker-end="url(#arrow2)"/>
  <line x1="195" y1="265" x2="265" y2="195" stroke="#0f172a" stroke-width="1.6" marker-end="url(#arrow2)"/>

  <rect x="270" y="120" width="190" height="120" rx="8" fill="#ffffff" stroke="#475569" stroke-width="1.5"/>
  <text x="365" y="148" text-anchor="middle" font-size="12" font-weight="700" fill="#0f172a">AuthContext +</text>
  <text x="365" y="165" text-anchor="middle" font-size="12" font-weight="700" fill="#0f172a">ProtectedRoute</text>
  <text x="365" y="190" text-anchor="middle" font-size="10" fill="#475569">1. Verifies JWT Session</text>
  <text x="365" y="206" text-anchor="middle" font-size="10" fill="#475569">2. Fetches public.profiles</text>
  <text x="365" y="222" text-anchor="middle" font-size="10" fill="#475569">3. Redirects or Denies</text>

  <line x1="460" y1="180" x2="525" y2="180" stroke="#0f172a" stroke-width="1.8" marker-end="url(#arrow2)"/>

  <rect x="530" y="70" width="295" height="225" rx="8" fill="#fff7ed" stroke="#ea580c" stroke-width="1.5"/>
  <text x="677" y="96" text-anchor="middle" font-size="12" font-weight="700" fill="#9a3412">PostgreSQL Row Level Security (RLS)</text>
  <rect x="548" y="112" width="260" height="44" rx="5" fill="#ffffff" stroke="#fdba74"/>
  <text x="678" y="131" text-anchor="middle" font-size="10.5" font-weight="600" fill="#0f172a">get_user_role() via auth.uid()</text>
  <text x="678" y="147" text-anchor="middle" font-size="9.5" fill="#475569">Prevents self-role escalation in profiles</text>

  <rect x="548" y="168" width="260" height="48" rx="5" fill="#ffffff" stroke="#fdba74"/>
  <text x="678" y="187" text-anchor="middle" font-size="10.5" font-weight="600" fill="#0f172a">Faculty Assignment Scope Check</text>
  <text x="678" y="203" text-anchor="middle" font-size="9.5" fill="#475569">EXISTS in faculty_assignments for subject/section</text>

  <rect x="548" y="228" width="260" height="50" rx="5" fill="#ffffff" stroke="#fdba74"/>
  <text x="678" y="247" text-anchor="middle" font-size="10.5" font-weight="600" fill="#0f172a">HOD-Only Approval &amp; Audit Gate</text>
  <text x="678" y="263" text-anchor="middle" font-size="9.5" fill="#475569">Approvals, Grading Config, Audit Logs, Email History</text>
</svg>
`

const svgDfdLevel0 = `
<svg viewBox="0 0 860 300" xmlns="http://www.w3.org/2000/svg" class="diagram-svg">
  <defs>
    <marker id="arrow3" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#1e293b"/>
    </marker>
  </defs>
  <rect x="10" y="10" width="840" height="280" rx="12" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.5"/>
  <text x="430" y="34" text-anchor="middle" font-size="14" font-weight="700" fill="#0f172a">Data Flow Diagram (Level 0 — Context Diagram)</text>

  <rect x="40" y="110" width="140" height="75" rx="6" fill="#dbeafe" stroke="#2563eb" stroke-width="1.5"/>
  <text x="110" y="142" text-anchor="middle" font-size="12" font-weight="700" fill="#1e3a8a">HOD</text>
  <text x="110" y="160" text-anchor="middle" font-size="10" fill="#334155">External Entity</text>

  <rect x="680" y="65" width="140" height="70" rx="6" fill="#dcfce7" stroke="#16a34a" stroke-width="1.5"/>
  <text x="750" y="95" text-anchor="middle" font-size="12" font-weight="700" fill="#166534">Faculty</text>
  <text x="750" y="113" text-anchor="middle" font-size="10" fill="#334155">External Entity</text>

  <rect x="680" y="175" width="140" height="70" rx="6" fill="#e0e7ff" stroke="#4f46e5" stroke-width="1.5"/>
  <text x="750" y="205" text-anchor="middle" font-size="12" font-weight="700" fill="#3730a3">Admin</text>
  <text x="750" y="223" text-anchor="middle" font-size="10" fill="#334155">External Entity</text>

  <circle cx="430" cy="155" r="82" fill="#ffffff" stroke="#0f172a" stroke-width="2"/>
  <text x="430" y="140" text-anchor="middle" font-size="13" font-weight="700" fill="#0f172a">0.0</text>
  <text x="430" y="158" text-anchor="middle" font-size="12" font-weight="700" fill="#0f172a">SmartEdu</text>
  <text x="430" y="176" text-anchor="middle" font-size="10" fill="#475569">Academic Analytics</text>
  <text x="430" y="191" text-anchor="middle" font-size="10" fill="#475569">&amp; Risk System</text>

  <line x1="180" y1="132" x2="348" y2="140" stroke="#1e293b" stroke-width="1.5" marker-end="url(#arrow3)"/>
  <text x="262" y="126" text-anchor="middle" font-size="9.5" fill="#0f172a">Assignments, Approvals, Config</text>

  <line x1="348" y1="168" x2="180" y2="162" stroke="#1e293b" stroke-width="1.5" marker-end="url(#arrow3)"/>
  <text x="262" y="182" text-anchor="middle" font-size="9.5" fill="#0f172a">Dept Analytics, Reports, Audits</text>

  <line x1="680" y1="90" x2="508" y2="130" stroke="#1e293b" stroke-width="1.5" marker-end="url(#arrow3)"/>
  <text x="600" y="98" text-anchor="middle" font-size="9.5" fill="#0f172a">Marks, Attendance, Interventions</text>

  <line x1="510" y1="150" x2="680" y2="118" stroke="#1e293b" stroke-width="1.5" marker-end="url(#arrow3)"/>
  <text x="605" y="152" text-anchor="middle" font-size="9.5" fill="#0f172a">Class Lists, Emails, Alerts</text>

  <line x1="680" y1="205" x2="508" y2="178" stroke="#1e293b" stroke-width="1.5" marker-end="url(#arrow3)"/>
  <text x="600" y="212" text-anchor="middle" font-size="9.5" fill="#0f172a">Student/Subject CSV Imports</text>
</svg>
`

const svgDfdLevel1 = `
<svg viewBox="0 0 860 360" xmlns="http://www.w3.org/2000/svg" class="diagram-svg">
  <defs>
    <marker id="arrow4" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#1e293b"/>
    </marker>
  </defs>
  <rect x="10" y="10" width="840" height="340" rx="12" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.5"/>
  <text x="430" y="34" text-anchor="middle" font-size="14" font-weight="700" fill="#0f172a">Data Flow Diagram (Level 1 — Academic Evaluation &amp; Risk Lifecycle)</text>

  <rect x="35" y="65" width="155" height="65" rx="8" fill="#ffffff" stroke="#2563eb" stroke-width="1.5"/>
  <text x="112" y="90" text-anchor="middle" font-size="11" font-weight="700" fill="#1e40af">1.0 Marks &amp;</text>
  <text x="112" y="106" text-anchor="middle" font-size="11" font-weight="700" fill="#1e40af">Attendance Entry</text>
  <text x="112" y="121" text-anchor="middle" font-size="9.5" fill="#475569">Draft / CSV / Manual</text>

  <rect x="245" y="65" width="155" height="65" rx="8" fill="#ffffff" stroke="#7c3aed" stroke-width="1.5"/>
  <text x="322" y="90" text-anchor="middle" font-size="11" font-weight="700" fill="#5b21b6">2.0 Submission &amp;</text>
  <text x="322" y="106" text-anchor="middle" font-size="11" font-weight="700" fill="#5b21b6">HOD Approval</text>
  <text x="322" y="121" text-anchor="middle" font-size="9.5" fill="#475569">Approve / Reject + Remarks</text>

  <rect x="455" y="65" width="165" height="65" rx="8" fill="#ffffff" stroke="#059669" stroke-width="1.5"/>
  <text x="537" y="90" text-anchor="middle" font-size="11" font-weight="700" fill="#065f46">3.0 SGPA, CGPA</text>
  <text x="537" y="106" text-anchor="middle" font-size="11" font-weight="700" fill="#065f46">&amp; Backlog Calc</text>
  <text x="537" y="121" text-anchor="middle" font-size="9.5" fill="#475569">Verified Grading Config</text>

  <rect x="670" y="65" width="155" height="65" rx="8" fill="#ffffff" stroke="#dc2626" stroke-width="1.5"/>
  <text x="747" y="90" text-anchor="middle" font-size="11" font-weight="700" fill="#991b1b">4.0 Risk Engine</text>
  <text x="747" y="106" text-anchor="middle" font-size="11" font-weight="700" fill="#991b1b">&amp; Categorization</text>
  <text x="747" y="121" text-anchor="middle" font-size="9.5" fill="#475569">Low / Medium / High Risk</text>

  <line x1="190" y1="97" x2="245" y2="97" stroke="#1e293b" stroke-width="1.6" marker-end="url(#arrow4)"/>
  <line x1="400" y1="97" x2="455" y2="97" stroke="#1e293b" stroke-width="1.6" marker-end="url(#arrow4)"/>
  <line x1="620" y1="97" x2="670" y2="97" stroke="#1e293b" stroke-width="1.6" marker-end="url(#arrow4)"/>

  <rect x="65" y="185" width="210" height="44" rx="4" fill="#fef9c3" stroke="#ca8a04"/>
  <text x="170" y="204" text-anchor="middle" font-size="10.5" font-weight="700" fill="#854d0e">D1: student_subject_records</text>
  <text x="170" y="220" text-anchor="middle" font-size="9.5" fill="#713f12">D2: academic_submissions</text>

  <rect x="330" y="185" width="210" height="44" rx="4" fill="#fef9c3" stroke="#ca8a04"/>
  <text x="435" y="204" text-anchor="middle" font-size="10.5" font-weight="700" fill="#854d0e">D3: student_academic_records</text>
  <text x="435" y="220" text-anchor="middle" font-size="9.5" fill="#713f12">D4: backlogs &amp; grading_configs</text>

  <rect x="595" y="185" width="215" height="44" rx="4" fill="#fef9c3" stroke="#ca8a04"/>
  <text x="702" y="204" text-anchor="middle" font-size="10.5" font-weight="700" fill="#854d0e">D5: performance_predictions</text>
  <text x="702" y="220" text-anchor="middle" font-size="9.5" fill="#713f12">D6: faculty_interventions</text>

  <line x1="112" y1="130" x2="112" y2="185" stroke="#475569" stroke-width="1.3" marker-end="url(#arrow4)"/>
  <line x1="322" y1="130" x2="250" y2="185" stroke="#475569" stroke-width="1.3" marker-end="url(#arrow4)"/>
  <line x1="537" y1="130" x2="465" y2="185" stroke="#475569" stroke-width="1.3" marker-end="url(#arrow4)"/>
  <line x1="747" y1="130" x2="720" y2="185" stroke="#475569" stroke-width="1.3" marker-end="url(#arrow4)"/>

  <rect x="170" y="265" width="230" height="60" rx="8" fill="#ffffff" stroke="#0284c7" stroke-width="1.5"/>
  <text x="285" y="290" text-anchor="middle" font-size="11" font-weight="700" fill="#0369a1">5.0 Analytics &amp; Exports</text>
  <text x="285" y="308" text-anchor="middle" font-size="9.5" fill="#475569">Recharts, PDF, CSV, Excel Reports</text>

  <rect x="460" y="265" width="250" height="60" rx="8" fill="#ffffff" stroke="#0d9488" stroke-width="1.5"/>
  <text x="585" y="290" text-anchor="middle" font-size="11" font-weight="700" fill="#0f766e">6.0 Faculty Interventions &amp; Alerts</text>
  <text x="585" y="308" text-anchor="middle" font-size="9.5" fill="#475569">Counselling, Follow-ups, Notifications</text>

  <line x1="435" y1="229" x2="310" y2="265" stroke="#1e293b" stroke-width="1.4" marker-end="url(#arrow4)"/>
  <line x1="702" y1="229" x2="600" y2="265" stroke="#1e293b" stroke-width="1.4" marker-end="url(#arrow4)"/>
</svg>
`

const svgEmailWorkflow = `
<svg viewBox="0 0 860 310" xmlns="http://www.w3.org/2000/svg" class="diagram-svg">
  <defs>
    <marker id="arrow5" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#1e3a8a"/>
    </marker>
  </defs>
  <rect x="10" y="10" width="840" height="290" rx="12" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.5"/>
  <text x="430" y="34" text-anchor="middle" font-size="14" font-weight="700" fill="#0f172a">Faculty Subject Assignment &amp; Real Email Delivery Pipeline</text>

  <rect x="28" y="65" width="145" height="70" rx="8" fill="#dbeafe" stroke="#2563eb"/>
  <text x="100" y="92" text-anchor="middle" font-size="11" font-weight="700" fill="#1e3a8a">1. HOD Assigns</text>
  <text x="100" y="109" text-anchor="middle" font-size="10" fill="#334155">Subject + Sem + Sec</text>
  <text x="100" y="123" text-anchor="middle" font-size="9.5" fill="#475569">Duplicate Check</text>

  <rect x="195" y="65" width="150" height="70" rx="8" fill="#fef9c3" stroke="#ca8a04"/>
  <text x="270" y="92" text-anchor="middle" font-size="11" font-weight="700" fill="#854d0e">2. DB Persist</text>
  <text x="270" y="109" text-anchor="middle" font-size="10" fill="#334155">faculty_assignments</text>
  <text x="270" y="123" text-anchor="middle" font-size="9.5" fill="#475569">+ Pending Email Row</text>

  <rect x="368" y="65" width="160" height="70" rx="8" fill="#dcfce7" stroke="#16a34a"/>
  <text x="448" y="92" text-anchor="middle" font-size="11" font-weight="700" fill="#166534">3. Edge Function</text>
  <text x="448" y="109" text-anchor="middle" font-size="10" fill="#334155">send-assignment-email</text>
  <text x="448" y="123" text-anchor="middle" font-size="9.5" fill="#475569">JWT + HOD Role Check</text>

  <rect x="550" y="65" width="135" height="70" rx="8" fill="#fee2e2" stroke="#dc2626"/>
  <text x="617" y="92" text-anchor="middle" font-size="11" font-weight="700" fill="#991b1b">4. Gmail SMTP</text>
  <text x="617" y="109" text-anchor="middle" font-size="10" fill="#334155">Port 465 TLS</text>
  <text x="617" y="123" text-anchor="middle" font-size="9.5" fill="#475569">Server Secrets</text>

  <rect x="705" y="65" width="130" height="70" rx="8" fill="#e0e7ff" stroke="#4f46e5"/>
  <text x="770" y="92" text-anchor="middle" font-size="11" font-weight="700" fill="#3730a3">5. Faculty Inbox</text>
  <text x="770" y="109" text-anchor="middle" font-size="10" fill="#334155">Actual Email +</text>
  <text x="770" y="123" text-anchor="middle" font-size="9.5" fill="#475569">In-App Bell Alert</text>

  <line x1="173" y1="100" x2="195" y2="100" stroke="#1e3a8a" stroke-width="1.8" marker-end="url(#arrow5)"/>
  <line x1="345" y1="100" x2="368" y2="100" stroke="#1e3a8a" stroke-width="1.8" marker-end="url(#arrow5)"/>
  <line x1="528" y1="100" x2="550" y2="100" stroke="#1e3a8a" stroke-width="1.8" marker-end="url(#arrow5)"/>
  <line x1="685" y1="100" x2="705" y2="100" stroke="#1e3a8a" stroke-width="1.8" marker-end="url(#arrow5)"/>

  <rect x="195" y="180" width="490" height="90" rx="8" fill="#ffffff" stroke="#64748b" stroke-dasharray="5,3"/>
  <text x="440" y="205" text-anchor="middle" font-size="11.5" font-weight="700" fill="#0f172a">Idempotency, Status Tracking &amp; Retry Mechanism</text>
  <text x="440" y="226" text-anchor="middle" font-size="10" fill="#334155">• Unique idempotency_key prevents duplicate sends on page refresh.</text>
  <text x="440" y="243" text-anchor="middle" font-size="10" fill="#334155">• Status transitions: Pending → Processing → Sent (or Failed with failure_reason).</text>
  <text x="440" y="260" text-anchor="middle" font-size="10" fill="#334155">• HOD Email History page supports manual Retry without altering the saved assignment.</text>
</svg>
`

const svgRiskEngine = `
<svg viewBox="0 0 860 330" xmlns="http://www.w3.org/2000/svg" class="diagram-svg">
  <defs>
    <marker id="arrow6" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#0f172a"/>
    </marker>
  </defs>
  <rect x="10" y="10" width="840" height="310" rx="12" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.5"/>
  <text x="430" y="34" text-anchor="middle" font-size="14" font-weight="700" fill="#0f172a">Explainable Academic Risk Prediction &amp; Categorization Engine (riskEngine.ts)</text>

  <rect x="30" y="65" width="180" height="215" rx="8" fill="#eff6ff" stroke="#3b82f6"/>
  <text x="120" y="88" text-anchor="middle" font-size="11.5" font-weight="700" fill="#1d4ed8">Approved Inputs Only</text>
  <text x="45" y="114" font-size="10" fill="#1e293b">• Attendance %</text>
  <text x="45" y="136" font-size="10" fill="#1e293b">• Active Backlogs</text>
  <text x="45" y="158" font-size="10" fill="#1e293b">• Current &amp; Prev SGPA</text>
  <text x="45" y="180" font-size="10" fill="#1e293b">• Cumulative CGPA</text>
  <text x="45" y="202" font-size="10" fill="#1e293b">• Avg Internal Marks %</text>
  <text x="45" y="224" font-size="10" fill="#1e293b">• Avg Assignment %</text>
  <text x="45" y="254" font-size="9.5" font-weight="600" fill="#0369a1">Null values ignored (not 0)</text>

  <line x1="210" y1="172" x2="248" y2="172" stroke="#0f172a" stroke-width="1.8" marker-end="url(#arrow6)"/>

  <rect x="252" y="65" width="320" height="215" rx="8" fill="#ffffff" stroke="#475569" stroke-width="1.5"/>
  <text x="412" y="88" text-anchor="middle" font-size="11.5" font-weight="700" fill="#0f172a">Configurable Rule Weights (0–100 Score)</text>
  <text x="266" y="114" font-size="10" fill="#334155">1. Attendance &lt; 65% (+30) | &lt; 75% (+18)</text>
  <text x="266" y="138" font-size="10" fill="#334155">2. Backlogs ≥ 3 (+30) | 1–2 (+15 each)</text>
  <text x="266" y="162" font-size="10" fill="#334155">3. Effective GPA &lt; 6.0 (+20)</text>
  <text x="266" y="186" font-size="10" fill="#334155">4. SGPA Drop ≥ 0.75 (+15)</text>
  <text x="266" y="210" font-size="10" fill="#334155">5. Internal &lt; 50% (+12) | Assignment &lt; 50% (+8)</text>
  <text x="266" y="242" font-size="9.5" font-weight="600" fill="#7c2d12">Thresholds stored in DB &amp; editable by HOD</text>
  <text x="266" y="260" font-size="9.5" fill="#475569">Outputs boundedScore = min(100, max(0, score))</text>

  <line x1="572" y1="172" x2="610" y2="172" stroke="#0f172a" stroke-width="1.8" marker-end="url(#arrow6)"/>

  <rect x="614" y="65" width="215" height="215" rx="8" fill="#fef2f2" stroke="#ef4444"/>
  <text x="721" y="88" text-anchor="middle" font-size="11.5" font-weight="700" fill="#b91c1c">Explainable Outputs</text>
  <text x="628" y="114" font-size="10.5" font-weight="700" fill="#0f172a">Risk Level:</text>
  <text x="628" y="132" font-size="10" fill="#b91c1c">• High Risk (Score ≥ 60)</text>
  <text x="628" y="148" font-size="10" fill="#b45309">• Medium Risk (30–59)</text>
  <text x="628" y="164" font-size="10" fill="#15803d">• Low Risk (&lt; 30)</text>
  <text x="628" y="192" font-size="10.5" font-weight="700" fill="#0f172a">Performance Category:</text>
  <text x="628" y="210" font-size="9.5" fill="#334155">Excellent | Good | Average | At Risk</text>
  <text x="628" y="226" font-size="9.5" fill="#334155">or Insufficient Academic Data</text>
  <text x="628" y="252" font-size="9.5" font-weight="600" fill="#1e40af">+ Human-readable reasons[]</text>
  <text x="628" y="267" font-size="9.5" font-weight="600" fill="#1e40af">+ Recommended intervention</text>
</svg>
`

const svgDemoIsolation = `
<svg viewBox="0 0 860 260" xmlns="http://www.w3.org/2000/svg" class="diagram-svg">
  <defs>
    <marker id="arrow7" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#0f172a"/>
    </marker>
  </defs>
  <rect x="10" y="10" width="840" height="240" rx="12" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.5"/>
  <text x="430" y="34" text-anchor="middle" font-size="14" font-weight="700" fill="#0f172a">Strict Real vs. Demo Data Isolation Architecture</text>

  <rect x="40" y="65" width="220" height="150" rx="8" fill="#ffffff" stroke="#334155" stroke-width="1.5"/>
  <text x="150" y="92" text-anchor="middle" font-size="12" font-weight="700" fill="#0f172a">UI Data Mode Toggle</text>
  <rect x="60" y="108" width="180" height="36" rx="6" fill="#dcfce7" stroke="#16a34a"/>
  <text x="150" y="130" text-anchor="middle" font-size="11" font-weight="700" fill="#166534">Real Data (Default)</text>
  <rect x="60" y="156" width="180" height="36" rx="6" fill="#fef3c7" stroke="#d97706"/>
  <text x="150" y="178" text-anchor="middle" font-size="11" font-weight="700" fill="#92400e">Demo Data (DEMO Badge)</text>

  <line x1="260" y1="126" x2="345" y2="105" stroke="#16a34a" stroke-width="2" marker-end="url(#arrow7)"/>
  <line x1="260" y1="174" x2="345" y2="190" stroke="#d97706" stroke-width="2" marker-end="url(#arrow7)"/>

  <rect x="350" y="65" width="470" height="70" rx="8" fill="#ecfdf5" stroke="#10b981"/>
  <text x="585" y="90" text-anchor="middle" font-size="11.5" font-weight="700" fill="#047857">Official Academic Partition (is_demo = false)</text>
  <text x="585" y="110" text-anchor="middle" font-size="10" fill="#334155">150 Verified RYMEC Students • Faculty Marks • Official PDF/CSV Exports</text>

  <rect x="350" y="150" width="470" height="70" rx="8" fill="#fffbeb" stroke="#f59e0b"/>
  <text x="585" y="175" text-anchor="middle" font-size="11.5" font-weight="700" fill="#b45309">Synthetic Demo Partition (is_demo = true, demo_batch_id)</text>
  <text x="585" y="195" text-anchor="middle" font-size="10" fill="#334155">Sem 1–4 Demo Records • Safe Batch Delete • Labeled "DEMO DATA (SYNTHETIC)"</text>
</svg>
`

const svgApprovalStateMachine = `
<svg viewBox="0 0 860 250" xmlns="http://www.w3.org/2000/svg" class="diagram-svg">
  <defs>
    <marker id="arrow8" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#1e293b"/>
    </marker>
  </defs>
  <rect x="10" y="10" width="840" height="230" rx="12" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.5"/>
  <text x="430" y="34" text-anchor="middle" font-size="14" font-weight="700" fill="#0f172a">Academic Marks Submission &amp; HOD Approval State Machine</text>

  <rect x="45" y="95" width="150" height="60" rx="8" fill="#e2e8f0" stroke="#475569" stroke-width="1.5"/>
  <text x="120" y="122" text-anchor="middle" font-size="12" font-weight="700" fill="#0f172a">Draft</text>
  <text x="120" y="140" text-anchor="middle" font-size="9.5" fill="#334155">Faculty Edits / CSV</text>

  <rect x="275" y="95" width="160" height="60" rx="8" fill="#dbeafe" stroke="#2563eb" stroke-width="1.5"/>
  <text x="355" y="122" text-anchor="middle" font-size="12" font-weight="700" fill="#1e40af">Submitted</text>
  <text x="355" y="140" text-anchor="middle" font-size="9.5" fill="#1e3a8a">Queued for HOD Review</text>

  <rect x="545" y="55" width="245" height="58" rx="8" fill="#dcfce7" stroke="#16a34a" stroke-width="1.5"/>
  <text x="667" y="80" text-anchor="middle" font-size="12" font-weight="700" fill="#166534">Approved (Locked)</text>
  <text x="667" y="98" text-anchor="middle" font-size="9.5" fill="#14532d">Updates SGPA/CGPA, Analytics &amp; Risk</text>

  <rect x="545" y="145" width="245" height="58" rx="8" fill="#fee2e2" stroke="#dc2626" stroke-width="1.5"/>
  <text x="667" y="170" text-anchor="middle" font-size="12" font-weight="700" fill="#991b1b">Rejected (With Remarks)</text>
  <text x="667" y="188" text-anchor="middle" font-size="9.5" fill="#7f1d1d">Returned to Faculty for Correction</text>

  <line x1="195" y1="125" x2="275" y2="125" stroke="#1e293b" stroke-width="1.8" marker-end="url(#arrow8)"/>
  <text x="235" y="116" text-anchor="middle" font-size="9" fill="#0f172a">Submit</text>

  <line x1="435" y1="112" x2="545" y2="85" stroke="#16a34a" stroke-width="1.8" marker-end="url(#arrow8)"/>
  <text x="488" y="88" text-anchor="middle" font-size="9" fill="#166534">HOD Approve</text>

  <line x1="435" y1="138" x2="545" y2="170" stroke="#dc2626" stroke-width="1.8" marker-end="url(#arrow8)"/>
  <text x="488" y="166" text-anchor="middle" font-size="9" fill="#991b1b">HOD Reject</text>

  <path d="M 545 188 Q 300 220 120 155" fill="none" stroke="#64748b" stroke-width="1.4" stroke-dasharray="4,3" marker-end="url(#arrow8)"/>
  <text x="320" y="212" text-anchor="middle" font-size="9" fill="#475569">Faculty Corrects &amp; Resubmits</text>
</svg>
`

const svgFrontendHierarchy = `
<svg viewBox="0 0 860 280" xmlns="http://www.w3.org/2000/svg" class="diagram-svg">
  <rect x="10" y="10" width="840" height="260" rx="12" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.5"/>
  <text x="430" y="34" text-anchor="middle" font-size="14" font-weight="700" fill="#0f172a">Frontend Component &amp; Provider Hierarchy (src/App.tsx)</text>

  <rect x="290" y="52" width="280" height="40" rx="6" fill="#1e3a8a"/>
  <text x="430" y="76" text-anchor="middle" font-size="11.5" font-weight="700" fill="#ffffff">ThemeProvider → AuthProvider → BrowserRouter</text>

  <rect x="90" y="118" width="200" height="44" rx="6" fill="#ffffff" stroke="#2563eb"/>
  <text x="190" y="138" text-anchor="middle" font-size="11" font-weight="700" fill="#1e40af">Public Routes</text>
  <text x="190" y="153" text-anchor="middle" font-size="9.5" fill="#475569">/login, /forgot-password</text>

  <rect x="330" y="118" width="440" height="44" rx="6" fill="#ffffff" stroke="#059669"/>
  <text x="550" y="138" text-anchor="middle" font-size="11" font-weight="700" fill="#065f46">ProtectedRoute + DashboardLayout (Sidebar + Topbar)</text>
  <text x="550" y="153" text-anchor="middle" font-size="9.5" fill="#475569">Session Guard + Role Verification + Notification Bell + Theme Toggle</text>

  <rect x="330" y="185" width="135" height="65" rx="6" fill="#dbeafe" stroke="#3b82f6"/>
  <text x="397" y="208" text-anchor="middle" font-size="10.5" font-weight="700" fill="#1e3a8a">HOD Pages</text>
  <text x="397" y="224" text-anchor="middle" font-size="9" fill="#334155">Grading, Approvals,</text>
  <text x="397" y="237" text-anchor="middle" font-size="9" fill="#334155">Email History, Audits</text>

  <rect x="482" y="185" width="135" height="65" rx="6" fill="#e0e7ff" stroke="#6366f1"/>
  <text x="549" y="208" text-anchor="middle" font-size="10.5" font-weight="700" fill="#3730a3">Admin Pages</text>
  <text x="549" y="224" text-anchor="middle" font-size="9" fill="#334155">Students, Faculty,</text>
  <text x="549" y="237" text-anchor="middle" font-size="9" fill="#334155">Subjects, Demo Data</text>

  <rect x="634" y="185" width="136" height="65" rx="6" fill="#dcfce7" stroke="#16a34a"/>
  <text x="702" y="208" text-anchor="middle" font-size="10.5" font-weight="700" fill="#166534">Faculty Pages</text>
  <text x="702" y="224" text-anchor="middle" font-size="9" fill="#334155">My Assignments, Entry,</text>
  <text x="702" y="237" text-anchor="middle" font-size="9" fill="#334155">Interventions, Risk</text>

  <line x1="360" y1="92" x2="190" y2="118" stroke="#475569" stroke-width="1.4"/>
  <line x1="500" y1="92" x2="550" y2="118" stroke="#475569" stroke-width="1.4"/>
  <line x1="430" y1="162" x2="397" y2="185" stroke="#475569" stroke-width="1.4"/>
  <line x1="550" y1="162" x2="549" y2="185" stroke="#475569" stroke-width="1.4"/>
  <line x1="670" y1="162" x2="702" y2="185" stroke="#475569" stroke-width="1.4"/>
</svg>
`

const svgErDiagram = `
<svg viewBox="0 0 860 390" xmlns="http://www.w3.org/2000/svg" class="diagram-svg">
  <rect x="10" y="10" width="840" height="370" rx="12" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.5"/>
  <text x="430" y="34" text-anchor="middle" font-size="14" font-weight="700" fill="#0f172a">Core Entity-Relationship (ER) Block Diagram</text>

  <rect x="30" y="55" width="175" height="90" rx="6" fill="#ffffff" stroke="#2563eb" stroke-width="1.5"/>
  <rect x="30" y="55" width="175" height="24" rx="6" fill="#2563eb"/>
  <text x="117" y="71" text-anchor="middle" font-size="11" font-weight="700" fill="#ffffff">profiles</text>
  <text x="40" y="94" font-size="9.5" fill="#0f172a">PK id (uuid = auth.uid)</text>
  <text x="40" y="110" font-size="9.5" fill="#334155">email, full_name, role</text>
  <text x="40" y="126" font-size="9.5" fill="#334155">is_active, department_id</text>

  <rect x="245" y="55" width="180" height="90" rx="6" fill="#ffffff" stroke="#2563eb" stroke-width="1.5"/>
  <rect x="245" y="55" width="180" height="24" rx="6" fill="#2563eb"/>
  <text x="335" y="71" text-anchor="middle" font-size="11" font-weight="700" fill="#ffffff">faculty</text>
  <text x="255" y="94" font-size="9.5" fill="#0f172a">PK id (uuid)</text>
  <text x="255" y="110" font-size="9.5" fill="#334155">FK profile_id → profiles</text>
  <text x="255" y="126" font-size="9.5" fill="#334155">faculty_code, designation</text>

  <rect x="465" y="55" width="185" height="90" rx="6" fill="#ffffff" stroke="#7c3aed" stroke-width="1.5"/>
  <rect x="465" y="55" width="185" height="24" rx="6" fill="#7c3aed"/>
  <text x="557" y="71" text-anchor="middle" font-size="11" font-weight="700" fill="#ffffff">faculty_assignments</text>
  <text x="475" y="94" font-size="9.5" fill="#0f172a">PK id (uuid)</text>
  <text x="475" y="110" font-size="9.5" fill="#334155">FK faculty_id, subject_id</text>
  <text x="475" y="126" font-size="9.5" fill="#334155">FK semester_id, section_id</text>

  <rect x="680" y="55" width="150" height="90" rx="6" fill="#ffffff" stroke="#7c3aed" stroke-width="1.5"/>
  <rect x="680" y="55" width="150" height="24" rx="6" fill="#7c3aed"/>
  <text x="755" y="71" text-anchor="middle" font-size="11" font-weight="700" fill="#ffffff">subjects</text>
  <text x="690" y="94" font-size="9.5" fill="#0f172a">PK id (uuid)</text>
  <text x="690" y="110" font-size="9.5" fill="#334155">subject_code, credits</text>
  <text x="690" y="126" font-size="9.5" fill="#334155">max_internal, max_ext</text>

  <rect x="30" y="175" width="185" height="95" rx="6" fill="#ffffff" stroke="#059669" stroke-width="1.5"/>
  <rect x="30" y="175" width="185" height="24" rx="6" fill="#059669"/>
  <text x="122" y="191" text-anchor="middle" font-size="11" font-weight="700" fill="#ffffff">students</text>
  <text x="40" y="214" font-size="9.5" fill="#0f172a">PK id (uuid), UK usn</text>
  <text x="40" y="230" font-size="9.5" fill="#334155">FK section_id, current_sem</text>
  <text x="40" y="246" font-size="9.5" fill="#334155">is_demo, demo_batch_id</text>

  <rect x="245" y="175" width="205" height="95" rx="6" fill="#ffffff" stroke="#059669" stroke-width="1.5"/>
  <rect x="245" y="175" width="205" height="24" rx="6" fill="#059669"/>
  <text x="347" y="191" text-anchor="middle" font-size="11" font-weight="700" fill="#ffffff">student_subject_records</text>
  <text x="255" y="214" font-size="9.5" fill="#0f172a">PK id (uuid)</text>
  <text x="255" y="230" font-size="9.5" fill="#334155">FK student_id, subject_id</text>
  <text x="255" y="246" font-size="9.5" fill="#334155">attendance, marks, is_approved</text>

  <rect x="475" y="175" width="185" height="95" rx="6" fill="#ffffff" stroke="#059669" stroke-width="1.5"/>
  <rect x="475" y="175" width="185" height="24" rx="6" fill="#059669"/>
  <text x="567" y="191" text-anchor="middle" font-size="11" font-weight="700" fill="#ffffff">academic_submissions</text>
  <text x="485" y="214" font-size="9.5" fill="#0f172a">PK id (uuid)</text>
  <text x="485" y="230" font-size="9.5" fill="#334155">FK assignment_id, faculty_id</text>
  <text x="485" y="246" font-size="9.5" fill="#334155">status (Draft/Submitted/Approved)</text>

  <rect x="680" y="175" width="150" height="95" rx="6" fill="#ffffff" stroke="#0284c7" stroke-width="1.5"/>
  <rect x="680" y="175" width="150" height="24" rx="6" fill="#0284c7"/>
  <text x="755" y="191" text-anchor="middle" font-size="11" font-weight="700" fill="#ffffff">grading_configs</text>
  <text x="690" y="214" font-size="9.5" fill="#0f172a">PK id (uuid)</text>
  <text x="690" y="230" font-size="9.5" fill="#334155">grade_scale (jsonb)</text>
  <text x="690" y="246" font-size="9.5" fill="#334155">pass_criteria, is_verified</text>

  <rect x="30" y="290" width="195" height="75" rx="6" fill="#ffffff" stroke="#dc2626" stroke-width="1.5"/>
  <rect x="30" y="290" width="195" height="24" rx="6" fill="#dc2626"/>
  <text x="127" y="306" text-anchor="middle" font-size="11" font-weight="700" fill="#ffffff">performance_predictions</text>
  <text x="40" y="328" font-size="9.5" fill="#334155">FK student_id, semester_id</text>
  <text x="40" y="344" font-size="9.5" fill="#334155">risk_level, risk_score, reasons</text>

  <rect x="245" y="290" width="195" height="75" rx="6" fill="#ffffff" stroke="#d97706" stroke-width="1.5"/>
  <rect x="245" y="290" width="195" height="24" rx="6" fill="#d97706"/>
  <text x="342" y="306" text-anchor="middle" font-size="11" font-weight="700" fill="#ffffff">faculty_interventions</text>
  <text x="255" y="328" font-size="9.5" fill="#334155">FK student_id, faculty_id</text>
  <text x="255" y="344" font-size="9.5" fill="#334155">type, status, follow_up_date</text>

  <rect x="460" y="290" width="185" height="75" rx="6" fill="#ffffff" stroke="#4f46e5" stroke-width="1.5"/>
  <rect x="460" y="290" width="185" height="24" rx="6" fill="#4f46e5"/>
  <text x="552" y="306" text-anchor="middle" font-size="11" font-weight="700" fill="#ffffff">email_notifications</text>
  <text x="470" y="328" font-size="9.5" fill="#334155">FK assignment_id, faculty_id</text>
  <text x="470" y="344" font-size="9.5" fill="#334155">status, idempotency_key</text>

  <rect x="665" y="290" width="165" height="75" rx="6" fill="#ffffff" stroke="#475569" stroke-width="1.5"/>
  <rect x="665" y="290" width="165" height="24" rx="6" fill="#475569"/>
  <text x="747" y="306" text-anchor="middle" font-size="11" font-weight="700" fill="#ffffff">audit_logs</text>
  <text x="675" y="328" font-size="9.5" fill="#334155">FK actor_profile_id</text>
  <text x="675" y="344" font-size="9.5" fill="#334155">action, entity_type, details</text>

  <line x1="205" y1="100" x2="245" y2="100" stroke="#475569" stroke-width="1.4"/>
  <line x1="425" y1="100" x2="465" y2="100" stroke="#475569" stroke-width="1.4"/>
  <line x1="650" y1="100" x2="680" y2="100" stroke="#475569" stroke-width="1.4"/>
  <line x1="215" y1="220" x2="245" y2="220" stroke="#475569" stroke-width="1.4"/>
  <line x1="450" y1="220" x2="475" y2="220" stroke="#475569" stroke-width="1.4"/>
  <line x1="122" y1="270" x2="122" y2="290" stroke="#475569" stroke-width="1.4"/>
  <line x1="342" y1="270" x2="342" y2="290" stroke="#475569" stroke-width="1.4"/>
  <line x1="557" y1="145" x2="557" y2="175" stroke="#475569" stroke-width="1.4"/>
</svg>
`

const html = `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8" />
<title>SmartEdu — Mini Project Report (RYMEC / VTU)</title>
<style>
  @page {
    size: A4 portrait;
    margin: 24mm 20mm 24mm 25mm;
    @top-left {
      content: "SmartEdu — VTU Student Academic Performance Analytics & Risk Prediction System";
      font-family: 'Segoe UI', Arial, sans-serif;
      font-size: 8pt;
      color: #64748b;
    }
    @bottom-left {
      content: "Dept. of CSE, RYMEC Ballari (VTU)";
      font-family: 'Segoe UI', Arial, sans-serif;
      font-size: 8pt;
      color: #64748b;
    }
    @bottom-right {
      content: "Page " counter(page);
      font-family: 'Segoe UI', Arial, sans-serif;
      font-size: 8.5pt;
      font-weight: 600;
      color: #334155;
    }
  }
  @page :first {
    @top-left { content: none; }
    @bottom-left { content: none; }
    @bottom-right { content: none; }
  }
  * { box-sizing: border-box; }
  body {
    font-family: 'Georgia', 'Times New Roman', serif;
    font-size: 12pt;
    line-height: 1.95;
    color: #1e293b;
    margin: 0;
    padding: 0;
  }
  h1, h2, h3, h4 {
    font-family: 'Segoe UI', Arial, sans-serif;
    color: #0f172a;
    page-break-after: avoid;
    break-after: avoid;
  }
  h1.chapter-title {
    font-size: 19pt;
    border-bottom: 2.5px solid #1d4ed8;
    padding-bottom: 6px;
    margin-top: 0;
    margin-bottom: 16px;
    color: #1e3a8a;
  }
  h2 {
    font-size: 13.5pt;
    margin-top: 20px;
    margin-bottom: 8px;
    color: #1e40af;
  }
  h3 {
    font-size: 11.5pt;
    margin-top: 14px;
    margin-bottom: 6px;
    color: #0f172a;
  }
  p {
    text-align: justify;
    margin: 0 0 11px 0;
  }
  ul, ol {
    margin: 6px 0 12px 0;
    padding-left: 22px;
  }
  li {
    margin-bottom: 5px;
    text-align: justify;
  }
  .page-break {
    page-break-before: always;
    break-before: page;
  }
  .cover-page {
    text-align: center;
    padding: 14mm 12mm;
    font-family: 'Segoe UI', Arial, sans-serif;
    border: 3px double #1e3a8a;
    min-height: 242mm;
    display: flex;
    flex-direction: column;
    justify-content: space-between;
  }
  .cover-univ { font-size: 14pt; font-weight: 700; letter-spacing: 0.5px; color: #1e3a8a; text-transform: uppercase; }
  .cover-college { font-size: 15pt; font-weight: 700; color: #0f172a; margin-top: 6px; }
  .cover-dept { font-size: 12pt; font-weight: 600; color: #334155; margin-top: 4px; }
  .cover-box { margin: 24mm auto 16mm auto; padding: 18px 22px; border: 2px solid #1d4ed8; border-radius: 10px; background: #f8fafc; }
  .cover-label { font-size: 11pt; font-weight: 700; color: #1d4ed8; letter-spacing: 1.5px; text-transform: uppercase; }
  .cover-title { font-size: 20.5pt; font-weight: 800; color: #0f172a; margin: 12px 0 8px 0; line-height: 1.3; }
  .cover-sub { font-size: 11pt; color: #475569; }
  .cover-meta { margin: 14mm auto 0 auto; width: 90%; text-align: left; border-collapse: collapse; font-size: 10.5pt; }
  .cover-meta td { padding: 7px 10px; border-bottom: 1px solid #e2e8f0; }
  .cover-footer { margin-top: 22mm; font-size: 11pt; font-weight: 600; color: #334155; }
  table.data-table {
    width: 100%;
    border-collapse: collapse;
    margin: 10px 0 16px 0;
    font-family: 'Segoe UI', Arial, sans-serif;
    font-size: 9.2pt;
    page-break-inside: auto;
  }
  table.data-table th {
    background: #1e3a8a;
    color: #ffffff;
    text-align: left;
    padding: 6px 8px;
    font-weight: 600;
    border: 1px solid #1e3a8a;
  }
  table.data-table td {
    padding: 5.5px 8px;
    border: 1px solid #cbd5e1;
    vertical-align: top;
  }
  table.data-table tr:nth-child(even) td { background: #f8fafc; }
  table.data-table tr { page-break-inside: avoid; break-inside: avoid; }
  .figure-wrap { margin: 14px 0 18px 0; text-align: center; page-break-inside: avoid; break-inside: avoid; }
  .diagram-svg { width: 100%; max-width: 100%; height: auto; display: block; margin: 0 auto; }
  .figure-caption { font-family: 'Segoe UI', Arial, sans-serif; font-size: 9.5pt; font-weight: 600; color: #475569; margin-top: 6px; text-align: center; }
  .table-caption { font-family: 'Segoe UI', Arial, sans-serif; font-size: 9.5pt; font-weight: 700; color: #334155; margin: 12px 0 4px 0; }
  pre.code-block {
    background: #f1f5f9;
    border: 1px solid #cbd5e1;
    border-left: 4px solid #1d4ed8;
    border-radius: 6px;
    padding: 9px 11px;
    font-family: 'Consolas', 'Courier New', monospace;
    font-size: 8.5pt;
    line-height: 1.42;
    white-space: pre-wrap;
    word-break: break-word;
    page-break-inside: avoid;
    break-inside: avoid;
    margin: 8px 0 14px 0;
  }
  .callout {
    background: #eff6ff;
    border-left: 4px solid #2563eb;
    padding: 10px 14px;
    margin: 12px 0;
    font-size: 10.5pt;
    border-radius: 0 6px 6px 0;
    page-break-inside: avoid;
  }
  .sig-grid { display: flex; justify-content: space-between; margin-top: 32mm; font-family: 'Segoe UI', Arial, sans-serif; font-size: 10.5pt; }
  .sig-box { width: 42%; text-align: center; border-top: 1px solid #334155; padding-top: 6px; }
  .toc-list { font-family: 'Segoe UI', Arial, sans-serif; font-size: 10pt; line-height: 1.65; list-style: none; padding-left: 0; }
  .toc-chapter { font-weight: 700; color: #1e3a8a; margin-top: 7px; }
  .toc-sub { padding-left: 18px; color: #334155; font-size: 9.5pt; }
</style>
</head>
<body>

<!-- ==================== PAGE 1: COVER PAGE ==================== -->
<div class="cover-page">
  <div class="cover-univ">Visvesvaraya Technological University (VTU), Belagavi</div>
  <div class="cover-college">Rao Bahadur Y Mahabaleshwarappa Engineering College (RYMEC)</div>
  <div class="cover-dept">Department of Computer Science and Engineering (Ballari – 583104)</div>

  <div class="cover-box">
    <div class="cover-label">Mini-Project Report (2025–26)</div>
    <div class="cover-title">SmartEdu – VTU Student Academic Performance Analytics and Risk Prediction System</div>
    <div class="cover-sub">A Full-Stack Role-Based Academic Management, Configurable SGPA/CGPA Evaluation, Explainable Risk Prediction, and Faculty Intervention Platform</div>
  </div>

  <p style="text-align:center; font-size:11pt; color:#334155;">
    Submitted in partial fulfillment of the requirements for the award of the degree of<br/>
    <strong>Bachelor of Engineering in Computer Science and Engineering</strong><br/>
    (VTU 2022 Scheme • Admission Batch 2023–24)
  </p>

  <table class="cover-meta">
    <tr><td><strong>Submitted By</strong></td><td>[Student Full Name] &nbsp;|&nbsp; USN: [3VC23CS___ / 3VC24CS___]</td></tr>
    <tr><td><strong>Under the Guidance of</strong></td><td>[Guide Name, Designation], Dept. of CSE, RYMEC</td></tr>
    <tr><td><strong>Head of Department</strong></td><td>[HOD Name], Professor &amp; Head, Dept. of CSE, RYMEC</td></tr>
    <tr><td><strong>Live Deployment URL</strong></td><td>https://smartedu-mu.vercel.app</td></tr>
    <tr><td><strong>Source Repository</strong></td><td>https://github.com/santosh-y/SmartEDU.git</td></tr>
  </table>

  <div class="cover-footer">
    Department of Computer Science &amp; Engineering<br/>
    RYMEC, Ballari • Academic Year 2025–26
  </div>
</div>

<!-- ==================== PAGE 2: CERTIFICATE ==================== -->
<div class="page-break"></div>
<div style="text-align:center; font-family:'Segoe UI', Arial, sans-serif; margin-bottom:20px;">
  <h2 style="margin:0; color:#1e3a8a;">RAO BAHADUR Y MAHABALESHWARAPPA ENGINEERING COLLEGE</h2>
  <p style="text-align:center; margin:4px 0; font-size:10.5pt; color:#475569;">(Affiliated to Visvesvaraya Technological University, Belagavi • Approved by AICTE, New Delhi)</p>
  <h3 style="margin:12px 0 4px 0;">DEPARTMENT OF COMPUTER SCIENCE AND ENGINEERING</h3>
  <h2 style="margin:18px 0; text-decoration:underline; letter-spacing:1px;">CERTIFICATE</h2>
</div>

<p style="margin-top:20px; line-height:2.0;">
  This is to certify that the Mini-Project work entitled <strong>“SmartEdu – VTU Student Academic Performance Analytics and Risk Prediction System”</strong> is a bonafide work carried out by <strong>[Student Full Name]</strong> bearing USN <strong>[3VC23CS___]</strong>, in partial fulfillment for the award of the degree of <strong>Bachelor of Engineering in Computer Science and Engineering</strong> of Visvesvaraya Technological University, Belagavi, during the academic year <strong>2025–26</strong>.
</p>
<p style="line-height:2.0;">
  It is certified that all corrections and suggestions indicated during internal assessment have been incorporated in the report deposited in the departmental library. The mini-project report has been approved as it satisfies the academic requirements prescribed for the Bachelor of Engineering degree.
</p>

<div class="sig-grid">
  <div class="sig-box"><strong>[Guide Name]</strong><br/>Project Guide<br/>Dept. of CSE, RYMEC</div>
  <div class="sig-box"><strong>[HOD Name]</strong><br/>Professor &amp; Head of Department<br/>Dept. of CSE, RYMEC</div>
</div>
<div class="sig-grid" style="margin-top:28mm;">
  <div class="sig-box"><strong>Internal Examiner</strong><br/>Name &amp; Signature with Date</div>
  <div class="sig-box"><strong>External Examiner</strong><br/>Name &amp; Signature with Date</div>
</div>

<!-- ==================== PAGE 3: DECLARATION & ACKNOWLEDGEMENT ==================== -->
<div class="page-break"></div>
<h1 class="chapter-title">DECLARATION</h1>
<p style="line-height:1.9;">
  I, <strong>[Student Full Name]</strong> (USN: <strong>[3VC23CS___]</strong>), student of Third Year Computer Science and Engineering, Rao Bahadur Y Mahabaleshwarappa Engineering College (RYMEC), Ballari, hereby declare that the Mini-Project entitled <strong>“SmartEdu – VTU Student Academic Performance Analytics and Risk Prediction System”</strong> has been independently developed and implemented by me under the guidance of <strong>[Guide Name]</strong>, Department of Computer Science and Engineering, RYMEC.
</p>
<p style="line-height:1.9;">
  I further declare that the work reported in this document has not been submitted in part or in full to any other university or institution for the award of any degree or diploma.
</p>
<p style="margin-top:16mm;"><strong>Place:</strong> Ballari<br/><strong>Date:</strong> December 2026</p>
<p style="text-align:right; margin-top:10mm;"><strong>Signature of the Student</strong><br/>[Student Full Name] ([USN])</p>

<div class="page-break"></div>
<h1 class="chapter-title">ACKNOWLEDGEMENT</h1>
<p>
  The successful completion of this mini-project would not have been possible without the constant encouragement, technical guidance, and institutional support provided by several individuals. I express sincere gratitude to the Management and Principal of <strong>Rao Bahadur Y Mahabaleshwarappa Engineering College (RYMEC), Ballari</strong>, for providing the computing infrastructure and academic environment required to execute this project.
</p>
<p>
  I am deeply indebted to <strong>[HOD Name]</strong>, Professor and Head of the Department of Computer Science and Engineering, for valuable feedback on departmental academic workflows, VTU 2022 Scheme requirements, faculty subject assignment processes, and approval hierarchies. I extend heartfelt thanks to my project guide, <strong>[Guide Name]</strong>, for continuous mentorship, architectural reviews, and encouragement throughout all phases of design, implementation, security hardening, and deployment.
</p>

<!-- ==================== PAGE 4: ABSTRACT ==================== -->
<div class="page-break"></div>
<h1 class="chapter-title">ABSTRACT</h1>
<p>
  Higher education institutions affiliated with Visvesvaraya Technological University (VTU) manage substantial volumes of student academic data across eight semesters, multiple sections, and diverse subjects. In traditional departmental workflows, attendance registers, internal assessment marks, assignment scores, external marks, backlog tracking, and Semester Grade Point Average (SGPA) / Cumulative Grade Point Average (CGPA) calculations are frequently scattered across disconnected spreadsheets and manual registers. This fragmentation delays the identification of academically struggling students until end-semester results are published, leaving little time for proactive faculty intervention.
</p>
<p>
  <strong>SmartEdu – VTU Student Academic Performance Analytics and Risk Prediction System</strong> is a full-stack web application built specifically for the Department of Computer Science and Engineering at <strong>Rao Bahadur Y Mahabaleshwarappa Engineering College (RYMEC)</strong> under the VTU 2022 Scheme. The platform unifies academic operations, role-based governance, configurable grade evaluation, explainable risk prediction, and student support interventions into a single secure system.
</p>
<p>
  The frontend is engineered with <strong>React 19, TypeScript, Vite 8, Tailwind CSS, Recharts, jsPDF, and SheetJS (XLSX)</strong>, deployed on Vercel. The backend is powered by <strong>Supabase</strong>, utilizing PostgreSQL 17 with 12 structured SQL migrations, strict <strong>Row Level Security (RLS)</strong> policies, Supabase Authentication (GoTrue), and <strong>Deno Edge Functions</strong>. Three distinct roles—<strong>HOD</strong>, <strong>Admin</strong>, and <strong>Faculty</strong>—are enforced at both the routing layer and the PostgreSQL RLS layer so faculty can only access their assigned subjects, semesters, and sections.
</p>
<p>
  Key capabilities include: (1) complete Student, Faculty, Subject, Semester, Section, and Academic Year management; (2) section-independent Faculty Subject Assignments with automated real email notifications via <strong>Gmail SMTP</strong> through a secure Edge Function with idempotency and retry tracking; (3) Draft-to-Approval academic marks and attendance workflows with bulk CSV/Excel import and validation; (4) configurable VTU grading rules preventing fabricated SGPA/CGPA calculations when rules are unverified; (5) an explainable, configurable rule-based <strong>Risk Prediction Engine</strong> (<code>riskEngine.ts</code>) that scores students (0–100) into Low, Medium, and High Risk without treating missing values as zero; (6) Faculty Intervention tracking with follow-up alerts and in-app notifications; and (7) strict <strong>Real vs. Demo Data isolation</strong> (<code>is_demo</code> partitioning) across dashboards, analytics, and PDF/CSV/Excel reports.
</p>

<!-- ==================== PAGE 5-6: TOC & LISTS ==================== -->
<div class="page-break"></div>
<h1 class="chapter-title">TABLE OF CONTENTS</h1>
<ul class="toc-list">
  <li class="toc-chapter">FRONT MATTER</li>
  <li class="toc-sub">Certificate, Declaration, Acknowledgement, Abstract, List of Figures, List of Tables, Acronyms</li>
  <li class="toc-chapter">CHAPTER 1: INTRODUCTION</li>
  <li class="toc-sub">1.1 Background &amp; Institutional Context • 1.2 Problem Statement • 1.3 Project Objectives • 1.4 Scope &amp; Constraints • 1.5 Report Organization</li>
  <li class="toc-chapter">CHAPTER 2: LITERATURE SURVEY &amp; SYSTEM ANALYSIS</li>
  <li class="toc-sub">2.1 Existing Academic Tracking Practices • 2.2 Limitations of Manual Spreadsheets • 2.3 Comparative Analysis • 2.4 Proposed SmartEdu Solution</li>
  <li class="toc-chapter">CHAPTER 3: SYSTEM REQUIREMENTS SPECIFICATION</li>
  <li class="toc-sub">3.1 Functional Requirements (FR-01 to FR-15) • 3.2 Non-Functional Requirements • 3.3 Hardware &amp; Software Requirements • 3.4 Technology Stack</li>
  <li class="toc-chapter">CHAPTER 4: SYSTEM ARCHITECTURE &amp; BLOCK DIAGRAMS</li>
  <li class="toc-sub">4.1 Three-Tier System Architecture • 4.2 RBAC &amp; RLS Security Architecture • 4.3 Data Flow Diagrams • 4.4 Assignment &amp; Email Pipeline • 4.5 Submission Approval State Machine • 4.6 Risk Prediction Engine • 4.7 Demo Data Isolation • 4.8 Frontend Component Hierarchy</li>
  <li class="toc-chapter">CHAPTER 5: DATABASE DESIGN &amp; SCHEMA SPECIFICATION</li>
  <li class="toc-sub">5.1 Entity-Relationship Diagram • 5.2 Migration History (0001–0012) • 5.3 Detailed Table Schemas • 5.4 Supporting &amp; Audit Tables • 5.5 RLS Policy Matrix &amp; SQL Examples</li>
  <li class="toc-chapter">CHAPTER 6: DETAILED MODULE IMPLEMENTATION</li>
  <li class="toc-sub">6.1 Auth &amp; Role Routing • 6.2 Role Dashboards • 6.3 Student &amp; Faculty Management • 6.4 Subject, Semester &amp; Grading Config • 6.5 Academic Entry &amp; Approvals • 6.6 SGPA/CGPA Engine &amp; Worked Example • 6.7 Analytics &amp; Risk Prediction • 6.8 Interventions, Notifications &amp; SMTP Email • 6.9 Reports &amp; Demo Data Isolation</li>
  <li class="toc-chapter">CHAPTER 7: SYSTEM TESTING &amp; VERIFICATION</li>
  <li class="toc-sub">7.1 Testing Strategy • 7.2 Automated Unit Tests • 7.3 Comprehensive Integration &amp; Security Test Matrix • 7.4 Build &amp; Static Analysis Results</li>
  <li class="toc-chapter">CHAPTER 8: DEPLOYMENT &amp; USER MANUAL</li>
  <li class="toc-sub">8.1 Vercel &amp; GitHub Deployment • 8.2 Supabase &amp; Edge Functions • 8.3 Environment Hygiene • 8.4 Role-Wise Operational Guide</li>
  <li class="toc-chapter">CHAPTER 9: CONCLUSION &amp; FUTURE SCOPE</li>
  <li class="toc-sub">9.1 Conclusion • 9.2 Known Limitations • 9.3 Future Enhancements</li>
  <li class="toc-chapter">APPENDIX A: PROJECT FILE INVENTORY &amp; REFERENCES</li>
</ul>

<div class="page-break"></div>
<h2 style="margin-top:0;">LIST OF FIGURES</h2>
<table class="data-table">
  <tr><th>Figure No.</th><th>Title</th><th>Chapter</th></tr>
  <tr><td>Figure 4.1</td><td>SmartEdu Three-Tier Full-Stack System Architecture Block Diagram</td><td>Chapter 4</td></tr>
  <tr><td>Figure 4.2</td><td>Role-Based Access Control (RBAC) &amp; Database RLS Enforcement Flow</td><td>Chapter 4</td></tr>
  <tr><td>Figure 4.3</td><td>Data Flow Diagram (Level 0 — Context Diagram)</td><td>Chapter 4</td></tr>
  <tr><td>Figure 4.4</td><td>Data Flow Diagram (Level 1 — Academic Evaluation &amp; Risk Lifecycle)</td><td>Chapter 4</td></tr>
  <tr><td>Figure 4.5</td><td>Faculty Subject Assignment &amp; Real Email Delivery Pipeline</td><td>Chapter 4</td></tr>
  <tr><td>Figure 4.6</td><td>Academic Marks Submission &amp; HOD Approval State Machine</td><td>Chapter 4</td></tr>
  <tr><td>Figure 4.7</td><td>Explainable Academic Risk Prediction &amp; Categorization Engine</td><td>Chapter 4</td></tr>
  <tr><td>Figure 4.8</td><td>Strict Real vs. Demo Data Isolation Architecture</td><td>Chapter 4</td></tr>
  <tr><td>Figure 4.9</td><td>Frontend Component &amp; Provider Hierarchy (src/App.tsx)</td><td>Chapter 4</td></tr>
  <tr><td>Figure 5.1</td><td>Core Entity-Relationship (ER) Block Diagram</td><td>Chapter 5</td></tr>
</table>

<h2>LIST OF TABLES</h2>
<table class="data-table">
  <tr><th>Table No.</th><th>Title</th><th>Chapter</th></tr>
  <tr><td>Table 2.1</td><td>Comparison Between Manual Tracking, Legacy ERP, and SmartEdu</td><td>Chapter 2</td></tr>
  <tr><td>Table 3.1</td><td>Functional Requirements Matrix (FR-01 to FR-15)</td><td>Chapter 3</td></tr>
  <tr><td>Table 3.2</td><td>Software &amp; Technology Stack Specification</td><td>Chapter 3</td></tr>
  <tr><td>Table 5.1</td><td>Supabase Database Migration Index (0001 to 0012)</td><td>Chapter 5</td></tr>
  <tr><td>Table 5.2</td><td>Core Academic &amp; Identity Table Specifications</td><td>Chapter 5</td></tr>
  <tr><td>Table 5.3</td><td>Analytics, Intervention, Notification &amp; Audit Table Specifications</td><td>Chapter 5</td></tr>
  <tr><td>Table 5.4</td><td>Role-Based RLS Access Control Matrix</td><td>Chapter 5</td></tr>
  <tr><td>Table 6.1</td><td>Application Routes &amp; Role Access Mapping</td><td>Chapter 6</td></tr>
  <tr><td>Table 6.2</td><td>Worked Example of SGPA Calculation (Verified Config)</td><td>Chapter 6</td></tr>
  <tr><td>Table 6.3</td><td>Default Configurable Performance Category &amp; Risk Thresholds</td><td>Chapter 6</td></tr>
  <tr><td>Table 7.1</td><td>Automated Unit Test Cases &amp; Execution Results (8/8 Passed)</td><td>Chapter 7</td></tr>
  <tr><td>Table 7.2</td><td>Comprehensive End-to-End &amp; Security Test Matrix</td><td>Chapter 7</td></tr>
  <tr><td>Table 7.3</td><td>Production Build, Lint &amp; Deployment Verification</td><td>Chapter 7</td></tr>
</table>

<div class="page-break"></div>
<h2 style="margin-top:0;">ABBREVIATIONS &amp; ACRONYMS</h2>
<table class="data-table">
  <tr><th>Acronym</th><th>Full Form</th></tr>
  <tr><td>API</td><td>Application Programming Interface</td></tr>
  <tr><td>CBCS</td><td>Choice Based Credit System</td></tr>
  <tr><td>CGPA</td><td>Cumulative Grade Point Average</td></tr>
  <tr><td>CIE</td><td>Continuous Internal Evaluation</td></tr>
  <tr><td>CSV</td><td>Comma-Separated Values</td></tr>
  <tr><td>DFD</td><td>Data Flow Diagram</td></tr>
  <tr><td>ER</td><td>Entity-Relationship</td></tr>
  <tr><td>HOD</td><td>Head of Department</td></tr>
  <tr><td>JWT</td><td>JSON Web Token</td></tr>
  <tr><td>PDF</td><td>Portable Document Format</td></tr>
  <tr><td>RBAC</td><td>Role-Based Access Control</td></tr>
  <tr><td>RLS</td><td>Row Level Security</td></tr>
  <tr><td>RYMEC</td><td>Rao Bahadur Y Mahabaleshwarappa Engineering College</td></tr>
  <tr><td>SEE</td><td>Semester End Examination</td></tr>
  <tr><td>SGPA</td><td>Semester Grade Point Average</td></tr>
  <tr><td>SMTP</td><td>Simple Mail Transfer Protocol</td></tr>
  <tr><td>UI / UX</td><td>User Interface / User Experience</td></tr>
  <tr><td>USN</td><td>University Seat Number</td></tr>
  <tr><td>VTU</td><td>Visvesvaraya Technological University</td></tr>
</table>

<!-- ==================== CHAPTER 1: INTRODUCTION ==================== -->
<div class="page-break"></div>
<h1 class="chapter-title">CHAPTER 1: INTRODUCTION</h1>

<h2>1.1 Background &amp; Institutional Context</h2>
<p>
  Engineering institutions under Visvesvaraya Technological University (VTU) operate under a structured Credit-Based Choice System (CBCS) across eight semesters. At <strong>Rao Bahadur Y Mahabaleshwarappa Engineering College (RYMEC), Ballari</strong>, the Department of Computer Science and Engineering (CSE) manages multiple sections (Sections A, B, and C) per batch, with each section comprising 50 to 65 students, multiple core and elective subjects, continuous internal evaluation (CIE), assignment components, and semester-end examinations (SEE).
</p>
<p>
  Monitoring student academic progression across all eight semesters requires accurate synchronization between three primary stakeholders: the <strong>Head of Department (HOD)</strong>, who oversees departmental governance, subject allocations, academic approvals, and accreditation reporting; the <strong>Department Admin</strong>, who maintains student directories, bulk imports, and routine operational records; and <strong>Teaching Faculty</strong>, who record attendance, internal marks, assignment marks, and conduct remedial interventions for struggling learners.
</p>
<p>
  Despite the availability of generic college ERP portals, most departmental-level monitoring still relies heavily on static spreadsheets and manual follow-ups. These legacy workflows rarely offer real-time risk prediction, explainable categorization, or closed-loop faculty intervention tracking. <strong>SmartEdu</strong> addresses this gap by providing a modern, secure, role-enforced academic analytics and early-warning platform tailored for VTU engineering departments.
</p>

<h2>1.2 Problem Statement</h2>
<p>
  Current departmental academic tracking suffers from five critical operational and technical challenges:
</p>
<ol>
  <li><strong>Fragmented Academic Records:</strong> Attendance percentages, internal assessment marks, assignment marks, and external marks are stored in separate files, making holistic semester-by-semester student profiling difficult.</li>
  <li><strong>Delayed Risk Identification:</strong> At-risk students—those with attendance below 75%, declining SGPA trends, or multiple active backlogs—are often identified only after university results are declared, when corrective action is too late.</li>
  <li><strong>Lack of Granular Access Enforcement:</strong> Shared spreadsheets lack row-level authorization, exposing sensitive student performance records to unauthorized editing or accidental deletion.</li>
  <li><strong>Opaque Calculations &amp; Unverified Rules:</strong> Hardcoding grading formulas without institutional verification risks producing inaccurate SGPA/CGPA values when university schemes change.</li>
  <li><strong>No Closed-Loop Intervention Tracking:</strong> Even when faculty counsel a student or schedule remedial classes, there is no centralized audit trail linking the risk alert to faculty follow-ups and subsequent academic outcomes.</li>
</ol>

<div class="page-break"></div>
<h2>1.3 Project Objectives</h2>
<p>The primary objectives of the SmartEdu mini-project are:</p>
<ul>
  <li>To design and implement a full-stack web application using <strong>React, TypeScript, Vite, Tailwind CSS, and Supabase</strong> with strict separation of <strong>HOD</strong>, <strong>Admin</strong>, and <strong>Faculty</strong> roles enforced via PostgreSQL Row Level Security (RLS).</li>
  <li>To centralize Student Management (with RYMEC USN validation such as <code>3VC24CS001</code>, CSV/Excel import/export, and permanent deletion with audit logging), Faculty Management, Subject Configuration, and Section-wise Assignments (Sections A, B, C across Semesters 1–8).</li>
  <li>To automate real email notifications to faculty upon subject assignment using a secure server-side Supabase Edge Function and Gmail SMTP with idempotency and retry support.</li>
  <li>To implement a Draft → Submitted → Approved/Rejected academic marks and attendance workflow where only HOD-approved records contribute to official SGPA, CGPA, backlog, and analytics computations.</li>
  <li>To build an explainable, configurable rule-based <strong>Academic Risk Prediction Engine</strong> that classifies students into Low, Medium, and High Risk and links them directly to tracked <strong>Faculty Interventions</strong>.</li>
  <li>To enforce strict isolation between <strong>Real Academic Data</strong> and <strong>Synthetic Demo Data</strong> across all dashboards, analytics charts, and PDF/CSV/Excel exports.</li>
</ul>

<h2>1.4 Scope &amp; Institutional Constraints</h2>
<p>
  SmartEdu is configured initially for RYMEC, Department of CSE, VTU 2022 Scheme, Academic Year 2025–26, Batch 2023–24, supporting Semesters 1–8 and Sections A, B, and C. Crucially, the system follows a <strong>zero-fabrication policy</strong>: it never invents official VTU grade boundaries, pass criteria, or credits. Instead, grading scales and pass thresholds are stored in a configurable <code>grading_configs</code> table with an explicit <code>is_verified</code> flag. If rules are unverified or marks are missing, the system displays <em>“SGPA calculation pending”</em> or <em>“Not Available”</em> rather than substituting zeros.
</p>

<h2>1.5 Report Organization</h2>
<p>
  Chapter 2 reviews existing academic tracking systems and justifies the proposed architecture. Chapter 3 details functional, non-functional, and software requirements. Chapter 4 presents the complete system architecture and nine vector block diagrams. Chapter 5 documents the PostgreSQL database schema, migrations, and RLS policies. Chapter 6 explains module-by-module implementation with code walkthroughs and worked calculations. Chapter 7 covers unit, integration, security, and build verification. Chapter 8 outlines deployment and user operations, and Chapter 9 concludes with future enhancements.
</p>

<!-- ==================== CHAPTER 2: LITERATURE SURVEY ==================== -->
<div class="page-break"></div>
<h1 class="chapter-title">CHAPTER 2: LITERATURE SURVEY &amp; SYSTEM ANALYSIS</h1>

<h2>2.1 Existing Academic Tracking Practices</h2>
<p>
  In many affiliated engineering colleges, student academic monitoring is divided across university examination portals (which publish final semester results), attendance registers maintained by individual course instructors, and departmental Excel sheets compiled prior to parent-teacher meetings or accreditation audits (NBA/NAAC). While university portals record final grades, they do not capture mid-semester internal marks, assignment progress, or faculty counselling sessions.
</p>
<p>
  Existing commercial Learning Management Systems (LMS) and campus ERPs often focus on fee collection, timetable scheduling, and payroll rather than fine-grained academic risk prediction. Moreover, many legacy portals lack modern row-level database security, rely on monolithic server-rendered pages, and do not provide interactive visual analytics for HODs to compare sections (A, B, C) or track 8-semester SGPA trajectories.
</p>

<h2>2.2 Limitations of Manual &amp; Spreadsheet-Based Systems</h2>
<ul>
  <li><strong>Data Silos &amp; Version Conflicts:</strong> Circulating spreadsheets among multiple faculty members leads to conflicting versions, overwritten formulas, and missing audit trails.</li>
  <li><strong>Zero Automated Validation:</strong> Manual entry in spreadsheets frequently permits invalid values (e.g., attended classes exceeding conducted classes, or marks exceeding subject maximums).</li>
  <li><strong>No Explainable Risk Scoring:</strong> Identifying students with combined low attendance, falling SGPA, and active backlogs requires manual cross-referencing across multiple sheets.</li>
  <li><strong>No Isolation for Demonstrations:</strong> Testing or demonstrating a live ERP system often risks polluting official student records with dummy entries.</li>
</ul>

<h2>2.3 Comparative Analysis</h2>
<div class="table-caption">Table 2.1: Comparison Between Manual Tracking, Legacy ERP, and SmartEdu</div>
<table class="data-table">
  <tr><th>Feature / Criterion</th><th>Manual / Excel Registers</th><th>Generic College ERP</th><th>SmartEdu (Proposed)</th></tr>
  <tr><td>Role Enforcement</td><td>File password only (weak)</td><td>UI-level hiding only</td><td>Database-level PostgreSQL RLS + Route Guards</td></tr>
  <tr><td>Section-Independent Assignments</td><td>Manual lists</td><td>Often rigid per course</td><td>Per Subject + Semester + Section (A/B/C)</td></tr>
  <tr><td>Assignment Email Alerts</td><td>Manual email / WhatsApp</td><td>Basic or unavailable</td><td>Automated Server-Side SMTP + Retry + History</td></tr>
  <tr><td>Marks Approval Workflow</td><td>Paper sign-off</td><td>Basic lock</td><td>Draft → Submitted → Approved/Rejected + Remarks</td></tr>
  <tr><td>VTU Rule Configurability</td><td>Hardcoded Excel formulas</td><td>Hardcoded by vendor</td><td>Configurable JSONB rules with <code>is_verified</code> guard</td></tr>
  <tr><td>Risk Prediction</td><td>None</td><td>Rare / Black-box</td><td>Explainable Rule-Based Score (0–100) + Reasons</td></tr>
  <tr><td>Faculty Interventions</td><td>Physical logbooks</td><td>Not integrated</td><td>Full Workflow, Follow-ups, Overdue Alerts</td></tr>
  <tr><td>Demo Data Isolation</td><td>Separate file</td><td>Pollutes live DB</td><td>Strict <code>is_demo</code> Partitioning + Batch Delete</td></tr>
</table>

<h2>2.4 Proposed System Advantages</h2>
<p>
  SmartEdu eliminates spreadsheet fragmentation by establishing a single source of truth in PostgreSQL. Every academic update passes through validation checks, role-scoped RLS policies, and an HOD approval workflow. Because the risk engine is rule-based and explainable, faculty and HODs can see the exact factors—such as critical attendance (&lt; 65%), SGPA drops (&ge; 0.75), or active backlogs—that triggered a High Risk classification, enabling targeted, timely academic support.
</p>

<!-- ==================== CHAPTER 3: SRS ==================== -->
<div class="page-break"></div>
<h1 class="chapter-title">CHAPTER 3: SYSTEM REQUIREMENTS SPECIFICATION</h1>

<h2>3.1 Functional Requirements</h2>
<p>The functional requirements of SmartEdu are organized across fifteen core system capabilities, summarized in Table 3.1.</p>
<div class="table-caption">Table 3.1: Functional Requirements Matrix (FR-01 to FR-15)</div>
<table class="data-table">
  <tr><th>ID</th><th>Module</th><th>Requirement Description</th><th>Authorized Roles</th></tr>
  <tr><td>FR-01</td><td>Authentication</td><td>Email/password login, password visibility toggle, forgot password, session persistence, logout, and role-based dashboard redirection.</td><td>HOD, Admin, Faculty</td></tr>
  <tr><td>FR-02</td><td>Security</td><td>Prevent public privileged registration and self-role escalation; enforce RLS on all sensitive tables.</td><td>System / PostgreSQL</td></tr>
  <tr><td>FR-03</td><td>Student Mgmt</td><td>Add, edit, search (USN/name), filter (sem/section), deactivate, permanently delete, CSV/Excel import &amp; export, unique USN validation.</td><td>HOD, Admin</td></tr>
  <tr><td>FR-04</td><td>Student Profile</td><td>Display full academic profile, 8-semester history, SGPA/CGPA trend, backlogs, risk explanation, and interventions.</td><td>HOD, Admin, Faculty (assigned)</td></tr>
  <tr><td>FR-05</td><td>Faculty Mgmt</td><td>Provision faculty accounts via Edge Function, edit metadata, toggle active status, view assignments.</td><td>HOD, Admin</td></tr>
  <tr><td>FR-06</td><td>Academic Config</td><td>Configure academic years, semesters 1–8, sections A/B/C, subjects, credits, and internal/assignment/external max marks.</td><td>HOD, Admin</td></tr>
  <tr><td>FR-07</td><td>Faculty Assignments</td><td>Assign faculty to Subject + Semester + Section + Academic Year; prevent duplicates; allow different faculty per section.</td><td>HOD, Admin</td></tr>
  <tr><td>FR-08</td><td>Email Integration</td><td>Send actual assignment email via Edge Function + SMTP; track Pending/Sent/Failed status, idempotency, and retry.</td><td>HOD, Admin</td></tr>
  <tr><td>FR-09</td><td>Academic Entry</td><td>Enter attendance, internal, assignment, external marks per section across Semesters 1–8; validate bounds; CSV bulk import.</td><td>Faculty (assigned), HOD</td></tr>
  <tr><td>FR-10</td><td>Approval Workflow</td><td>Submit Draft records for HOD review; HOD Approves or Rejects with remarks; approved records locked from faculty edits.</td><td>Faculty, HOD</td></tr>
  <tr><td>FR-11</td><td>SGPA / CGPA</td><td>Calculate SGPA/CGPA and backlogs only from approved records when grading rules are verified; otherwise show pending.</td><td>System / HOD</td></tr>
  <tr><td>FR-12</td><td>Analytics</td><td>Department, section (A/B/C), semester (1–8), and subject-wise Recharts visualizations with multi-criteria filtering.</td><td>HOD, Admin, Faculty (scoped)</td></tr>
  <tr><td>FR-13</td><td>Risk Prediction</td><td>Evaluate Low/Medium/High Risk and Excellent/Good/Average/At Risk categories with configurable thresholds and explanations.</td><td>HOD, Faculty</td></tr>
  <tr><td>FR-14</td><td>Interventions</td><td>Create, assign, update, and track student support cases, follow-up dates, overdue alerts, and status history.</td><td>HOD, Faculty</td></tr>
  <tr><td>FR-15</td><td>Reports &amp; Demo</td><td>Generate PDF, CSV, and Excel reports; generate/view/delete isolated <code>is_demo</code> batches with audit logging.</td><td>HOD, Admin, Faculty (reports)</td></tr>
</table>

<div class="page-break"></div>
<h2>3.2 Non-Functional Requirements</h2>
<ul>
  <li><strong>Security:</strong> Zero exposure of Supabase service-role keys or SMTP credentials in frontend bundles. All privileged operations (faculty account creation, email dispatch) execute inside Deno Edge Functions after verifying JWT identity and role.</li>
  <li><strong>Data Integrity:</strong> Foreign keys, unique constraints (such as unique student USN and unique faculty assignment tuples), and numeric bounds checks prevent corrupt academic records.</li>
  <li><strong>Usability &amp; Responsiveness:</strong> Minimalist professional light theme with optional dark mode, responsive sidebar layout for desktop and mobile viewports, explicit loading/empty/error/success states, and clear <code>DEMO DATA</code> badges.</li>
  <li><strong>Auditability:</strong> Critical actions—student deletions, grading rule changes, submission approvals/rejections, and demo batch generation/deletion—are logged in <code>audit_logs</code>.</li>
  <li><strong>Reliability &amp; Non-Blocking Email:</strong> Assignment creation never fails if email delivery encounters an SMTP error; the assignment is preserved and the failure reason is recorded for HOD retry.</li>
</ul>

<h2>3.3 Hardware &amp; Software Requirements</h2>
<ul>
  <li><strong>Client Hardware (Minimum):</strong> Any modern desktop, laptop, or tablet with 4 GB RAM, dual-core processor, and modern web browser (Chrome, Edge, Firefox, or Safari).</li>
  <li><strong>Cloud Infrastructure:</strong> Vercel serverless static/edge hosting for the frontend; Supabase managed cloud (PostgreSQL 17, Auth, PostgREST, Edge Runtime).</li>
  <li><strong>Development Tools:</strong> Node.js v24.19+, npm, Visual Studio Code, Git, Supabase CLI.</li>
</ul>

<h2>3.4 Technology Stack Specification</h2>
<div class="table-caption">Table 3.2: Software &amp; Technology Stack Specification</div>
<table class="data-table">
  <tr><th>Layer</th><th>Technology / Library</th><th>Version</th><th>Purpose in SmartEdu</th></tr>
  <tr><td>Frontend Framework</td><td>React + TypeScript</td><td>19.3.1 / 7.0.2</td><td>Component-based SPA with strict static typing</td></tr>
  <tr><td>Build &amp; Bundling</td><td>Vite</td><td>8.4.0</td><td>Fast HMR development &amp; optimized chunked production build</td></tr>
  <tr><td>Routing</td><td>React Router DOM</td><td>7.18.7</td><td>Client-side routing and role-guarded route wrappers</td></tr>
  <tr><td>Styling &amp; Icons</td><td>Tailwind CSS + Lucide React</td><td>4.3.5 / 1.88.0</td><td>Responsive utility-first UI &amp; consistent vector icons</td></tr>
  <tr><td>Visualizations</td><td>Recharts</td><td>3.11.3</td><td>Line, bar, and donut charts for SGPA, attendance &amp; risk</td></tr>
  <tr><td>Exports</td><td>jsPDF + AutoTable + XLSX</td><td>4.2.1 / 5.0.9 / 0.18.5</td><td>Institutional PDF reports &amp; CSV/Excel import/export</td></tr>
  <tr><td>Backend &amp; DB</td><td>Supabase (PostgreSQL + RLS)</td><td>@supabase/supabase-js 2.120</td><td>Auth, relational database, RLS, and Edge Functions</td></tr>
  <tr><td>Linting</td><td>oxlint</td><td>1.94.0</td><td>High-speed static code analysis</td></tr>
</table>

<!-- ==================== CHAPTER 4: ARCHITECTURE & BLOCK DIAGRAMS ==================== -->
<div class="page-break"></div>
<h1 class="chapter-title">CHAPTER 4: SYSTEM ARCHITECTURE &amp; BLOCK DIAGRAMS</h1>

<h2>4.1 Three-Tier System Architecture</h2>
<p>
  SmartEdu follows a decoupled three-tier cloud-native architecture. The <strong>Presentation Tier</strong> runs in the user’s browser via Vercel’s CDN and communicates exclusively over HTTPS with the <strong>Application &amp; Auth Tier</strong> (Supabase GoTrue Authentication, PostgREST API Gateway, and Deno Edge Functions). The <strong>Data &amp; Security Tier</strong> resides in PostgreSQL 17, where Row Level Security (RLS) policies evaluate every SQL read and write against the authenticated user’s role and assignment scope.
</p>
<div class="figure-wrap">
  ${svgSystemArchitecture}
  <div class="figure-caption">Figure 4.1: SmartEdu Three-Tier Full-Stack System Architecture Block Diagram</div>
</div>

<div class="page-break"></div>
<h2>4.2 Role-Based Access Control (RBAC) &amp; RLS Security Architecture</h2>
<p>
  Frontend route guards alone are insufficient for academic systems because browser requests can be replayed directly against backend APIs. SmartEdu implements defense-in-depth: <code>AuthContext.tsx</code> and <code>ProtectedRoute</code> control UI navigation, while PostgreSQL RLS policies invoke server-side helper functions (<code>get_user_role()</code>) bound to <code>auth.uid()</code>.
</p>
<div class="figure-wrap">
  ${svgRbacBlock}
  <div class="figure-caption">Figure 4.2: Role-Based Access Control (RBAC) &amp; Database RLS Enforcement Flow</div>
</div>

<div class="page-break"></div>
<h2>4.3 Data Flow Diagrams (Level 0 &amp; Level 1)</h2>
<p>
  Figure 4.3 illustrates the Level 0 Context Diagram, showing interactions between the three external user entities (HOD, Faculty, and Admin) and the SmartEdu system. Figure 4.4 expands this into the Level 1 Data Flow Diagram detailing the six core internal processes and six primary data stores.
</p>
<div class="figure-wrap">
  ${svgDfdLevel0}
  <div class="figure-caption">Figure 4.3: Data Flow Diagram (Level 0 — Context Diagram)</div>
</div>
<div class="figure-wrap">
  ${svgDfdLevel1}
  <div class="figure-caption">Figure 4.4: Data Flow Diagram (Level 1 — Academic Evaluation &amp; Risk Lifecycle)</div>
</div>

<div class="page-break"></div>
<h2>4.4 Faculty Assignment &amp; Real Email Delivery Pipeline</h2>
<p>
  When the HOD assigns a faculty member to a specific subject, semester, section, and academic year, the system guarantees that the assignment is committed to PostgreSQL first. An <code>email_notifications</code> record with a unique <code>idempotency_key</code> is created, and the <code>send-assignment-email</code> Edge Function authenticates the caller, connects to Gmail SMTP using encrypted server secrets, and updates the status to <code>Sent</code> or <code>Failed</code>.
</p>
<div class="figure-wrap">
  ${svgEmailWorkflow}
  <div class="figure-caption">Figure 4.5: Faculty Subject Assignment &amp; Real Email Delivery Pipeline</div>
</div>

<div class="page-break"></div>
<h2>4.5 Academic Marks Submission &amp; HOD Approval State Machine</h2>
<p>
  Academic integrity requires that unverified marks entered by faculty never alter official department SGPA or CGPA statistics. Figure 4.6 models the strict state transitions enforced by <code>academic_submissions</code> and <code>student_subject_records.is_approved</code>.
</p>
<div class="figure-wrap">
  ${svgApprovalStateMachine}
  <div class="figure-caption">Figure 4.6: Academic Marks Submission &amp; HOD Approval State Machine</div>
</div>

<div class="page-break"></div>
<h2>4.6 Explainable Academic Risk Prediction &amp; Categorization Engine</h2>
<p>
  Unlike opaque black-box models, SmartEdu’s <code>riskEngine.ts</code> uses transparent, institutionally configurable thresholds. Missing metrics (<code>null</code>) are skipped rather than treated as zero so incomplete semester data never falsely flags a student as High Risk.
</p>
<div class="figure-wrap">
  ${svgRiskEngine}
  <div class="figure-caption">Figure 4.7: Explainable Academic Risk Prediction &amp; Categorization Engine</div>
</div>

<div class="page-break"></div>
<h2>4.7 Strict Real vs. Demo Data Isolation Architecture</h2>
<p>
  To support academic demonstrations and testing without corrupting official department records, every academic, prediction, and intervention table includes an <code>is_demo</code> boolean column (and <code>demo_batch_id</code>). All pages default to <code>dataMode = 'real'</code> (<code>is_demo = false</code>). Switching to Demo Data activates an explicit <code>DEMO DATA</code> badge in the UI and labels all exported PDFs as <code>DEMO DATA (SYNTHETIC)</code>.
</p>
<div class="figure-wrap">
  ${svgDemoIsolation}
  <div class="figure-caption">Figure 4.8: Strict Real vs. Demo Data Isolation Architecture</div>
</div>

<div class="page-break"></div>
<h2>4.8 Frontend Component &amp; Provider Hierarchy</h2>
<p>
  The React application root (<code>src/App.tsx</code>) wraps all routes inside <code>ThemeProvider</code> and <code>AuthProvider</code>, ensuring consistent dark/light theme preferences and synchronized authentication state across every protected dashboard.
</p>
<div class="figure-wrap">
  ${svgFrontendHierarchy}
  <div class="figure-caption">Figure 4.9: Frontend Component &amp; Provider Hierarchy (src/App.tsx)</div>
</div>

<!-- ==================== CHAPTER 5: DATABASE DESIGN ==================== -->
<div class="page-break"></div>
<h1 class="chapter-title">CHAPTER 5: DATABASE DESIGN &amp; SCHEMA SPECIFICATION</h1>

<h2>5.1 Entity-Relationship Overview</h2>
<p>
  The SmartEdu PostgreSQL database is normalized to Third Normal Form (3NF) to eliminate update anomalies across semesters, sections, and subjects. UUID primary keys (<code>gen_random_uuid()</code>) are used consistently, with cascading or restricted foreign keys protecting referential integrity.
</p>
<div class="figure-wrap">
  ${svgErDiagram}
  <div class="figure-caption">Figure 5.1: Core Entity-Relationship (ER) Block Diagram</div>
</div>

<div class="page-break"></div>
<h2>5.2 Migration History (0001 to 0012)</h2>
<p>
  Schema evolution is managed deterministically through twelve sequential SQL migration files in <code>supabase/migrations/</code>, summarized in Table 5.1.
</p>
<div class="table-caption">Table 5.1: Supabase Database Migration Index (0001 to 0012)</div>
<table class="data-table">
  <tr><th>Migration File</th><th>Phase</th><th>Primary Purpose</th></tr>
  <tr><td><code>0001_initial_schema.sql</code></td><td>Phase 1–2</td><td>Core <code>departments</code>, <code>profiles</code>, <code>academic_years</code>, <code>semesters</code>, <code>sections</code>, <code>subjects</code>, <code>students</code>, <code>faculty</code>, <code>audit_logs</code>.</td></tr>
  <tr><td><code>0002_rls_policies.sql</code></td><td>Phase 2</td><td>Initial RLS enablement and helper functions for role checking.</td></tr>
  <tr><td><code>0003_phase3_rbac_hardening.sql</code></td><td>Phase 3</td><td>Prevents self-role escalation in <code>profiles</code>; locks HOD-only tables.</td></tr>
  <tr><td><code>0004_phase4_academic_management.sql</code></td><td>Phase 4</td><td>Adds <code>faculty_assignments</code>, unique assignment constraints, and subject configuration columns.</td></tr>
  <tr><td><code>0005_phase5_academic_records.sql</code></td><td>Phase 5</td><td>Adds <code>grading_configs</code>, <code>academic_submissions</code>, <code>student_subject_records</code>, <code>student_academic_records</code>, <code>backlogs</code>.</td></tr>
  <tr><td><code>0006_phase6_analytics_risk.sql</code></td><td>Phase 6</td><td>Adds <code>performance_category_configs</code>, <code>risk_prediction_configs</code>, <code>performance_predictions</code>.</td></tr>
  <tr><td><code>0007_phase6_prediction_details.sql</code></td><td>Phase 6</td><td>Extends predictions with calculation metadata, semester breakdown, and audit triggers.</td></tr>
  <tr><td><code>0008_phase7_interventions_reports.sql</code></td><td>Phase 7</td><td>Adds <code>faculty_interventions</code>, <code>intervention_history</code>, <code>report_generation_logs</code>.</td></tr>
  <tr><td><code>0009_phase8_notifications_email.sql</code></td><td>Phase 8</td><td>Adds <code>notifications</code>, <code>email_notifications</code>, <code>email_delivery_attempts</code>, idempotency keys.</td></tr>
  <tr><td><code>0010_phase9_demo_data_rls.sql</code></td><td>Phase 9</td><td>Adds <code>demo_batches</code>, <code>is_demo</code> flags, and batch-safe deletion RPC/RLS policies.</td></tr>
  <tr><td><code>0011_seed_rymec_3sem_students.sql</code></td><td>Data Seed</td><td>Seeds 150 verified RYMEC CSE students across Sections A, B, and C.</td></tr>
  <tr><td><code>0012_demo_rymec_sem1_to_4.sql</code></td><td>Demo Seed</td><td>Populates isolated Semesters 1–4 synthetic demo academic records (<code>is_demo = true</code>).</td></tr>
</table>

<div class="page-break"></div>
<h2>5.3 Core Academic &amp; Identity Table Specifications</h2>
<div class="table-caption">Table 5.2: Core Academic &amp; Identity Table Specifications</div>
<table class="data-table">
  <tr><th>Table Name</th><th>Key Columns &amp; Types</th><th>Constraints &amp; Indexes</th></tr>
  <tr><td><code>profiles</code></td><td><code>id (uuid PK)</code>, <code>email (text)</code>, <code>full_name (text)</code>, <code>role ('hod'|'admin'|'faculty')</code>, <code>is_active (bool)</code></td><td>FK to <code>auth.users(id)</code>; RLS blocks users from updating their own <code>role</code>.</td></tr>
  <tr><td><code>departments</code></td><td><code>id (uuid PK)</code>, <code>code (text)</code>, <code>name (text)</code>, <code>college_name (text)</code></td><td><code>UNIQUE(code)</code>; Default RYMEC CSE department.</td></tr>
  <tr><td><code>academic_years</code></td><td><code>id (uuid PK)</code>, <code>year_label (text)</code>, <code>is_current (bool)</code>, <code>is_active (bool)</code></td><td><code>UNIQUE(year_label)</code>; e.g., <code>2025-26</code>.</td></tr>
  <tr><td><code>semesters</code></td><td><code>id (uuid PK)</code>, <code>semester_number (int)</code>, <code>label (text)</code>, <code>is_active (bool)</code></td><td>Check <code>semester_number BETWEEN 1 AND 8</code>; <code>UNIQUE(semester_number)</code>.</td></tr>
  <tr><td><code>sections</code></td><td><code>id (uuid PK)</code>, <code>name (text)</code>, <code>department_id (uuid)</code>, <code>is_active (bool)</code></td><td>Supports Sections <code>A</code>, <code>B</code>, <code>C</code>; <code>UNIQUE(department_id, name)</code>.</td></tr>
  <tr><td><code>students</code></td><td><code>id (uuid PK)</code>, <code>usn (text)</code>, <code>full_name (text)</code>, <code>section_id (uuid)</code>, <code>current_semester (int)</code>, <code>academic_batch (text)</code>, <code>academic_status (text)</code>, <code>is_demo (bool)</code>, <code>demo_batch_id (uuid)</code></td><td><code>UNIQUE(usn)</code>; Check <code>current_semester BETWEEN 1 AND 8</code>; Index on <code>(is_demo, section_id)</code>.</td></tr>
  <tr><td><code>faculty</code></td><td><code>id (uuid PK)</code>, <code>profile_id (uuid)</code>, <code>faculty_code (text)</code>, <code>full_name (text)</code>, <code>official_email (text)</code>, <code>designation (text)</code>, <code>account_status (text)</code></td><td><code>UNIQUE(faculty_code)</code>, <code>UNIQUE(official_email)</code>; FK to <code>profiles</code>.</td></tr>
  <tr><td><code>subjects</code></td><td><code>id (uuid PK)</code>, <code>subject_code (text)</code>, <code>subject_name (text)</code>, <code>semester_id (uuid)</code>, <code>credits (numeric)</code>, <code>max_internal_marks</code>, <code>max_assignment_marks</code>, <code>max_external_marks</code>, <code>passing_marks</code></td><td><code>UNIQUE(subject_code, semester_id)</code>; Check marks &ge; 0.</td></tr>
  <tr><td><code>faculty_assignments</code></td><td><code>id (uuid PK)</code>, <code>faculty_id</code>, <code>subject_id</code>, <code>semester_id</code>, <code>section_id</code>, <code>academic_year_id</code>, <code>assigned_by</code>, <code>status</code></td><td><code>UNIQUE(subject_id, semester_id, section_id, academic_year_id)</code> preventing conflicting assignments per section.</td></tr>
  <tr><td><code>student_subject_records</code></td><td><code>id (uuid PK)</code>, <code>student_id</code>, <code>subject_id</code>, <code>semester_id</code>, <code>section_id</code>, <code>classes_conducted</code>, <code>classes_attended</code>, <code>internal_marks</code>, <code>assignment_marks</code>, <code>external_marks</code>, <code>total_marks</code>, <code>is_approved (bool)</code>, <code>is_demo (bool)</code></td><td>Check <code>classes_attended &lt;= classes_conducted</code>; Unique per student/subject/sem/year/is_demo.</td></tr>
  <tr><td><code>academic_submissions</code></td><td><code>id (uuid PK)</code>, <code>assignment_id</code>, <code>faculty_id</code>, <code>status ('Draft'|'Submitted'|'Approved'|'Rejected')</code>, <code>hod_remarks</code>, <code>reviewed_by</code>, <code>reviewed_at</code></td><td>Tracks submission lifecycle and locks approved rows from faculty edits.</td></tr>
  <tr><td><code>student_academic_records</code></td><td><code>id (uuid PK)</code>, <code>student_id</code>, <code>semester_id</code>, <code>sgpa</code>, <code>cgpa</code>, <code>avg_attendance</code>, <code>backlog_count</code>, <code>is_approved</code>, <code>is_demo</code></td><td>Semester-level summary used by Analytics, Risk Engine, and Student Profiles.</td></tr>
</table>

<div class="page-break"></div>
<h2>5.4 Analytics, Intervention, Notification &amp; Audit Table Specifications</h2>
<div class="table-caption">Table 5.3: Analytics, Intervention, Notification &amp; Audit Table Specifications</div>
<table class="data-table">
  <tr><th>Table Name</th><th>Key Columns &amp; Types</th><th>Constraints &amp; Purpose</th></tr>
  <tr><td><code>grading_configs</code></td><td><code>id (uuid PK)</code>, <code>department_id</code>, <code>scheme</code>, <code>is_verified (bool)</code>, <code>grade_scale (jsonb)</code>, <code>pass_criteria (jsonb)</code></td><td>Only HOD can toggle <code>is_verified</code>; prevents unverified SGPA calculation.</td></tr>
  <tr><td><code>backlogs</code></td><td><code>id (uuid PK)</code>, <code>student_id</code>, <code>subject_id</code>, <code>semester_id</code>, <code>status</code>, <code>attempt_count</code>, <code>is_demo</code></td><td>Tracks subject-wise active and cleared backlogs.</td></tr>
  <tr><td><code>performance_predictions</code></td><td><code>id (uuid PK)</code>, <code>student_id</code>, <code>semester_id</code>, <code>performance_category</code>, <code>risk_level</code>, <code>risk_score</code>, <code>explanation (jsonb)</code>, <code>is_demo</code></td><td>Stores explainable risk output and calculation snapshot timestamp.</td></tr>
  <tr><td><code>faculty_interventions</code></td><td><code>id (uuid PK)</code>, <code>student_id</code>, <code>faculty_id</code>, <code>intervention_type</code>, <code>reason</code>, <code>action_taken</code>, <code>follow_up_date</code>, <code>status</code>, <code>outcome</code>, <code>is_demo</code></td><td>Linked to <code>intervention_history</code> for status change auditability.</td></tr>
  <tr><td><code>intervention_history</code></td><td><code>id (uuid PK)</code>, <code>intervention_id</code>, <code>changed_by</code>, <code>previous_status</code>, <code>new_status</code>, <code>notes</code>, <code>created_at</code></td><td>Immutable log of every status or faculty reassignment update.</td></tr>
  <tr><td><code>notifications</code></td><td><code>id (uuid PK)</code>, <code>recipient_profile_id</code>, <code>subject</code>, <code>body</code>, <code>channel</code>, <code>is_read</code>, <code>created_at</code></td><td>In-app notifications shown in header bell and Notifications page.</td></tr>
  <tr><td><code>email_notifications</code></td><td><code>id (uuid PK)</code>, <code>assignment_id</code>, <code>faculty_id</code>, <code>recipient_email</code>, <code>status</code>, <code>provider_message_id</code>, <code>attempt_count</code>, <code>failure_reason</code>, <code>idempotency_key</code></td><td><code>UNIQUE(idempotency_key)</code> prevents duplicate assignment emails.</td></tr>
  <tr><td><code>audit_logs</code></td><td><code>id (uuid PK)</code>, <code>actor_profile_id</code>, <code>action</code>, <code>entity_type</code>, <code>entity_id</code>, <code>details (jsonb)</code>, <code>created_at</code></td><td>Tracks student deletions, approvals, grading updates, and demo batch actions.</td></tr>
  <tr><td><code>demo_batches</code></td><td><code>id (uuid PK)</code>, <code>batch_label</code>, <code>created_by</code>, <code>student_count</code>, <code>record_count</code>, <code>created_at</code></td><td>Enables safe batch-level deletion of synthetic demo records only.</td></tr>
</table>

<h2>5.5 Row Level Security (RLS) Policy Matrix &amp; SQL Pattern</h2>
<div class="table-caption">Table 5.4: Role-Based RLS Access Control Matrix</div>
<table class="data-table">
  <tr><th>Database Table</th><th>HOD</th><th>Admin</th><th>Faculty</th></tr>
  <tr><td><code>students</code></td><td>Full CRUD (Real &amp; Demo)</td><td>Select, Insert, Update, Delete</td><td>Select assigned sections only</td></tr>
  <tr><td><code>faculty</code> &amp; <code>faculty_assignments</code></td><td>Full CRUD</td><td>Select, Insert, Update</td><td>Select own assignments only</td></tr>
  <tr><td><code>grading_configs</code></td><td>Full CRUD + Verify</td><td>Read-only</td><td>Read-only</td></tr>
  <tr><td><code>student_subject_records</code></td><td>Full Read &amp; Approval</td><td>Read department records</td><td>CRUD only for assigned &amp; unapproved</td></tr>
  <tr><td><code>academic_submissions</code></td><td>Review, Approve, Reject</td><td>Read-only</td><td>Create/Submit own assignments</td></tr>
  <tr><td><code>faculty_interventions</code></td><td>Full Read &amp; Reassign</td><td>No private intervention edits</td><td>CRUD own assigned interventions</td></tr>
  <tr><td><code>email_notifications</code> &amp; <code>audit_logs</code></td><td>Full Read &amp; Retry</td><td>Restricted</td><td>Own email status only</td></tr>
</table>
<pre class="code-block">-- Representative PostgreSQL RLS helper &amp; policy pattern (0003_phase3_rbac_hardening.sql)
CREATE OR REPLACE FUNCTION public.get_user_role()
RETURNS text LANGUAGE sql STABLE SECURITY DEFINER AS $$
  SELECT role FROM public.profiles WHERE id = auth.uid();
$$;

-- Faculty can only view/edit subject records for their active assignments
CREATE POLICY "faculty_scoped_subject_records" ON public.student_subject_records
  FOR ALL USING (
    public.get_user_role() = 'hod'
    OR EXISTS (
      SELECT 1 FROM public.faculty_assignments fa
      JOIN public.faculty f ON f.id = fa.faculty_id
      WHERE f.profile_id = auth.uid()
        AND fa.subject_id = student_subject_records.subject_id
        AND fa.section_id = student_subject_records.section_id
        AND fa.semester_id = student_subject_records.semester_id
    )
  );</pre>

<!-- ==================== CHAPTER 6: MODULE IMPLEMENTATION ==================== -->
<div class="page-break"></div>
<h1 class="chapter-title">CHAPTER 6: DETAILED MODULE IMPLEMENTATION</h1>

<h2>6.1 Authentication, Session Persistence &amp; Role Routing</h2>
<p>
  Authentication is orchestrated by <code>src/context/AuthContext.tsx</code> using Supabase Auth (<code>supabase.auth.signInWithPassword</code>). Upon login, the client fetches the user’s authoritative profile from <code>public.profiles</code>. Public registration for privileged roles is disabled, and role redirection is handled deterministically by <code>getDefaultRouteForRole(role)</code> in <code>src/config/navigation.ts</code>: HOD users route to <code>/hod/dashboard</code>, Admin users to <code>/admin/dashboard</code>, and Faculty users to <code>/faculty/dashboard</code>. Unauthorized route attempts render <code>AccessDeniedPage.tsx</code>.
</p>
<div class="table-caption">Table 6.1: Application Routes &amp; Role Access Mapping</div>
<table class="data-table">
  <tr><th>Route Path</th><th>Component</th><th>Allowed Roles</th></tr>
  <tr><td><code>/hod/dashboard</code></td><td><code>HodDashboardPage</code></td><td>HOD</td></tr>
  <tr><td><code>/admin/dashboard</code></td><td><code>AdminDashboardPage</code></td><td>Admin</td></tr>
  <tr><td><code>/faculty/dashboard</code></td><td><code>FacultyDashboardPage</code></td><td>Faculty</td></tr>
  <tr><td><code>/students</code> &amp; <code>/students/:id</code></td><td><code>StudentManagementPage</code>, <code>StudentProfilePage</code></td><td>HOD, Admin (Profile also Faculty)</td></tr>
  <tr><td><code>/faculty-management</code>, <code>/faculty-assignments</code></td><td><code>FacultyManagementPage</code>, <code>FacultyAssignmentsPage</code></td><td>HOD, Admin</td></tr>
  <tr><td><code>/subjects</code>, <code>/semesters</code></td><td><code>SubjectManagementPage</code>, <code>AcademicConfigPage</code></td><td>HOD, Admin</td></tr>
  <tr><td><code>/my-assignments</code></td><td><code>MyAssignmentsPage</code></td><td>Faculty</td></tr>
  <tr><td><code>/academic-entry</code></td><td><code>AcademicEntryPage</code></td><td>Faculty, HOD</td></tr>
  <tr><td><code>/academic-records</code></td><td><code>AcademicRecordsPage</code></td><td>HOD, Admin, Faculty</td></tr>
  <tr><td><code>/grading-config</code>, <code>/submission-review</code></td><td><code>GradingConfigPage</code>, <code>SubmissionReviewPage</code></td><td>HOD</td></tr>
  <tr><td><code>/analytics</code>, <code>/reports</code>, <code>/notifications</code></td><td><code>AnalyticsPage</code>, <code>ReportsPage</code>, <code>NotificationsPage</code></td><td>HOD, Admin, Faculty</td></tr>
  <tr><td><code>/risk-prediction</code>, <code>/interventions</code></td><td><code>RiskPredictionPage</code>, <code>InterventionsPage</code></td><td>HOD, Faculty</td></tr>
  <tr><td><code>/email-history</code>, <code>/audit-logs</code></td><td><code>EmailHistoryPage</code>, <code>AuditLogsPage</code></td><td>HOD</td></tr>
  <tr><td><code>/demo-data</code>, <code>/settings</code></td><td><code>DemoDataPage</code>, <code>SettingsPage</code></td><td>HOD, Admin</td></tr>
</table>

<div class="page-break"></div>
<h2>6.2 HOD, Admin &amp; Faculty Dashboards</h2>
<ul>
  <li><strong>HOD Dashboard (<code>HodDashboardPage.tsx</code>):</strong> Displays live KPIs queried from Supabase—Total Students (150 real RYMEC students), Total Faculty, Pending Academic Submissions, High-Risk &amp; Active Interventions, plus quick actions for faculty provisioning, subject assignment, submission review, and audit logs. Supports switching between Real Data and Demo Data.</li>
  <li><strong>Admin Dashboard (<code>AdminDashboardPage.tsx</code>):</strong> Provides administrative metrics and quick links for student directory management, bulk CSV/Excel imports, subject/semester configuration, and permitted reports without exposing HOD-only grading approvals or audit logs.</li>
  <li><strong>Faculty Dashboard (<code>FacultyDashboardPage.tsx</code>):</strong> Scoped exclusively to the logged-in faculty member’s active assignments, showing assigned subjects, sections, pending draft/rejected submissions, and assigned student interventions.</li>
</ul>

<div class="page-break"></div>
<h2>6.3 Student &amp; Faculty Management Modules</h2>
<p>
  <code>StudentManagementPage.tsx</code> supports full CRUD operations for RYMEC CSE students across Sections A, B, and C and Semesters 1–8. It enforces unique USN validation (e.g., <code>3VC24CS001</code>), search by USN or name, pagination, bulk CSV/Excel import with row-level error reporting, CSV/Excel export, soft deactivation, and <strong>permanent deletion</strong> with a confirmation dialog and <code>STUDENT_DELETED</code> audit log entry. Clicking any student opens <code>StudentProfilePage.tsx</code>, displaying semester-by-semester SGPA/CGPA charts, attendance trends, subject marks, active backlogs, risk explanation, and intervention history.
</p>
<p>
  <code>FacultyManagementPage.tsx</code> enables HOD and authorized Admin users to provision new faculty accounts securely via the <code>create-faculty-account</code> Edge Function (using the Supabase Admin API server-side without ever storing plaintext passwords in database tables). <code>FacultyAssignmentsPage.tsx</code> allows assigning different faculty members to the same subject across Sections A, B, and C while preventing duplicate conflicting assignments.
</p>

<h2>6.4 Configurable Subjects, Semesters &amp; Grading Rules</h2>
<p>
  In <code>SubjectManagementPage.tsx</code> and <code>AcademicConfigPage.tsx</code>, authorized users configure academic years, semesters 1–8, sections A–C, subject codes, credits, and maximum marks for internal, assignment, and external assessments. <code>GradingConfigPage.tsx</code> allows the HOD to define percentage-to-grade-point bands and pass criteria. Until <code>is_verified</code> is explicitly enabled by the HOD, SGPA and pass/fail calculations remain in a safe <em>“Pending”</em> state.
</p>

<div class="page-break"></div>
<h2>6.5 Academic Data Entry, Bulk Import &amp; Approval Workflow</h2>
<p>
  <code>AcademicEntryPage.tsx</code> enables faculty (and HOD) to select an academic year, semester (1–8), section, and subject, search students by USN or name, and manually enter attendance (classes conducted &amp; attended) as well as internal, assignment, and external marks for every student across all semesters. Records can also be bulk-imported via CSV with row-level validation.
</p>
<p>
  Faculty save entries as <strong>Draft</strong> and submit them for approval. In <code>SubmissionReviewPage.tsx</code>, the HOD reviews submitted batches and either <strong>Approves</strong> (locking records from ordinary faculty edits and updating official <code>student_academic_records</code>) or <strong>Rejects</strong> with remarks so the faculty member can correct and resubmit.
</p>

<div class="page-break"></div>
<h2>6.6 SGPA, CGPA, Attendance &amp; Backlog Calculation Engine</h2>
<p>
  All core academic formulas reside in <code>src/lib/academicCalc.ts</code> as pure, unit-tested TypeScript functions.
</p>
<div class="callout">
  <strong>Mathematical Formulations Implemented in <code>academicCalc.ts</code>:</strong><br/>
  1. <strong>Attendance Percentage:</strong> <code>(Attended / Conducted) × 100</code> (returns <code>null</code> if conducted &le; 0 or attended &gt; conducted).<br/>
  2. <strong>Semester SGPA:</strong> <code>Σ (Subject Credits × Grade Point) / Σ (Registered Credits)</code> across valid subjects.<br/>
  3. <strong>Cumulative CGPA:</strong> <code>Σ (Approved Semester SGPA × Semester Credits) / Σ (Approved Semester Credits)</code> (excludes unapproved or missing semesters).
</div>
<pre class="code-block">// Excerpt from src/lib/academicCalc.ts
export function calculateAttendancePercentage(
  attended: number | null | undefined,
  conducted: number | null | undefined,
): number | null {
  if (attended == null || conducted == null) return null
  if (conducted &lt;= 0) return null
  if (attended &lt; 0 || attended &gt; conducted) return null
  return Number(((attended / conducted) * 100).toFixed(2))
}

export function calculateSemesterSgpa(
  items: SubjectEvaluationInput[],
  gradingConfig: GradingConfiguration | null,
) {
  if (!gradingConfig || !gradingConfig.is_verified || gradingConfig.grade_scale.length === 0) {
    return {
      status: 'pending', sgpa: null, totalCredits: 0, earnedCredits: 0,
      message: 'SGPA calculation pending — grading rules are not configured.', breakdown: [],
    }
  }
  // Weighted credit point summation across subjects
  ...
}</pre>
<div class="table-caption">Table 6.2: Worked Example of SGPA Calculation (Verified Grading Configuration)</div>
<table class="data-table">
  <tr><th>Subject Code</th><th>Credits (C)</th><th>Total Marks</th><th>Percentage</th><th>Grade Point (G)</th><th>Credit Points (C×G)</th></tr>
  <tr><td>SUB-301 (4 Cr)</td><td>4</td><td>92 / 100</td><td>92%</td><td>10 (O)</td><td>40.0</td></tr>
  <tr><td>SUB-302 (3 Cr)</td><td>3</td><td>25 / 100</td><td>25% (Fail)</td><td>0 (F)</td><td>0.0</td></tr>
  <tr><td colspan="5" style="text-align:right;"><strong>SGPA = (40.0 + 0.0) / (4 + 3) = 40 / 7</strong></td><td><strong>5.71</strong></td></tr>
</table>

<div class="page-break"></div>
<h2>6.7 Performance Analytics &amp; Explainable Risk Prediction Engine</h2>
<p>
  <code>AnalyticsPage.tsx</code> renders interactive Recharts visualizations (8-semester SGPA trend line chart, Section A/B/C comparison bar chart, subject-wise average marks, performance category donut chart, and risk distribution donut chart) using only approved records. <code>RiskPredictionPage.tsx</code> invokes <code>evaluateStudentAnalytics()</code> in <code>src/lib/riskEngine.ts</code>, which computes a bounded risk score (0–100) and assigns an explainable category and risk level using the configurable defaults shown in Table 6.3.
</p>
<div class="table-caption">Table 6.3: Default Configurable Performance Category &amp; Risk Thresholds</div>
<table class="data-table">
  <tr><th>Configuration Group</th><th>Parameter</th><th>Default Value</th><th>Impact / Rule</th></tr>
  <tr><td>Category Thresholds</td><td><code>excellent_min_cgpa</code> / <code>attendance</code></td><td>8.5 / 85%</td><td>Requires 0 active backlogs</td></tr>
  <tr><td>Category Thresholds</td><td><code>good_min_cgpa</code> / <code>attendance</code></td><td>7.0 / 75%</td><td>Requires 0 active backlogs</td></tr>
  <tr><td>Category Thresholds</td><td><code>average_min_cgpa</code> / <code>attendance</code></td><td>5.5 / 65%</td><td>Below this classifies as At Risk</td></tr>
  <tr><td>Risk Thresholds</td><td><code>critical_attendance</code> / <code>warning</code></td><td>65% / 75%</td><td>Adds +30 or +18 to risk score</td></tr>
  <tr><td>Risk Thresholds</td><td><code>low_sgpa_threshold</code> / <code>sgpa_drop</code></td><td>6.0 / 0.75</td><td>Adds +20 (low GPA) or +15 (drop)</td></tr>
  <tr><td>Risk Classification</td><td><code>high_risk_score_min</code> / <code>medium</code></td><td>60 / 30</td><td>High (&ge;60), Medium (30–59), Low (&lt;30)</td></tr>
</table>
<pre class="code-block">// Excerpt from src/lib/riskEngine.ts — Explainable Risk Scoring
if (input.avgAttendance != null) {
  if (input.avgAttendance &lt; riskCfg.critical_attendance) {
    score += 30
    riskReasons.push(\`Critical attendance (\${input.avgAttendance}% &lt; \${riskCfg.critical_attendance}%).\`)
  } else if (input.avgAttendance &lt; riskCfg.min_attendance_warning) {
    score += 18
    riskReasons.push(\`Low attendance (\${input.avgAttendance}% &lt; \${riskCfg.min_attendance_warning}%).\`)
  }
}
const boundedScore = Math.min(100, Math.max(0, Math.round(score)))</pre>

<div class="page-break"></div>
<h2>6.8 Faculty Interventions, Notifications &amp; Real SMTP Email Delivery</h2>
<p>
  <code>InterventionsPage.tsx</code> enables faculty and HOD to create support cases (Academic Counselling, Remedial Classes, Attendance Improvement, Backlog Assistance, Assignment Support, Performance Monitoring), track status transitions (<code>Pending → In Progress → Completed / Cancelled</code>), log follow-up dates, and monitor overdue follow-ups. Status changes automatically append to <code>intervention_history</code> and trigger in-app notifications in <code>NotificationsPage.tsx</code> and the header notification bell.
</p>
<p>
  For faculty subject assignments, <code>supabase/functions/send-assignment-email/index.ts</code> executes server-side in Deno, validates the caller’s JWT and HOD/Admin role, constructs the official RYMEC assignment email body, and dispatches it over TLS port 465 via Gmail SMTP (<code>SMTP_HOST</code>, <code>SMTP_PORT</code>, <code>SMTP_USER</code>, <code>SMTP_PASS</code>, <code>SMTP_FROM</code> stored in Supabase Secrets). Delivery attempts, message IDs, and errors are logged to <code>email_notifications</code> and viewable in <code>EmailHistoryPage.tsx</code> with one-click retry.
</p>
<div class="table-caption">Table 6.4: Supabase Edge Functions API &amp; Security Specification</div>
<table class="data-table">
  <tr><th>Edge Function</th><th>Trigger &amp; Caller</th><th>Server-Side Validation</th><th>Output &amp; Side Effects</th></tr>
  <tr><td><code>create-faculty-account</code></td><td>HOD / Authorized Admin</td><td>Verifies Bearer JWT, confirms caller role in <code>profiles</code></td><td>Creates Auth user via Admin API, inserts <code>profiles</code> + <code>faculty</code> row</td></tr>
  <tr><td><code>send-assignment-email</code></td><td>HOD Assignment / Retry</td><td>Verifies JWT, checks <code>idempotency_key</code> &amp; assignment existence</td><td>Sends via Gmail SMTP TLS 465; updates <code>email_notifications</code> status</td></tr>
</table>

<div class="page-break"></div>
<h2>6.9 Reports, Exports &amp; Demo Data Isolation</h2>
<p>
  <code>ReportsPage.tsx</code> and <code>src/lib/pdfReport.ts</code> generate institutional PDFs (via <code>jsPDF</code> + <code>jspdf-autotable</code>) and CSV/Excel spreadsheets (via <code>xlsx</code>) for student academic performance, attendance, subject marks, backlogs, risk predictions, and interventions. Every module—<code>HodDashboardPage</code>, <code>AcademicRecordsPage</code>, <code>AnalyticsPage</code>, <code>RiskPredictionPage</code>, <code>InterventionsPage</code>, <code>ReportsPage</code>, and <code>StudentProfilePage</code>—provides a <strong>Real Data | Demo Data</strong> toggle that isolates <code>is_demo = false</code> from <code>is_demo = true</code>, while <code>DemoDataPage.tsx</code> allows HOD/Admin to generate or safely delete synthetic demo batches.
</p>

<div class="page-break"></div>
<h2>6.10 UI/UX Screen Specifications &amp; RYMEC Dataset Summary</h2>
<p>
  All 24+ application screens follow a consistent minimalist light-theme design system built with Tailwind CSS and custom UI primitives (<code>Button</code>, <code>Card</code>, <code>Input</code>, <code>Label</code>, <code>Badge</code>, <code>Alert</code>), with optional dark-mode switching persisted in <code>ThemeContext.tsx</code>.
</p>
<div class="table-caption">Table 6.5: Summary of Core UI Screens &amp; Institutional Dataset</div>
<table class="data-table">
  <tr><th>Screen / Dataset</th><th>Key UI Controls &amp; Visual Elements</th><th>Data Source</th></tr>
  <tr><td>Login &amp; Forgot Password</td><td>Email/password inputs, show/hide password toggle, validation alerts, loading spinner</td><td>Supabase GoTrue Auth</td></tr>
  <tr><td>HOD Dashboard</td><td>4 KPI cards, Real/Demo toggle, 7 quick-action cards, department overview</td><td><code>students</code>, <code>faculty</code>, <code>academic_submissions</code></td></tr>
  <tr><td>Student Directory</td><td>USN/name search, semester &amp; section filters, CSV/Excel import, Add/Edit/Delete modals</td><td>150 RYMEC CSE students (Sections A, B, C)</td></tr>
  <tr><td>Academic Data Entry</td><td>Year/Sem/Section/Subject selectors, USN search, inline attendance &amp; marks table, CSV import</td><td><code>student_subject_records</code> (Draft/Submit)</td></tr>
  <tr><td>Performance Analytics</td><td>Recharts 8-semester SGPA line chart, Section A/B/C bar chart, Category &amp; Risk donuts</td><td>Approved <code>student_academic_records</code></td></tr>
  <tr><td>Demo Data Manager</td><td>Batch generator (Sem 1–8, Sec A–C), batch history table, safe batch-only deletion</td><td><code>demo_batches</code> &amp; <code>is_demo = true</code> rows</td></tr>
</table>

<div class="page-break"></div>
<h2>6.11 Worked Example: Academic Risk Prediction &amp; Categorization</h2>
<p>
  To illustrate the transparency of <code>evaluateStudentAnalytics()</code> in <code>src/lib/riskEngine.ts</code>, consider a student with an approved attendance of <strong>62%</strong>, <strong>2 active backlogs</strong>, a previous SGPA of <strong>7.40</strong>, and a current SGPA of <strong>5.80</strong>.
</p>
<div class="table-caption">Table 6.6: Worked Risk Score Computation for an At-Risk Student</div>
<table class="data-table">
  <tr><th>Evaluation Factor</th><th>Observed Value</th><th>Configured Rule</th><th>Score Contribution</th></tr>
  <tr><td>Attendance Percentage</td><td>62%</td><td>&lt; 65% (Critical Attendance)</td><td>+30</td></tr>
  <tr><td>Active Backlogs</td><td>2</td><td>1–2 Backlogs (+15 × 2)</td><td>+30</td></tr>
  <tr><td>Effective GPA</td><td>5.80</td><td>&lt; 6.00 (Low SGPA Threshold)</td><td>+20</td></tr>
  <tr><td>SGPA Drop Trend</td><td>7.40 → 5.80 (Δ 1.60)</td><td>Drop &ge; 0.75</td><td>+15</td></tr>
  <tr><td colspan="3" style="text-align:right;"><strong>Total Bounded Risk Score = min(100, 95)</strong></td><td><strong>95 / 100 (High Risk)</strong></td></tr>
</table>
<p>
  Because the bounded score (95) exceeds <code>high_risk_score_min</code> (60), the student is classified as <strong>High Risk</strong> and placed in the <strong>At Risk</strong> performance category with four human-readable explanation strings and a recommended intervention of immediate academic counselling and remedial attendance monitoring.
</p>

<!-- ==================== CHAPTER 7: TESTING & VERIFICATION ==================== -->
<div class="page-break"></div>
<h1 class="chapter-title">CHAPTER 7: SYSTEM TESTING &amp; VERIFICATION</h1>

<h2>7.1 Testing Strategy</h2>
<p>
  SmartEdu underwent multi-layered verification covering: (1) automated Node.js unit tests for academic formulas and risk scoring; (2) TypeScript strict compilation (<code>tsc -b</code>) and Vite production bundling; (3) static linting via <code>oxlint</code>; (4) live Supabase PostgreSQL RLS verification across HOD, Admin, and Faculty roles; and (5) live SMTP email dispatch testing.
</p>

<div class="page-break"></div>
<h2>7.2 Automated Unit Test Suite</h2>
<p>
  Executed via <code>node --test src/lib/academicCalc.test.ts src/lib/riskEngine.test.ts</code>, all 8 unit tests passed with zero failures or skipped assertions (Table 7.1).
</p>
<div class="table-caption">Table 7.1: Automated Unit Test Cases &amp; Execution Results (8/8 Passed)</div>
<table class="data-table">
  <tr><th>#</th><th>Test Case Description</th><th>Module</th><th>Result</th></tr>
  <tr><td>1</td><td><code>calculateAttendancePercentage</code> handles valid, zero, and invalid inputs</td><td><code>academicCalc.ts</code></td><td><strong>PASS</strong></td></tr>
  <tr><td>2</td><td><code>calculateSemesterSgpa</code> returns pending when grading rules are missing or unverified</td><td><code>academicCalc.ts</code></td><td><strong>PASS</strong></td></tr>
  <tr><td>3</td><td><code>calculateSemesterSgpa</code> and <code>evaluateSubjectResult</code> work with verified grading config</td><td><code>academicCalc.ts</code></td><td><strong>PASS</strong></td></tr>
  <tr><td>4</td><td><code>calculateCumulativeCgpa</code> ignores unapproved or missing semesters</td><td><code>academicCalc.ts</code></td><td><strong>PASS</strong></td></tr>
  <tr><td>5</td><td><code>evaluateSubjectResult</code> returns pending when marks are missing instead of treating as zero</td><td><code>academicCalc.ts</code></td><td><strong>PASS</strong></td></tr>
  <tr><td>6</td><td><code>evaluateStudentAnalytics</code> classifies Excellent student with 0 backlogs</td><td><code>riskEngine.ts</code></td><td><strong>PASS</strong></td></tr>
  <tr><td>7</td><td><code>evaluateStudentAnalytics</code> identifies High Risk student with low attendance, backlogs, and SGPA drop</td><td><code>riskEngine.ts</code></td><td><strong>PASS</strong></td></tr>
  <tr><td>8</td><td><code>evaluateStudentAnalytics</code> returns Insufficient Academic Data when all metrics are missing</td><td><code>riskEngine.ts</code></td><td><strong>PASS</strong></td></tr>
</table>

<div class="page-break"></div>
<h2>7.3 Comprehensive End-to-End &amp; Security Test Matrix</h2>
<div class="table-caption">Table 7.2: Comprehensive End-to-End &amp; Security Test Matrix</div>
<table class="data-table">
  <tr><th>Test ID</th><th>Scenario Tested</th><th>Expected Behavior</th><th>Status</th></tr>
  <tr><td>TC-AUTH-01</td><td>HOD / Admin / Faculty login</td><td>Validates credentials via Supabase Auth; redirects to role dashboard</td><td><strong>PASS</strong></td></tr>
  <tr><td>TC-AUTH-02</td><td>Unauthorized route access</td><td>Faculty opening <code>/audit-logs</code> sees Access Denied page</td><td><strong>PASS</strong></td></tr>
  <tr><td>TC-RLS-01</td><td>Faculty reads unassigned section</td><td>PostgreSQL RLS filters out records outside <code>faculty_assignments</code></td><td><strong>PASS</strong></td></tr>
  <tr><td>TC-RLS-02</td><td>User attempts role self-escalation</td><td>RLS rejects update to <code>profiles.role</code></td><td><strong>PASS</strong></td></tr>
  <tr><td>TC-STU-01</td><td>Add &amp; delete student permanently</td><td>Unique USN enforced; delete removes row &amp; logs <code>STUDENT_DELETED</code></td><td><strong>PASS</strong></td></tr>
  <tr><td>TC-FAC-01</td><td>Assign same subject to A, B, C</td><td>Independent faculty allowed per section; duplicates blocked</td><td><strong>PASS</strong></td></tr>
  <tr><td>TC-MAIL-01</td><td>Assignment email dispatch</td><td><code>send-assignment-email</code> sends via Gmail SMTP &amp; logs <code>Sent</code></td><td><strong>PASS</strong></td></tr>
  <tr><td>TC-ACAD-01</td><td>Manual marks entry across Sem 1–8</td><td>Faculty/HOD enters marks; bounds &gt; max rejected</td><td><strong>PASS</strong></td></tr>
  <tr><td>TC-APPR-01</td><td>HOD approves / rejects submission</td><td>Approved locks record; rejected returns with remarks</td><td><strong>PASS</strong></td></tr>
  <tr><td>TC-DEMO-01</td><td>Real vs. Demo data isolation</td><td><code>is_demo</code> toggle keeps official KPIs &amp; exports strictly clean</td><td><strong>PASS</strong></td></tr>
</table>

<h2>7.4 Production Build, Lint &amp; Deployment Verification</h2>
<div class="table-caption">Table 7.3: Production Build, Lint &amp; Deployment Verification</div>
<table class="data-table">
  <tr><th>Verification Area</th><th>Check / Command Executed</th><th>Observed Outcome</th></tr>
  <tr><td>TypeScript &amp; Production Bundle</td><td><code>npm run build</code> (<code>tsc -b &amp;&amp; vite build</code>)</td><td>Exited 0; generated chunked production assets in <code>dist/</code></td></tr>
  <tr><td>Static Lint Analysis</td><td><code>npm run lint</code> (<code>oxlint</code> across 53 files)</td><td>0 errors (27 non-blocking hook/export warnings)</td></tr>
  <tr><td>Database Migrations</td><td>Migrations <code>0001</code>–<code>0012</code> applied on project <code>axdhgboplvxyjxlkcwbg</code></td><td>All tables, indexes, constraints &amp; 150 RYMEC students active</td></tr>
  <tr><td>Edge Functions</td><td><code>send-assignment-email</code> &amp; <code>create-faculty-account</code> deployed</td><td>Active on Supabase Edge Runtime with Gmail SMTP secrets</td></tr>
  <tr><td>Production Hosting</td><td><code>npx vercel --prod --yes</code></td><td>Ready at <code>https://smartedu-mu.vercel.app</code></td></tr>
</table>

<!-- ==================== CHAPTER 8: DEPLOYMENT & USER MANUAL ==================== -->
<div class="page-break"></div>
<h1 class="chapter-title">CHAPTER 8: DEPLOYMENT &amp; USER MANUAL</h1>

<h2>8.1 GitHub &amp; Vercel Production Deployment</h2>
<p>
  The SmartEdu codebase is version-controlled in GitHub at <code>https://github.com/santosh-y/SmartEDU.git</code> (branch <code>main</code>). Production builds are deployed to Vercel (<code>https://smartedu-mu.vercel.app</code>) using <code>vercel.json</code> SPA rewrite rules so deep links such as <code>/students</code> or <code>/analytics</code> resolve cleanly on page refresh.
</p>

<div class="page-break"></div>
<h2>8.2 Supabase Database, Secrets &amp; Edge Function Configuration</h2>
<p>
  The backend runs on Supabase project reference <code>axdhgboplvxyjxlkcwbg</code>. Only two public client variables—<code>VITE_SUPABASE_URL</code> and <code>VITE_SUPABASE_ANON_KEY</code>—are exposed to the frontend build via Vercel Environment Variables. Sensitive credentials (<code>SUPABASE_SERVICE_ROLE_KEY</code>, <code>SMTP_HOST</code>, <code>SMTP_PORT</code>, <code>SMTP_USER</code>, <code>SMTP_PASS</code>, <code>SMTP_FROM</code>) are stored exclusively in encrypted Supabase Edge Function Secrets.
</p>

<h2>8.3 Role-Wise Operational Guide</h2>
<ol>
  <li><strong>HOD Workflow:</strong> Log in at <code>/login</code> → Verify grading rules in <em>Grading Rules</em> → Provision faculty in <em>Faculty Management</em> → Assign faculty to subjects &amp; sections in <em>Faculty Assignments</em> (triggers real email) → Review faculty submissions in <em>Submission Review</em> → Monitor <em>Performance Analytics</em>, <em>Risk Prediction</em>, <em>Email History</em>, and <em>Audit Logs</em>.</li>
  <li><strong>Admin Workflow:</strong> Manage student directory (add, edit, CSV/Excel import, delete) in <em>Students</em> → Configure subjects, semesters, and sections → Generate administrative exports in <em>Reports</em> → Manage isolated demo batches in <em>Demo Data</em>.</li>
  <li><strong>Faculty Workflow:</strong> View assigned classes in <em>My Assignments</em> → Enter attendance and marks across Semesters 1–8 in <em>Academic Data Entry</em> → Submit records for HOD approval → Track at-risk students and log follow-ups in <em>Faculty Interventions</em>.</li>
</ol>

<!-- ==================== CHAPTER 9: CONCLUSION & FUTURE SCOPE ==================== -->
<div class="page-break"></div>
<h1 class="chapter-title">CHAPTER 9: CONCLUSION &amp; FUTURE ENHANCEMENTS</h1>

<h2>9.1 Conclusion</h2>
<p>
  <strong>SmartEdu – VTU Student Academic Performance Analytics and Risk Prediction System</strong> successfully delivers a secure, full-stack academic governance platform tailored for the Department of Computer Science and Engineering at RYMEC, Ballari. By combining PostgreSQL Row Level Security, configurable VTU grading rules, Draft-to-Approval academic workflows, automated SMTP faculty notifications, explainable risk prediction, closed-loop intervention tracking, and strict Real vs. Demo data isolation, the system eliminates manual spreadsheet errors and empowers faculty to support at-risk students before end-semester examinations.
</p>

<h2>9.2 Known Limitations &amp; Institutional Safeguards</h2>
<ul>
  <li>Official VTU 2022 Scheme grade boundaries and pass marks must be explicitly verified and saved by the HOD in <em>Grading Rules</em> before official SGPA/CGPA calculations activate.</li>
  <li>The current risk engine uses a deterministic, configurable rule-based scoring system rather than a trained statistical machine learning model, ensuring full explainability without requiring multi-year historical training datasets.</li>
</ul>

<h2>9.3 Future Enhancements</h2>
<ul>
  <li><strong>Machine Learning Risk Models:</strong> Once multi-year approved cohorts accumulate, train and cross-validate logistic regression or gradient-boosted models alongside the rule-based engine.</li>
  <li><strong>Student &amp; Parent Self-Service Portal:</strong> Read-only authenticated portal for students and parents to view approved attendance, SGPA/CGPA progress, and scheduled counselling sessions.</li>
  <li><strong>Automated Semester Result Ingestion:</strong> Direct OCR/PDF parser for official VTU result sheets to cross-verify external marks automatically.</li>
</ul>

<!-- ==================== APPENDIX A & REFERENCES ==================== -->
<div class="page-break"></div>
<h1 class="chapter-title">APPENDIX A: PROJECT FILE INVENTORY</h1>
<div class="table-caption">Table A.1: Key Source &amp; Backend Files in SmartEdu</div>
<table class="data-table">
  <tr><th>File Path</th><th>Responsibility</th></tr>
  <tr><td><code>src/App.tsx</code></td><td>Root router, role-guarded routes, Auth &amp; Theme providers</td></tr>
  <tr><td><code>src/config/college.ts</code> &amp; <code>navigation.ts</code></td><td>RYMEC VTU constants, sidebar navigation, role route mapping</td></tr>
  <tr><td><code>src/context/AuthContext.tsx</code></td><td>Supabase session listener, profile role hydration, login/logout</td></tr>
  <tr><td><code>src/lib/academicCalc.ts</code> &amp; <code>academicCalc.test.ts</code></td><td>Attendance, SGPA, CGPA, backlog formulas &amp; unit tests</td></tr>
  <tr><td><code>src/lib/riskEngine.ts</code> &amp; <code>riskEngine.test.ts</code></td><td>Explainable risk prediction &amp; performance categorization + tests</td></tr>
  <tr><td><code>src/lib/pdfReport.ts</code> &amp; <code>audit.ts</code></td><td>Institutional PDF generator &amp; audit logging helper</td></tr>
  <tr><td><code>src/pages/HodDashboardPage.tsx</code>, <code>AdminDashboardPage.tsx</code>, <code>FacultyDashboardPage.tsx</code></td><td>Role-specific operational overview dashboards</td></tr>
  <tr><td><code>src/pages/StudentManagementPage.tsx</code> &amp; <code>StudentProfilePage.tsx</code></td><td>Student CRUD, CSV/Excel import/export, permanent delete, 8-sem profile</td></tr>
  <tr><td><code>src/pages/FacultyManagementPage.tsx</code> &amp; <code>FacultyAssignmentsPage.tsx</code></td><td>Faculty provisioning &amp; section-wise subject assignment + email trigger</td></tr>
  <tr><td><code>src/pages/AcademicEntryPage.tsx</code> &amp; <code>SubmissionReviewPage.tsx</code></td><td>Manual/CSV marks &amp; attendance entry across Sem 1–8 + HOD approval</td></tr>
  <tr><td><code>src/pages/AnalyticsPage.tsx</code> &amp; <code>RiskPredictionPage.tsx</code></td><td>Recharts visualizations &amp; explainable risk scoring</td></tr>
  <tr><td><code>src/pages/InterventionsPage.tsx</code> &amp; <code>ReportsPage.tsx</code></td><td>Student support workflow &amp; PDF/CSV/Excel report exports</td></tr>
  <tr><td><code>supabase/functions/send-assignment-email/index.ts</code></td><td>Deno Edge Function for Gmail SMTP faculty email delivery</td></tr>
  <tr><td><code>supabase/functions/create-faculty-account/index.ts</code></td><td>Deno Edge Function for secure server-side faculty Auth creation</td></tr>
  <tr><td><code>supabase/migrations/0001..0012.sql</code></td><td>Complete PostgreSQL schema, RLS policies, and RYMEC student seeds</td></tr>
</table>

<h1 class="chapter-title" style="margin-top:22px;">APPENDIX B: DEPLOYMENT &amp; CSV IMPORT SPECIFICATIONS</h1>
<h2>B.1 Build, Test, Supabase &amp; Vercel Commands</h2>
<pre class="code-block"># 1. Install dependencies &amp; verify TypeScript + Vite production build
npm install
npm run build

# 2. Run static analysis (oxlint) and automated unit tests
npm run lint
node --test src/lib/academicCalc.test.ts src/lib/riskEngine.test.ts

# 3. Deploy Edge Functions &amp; configure SMTP secrets (Supabase CLI)
npx supabase link --project-ref axdhgboplvxyjxlkcwbg
npx supabase functions deploy send-assignment-email
npx supabase functions deploy create-faculty-account

# 4. Deploy frontend to Vercel Production
npx vercel --prod --yes</pre>

<h2>B.2 CSV Import &amp; PDF Export Schema</h2>
<div class="table-caption">Table B.1: Supported CSV Import Column Formats</div>
<table class="data-table">
  <tr><th>Import Type</th><th>Required / Supported CSV Columns</th><th>Validation Rules</th></tr>
  <tr><td>Student Directory Import</td><td><code>usn</code>, <code>full_name</code>, <code>section</code>, <code>current_semester</code>, <code>admission_year</code>, <code>academic_batch</code>, <code>email</code></td><td>Unique USN; Semester 1–8; Section A, B, or C</td></tr>
  <tr><td>Marks &amp; Attendance Import</td><td><code>usn</code>, <code>classes_conducted</code>, <code>classes_attended</code>, <code>internal_marks</code>, <code>assignment_marks</code>, <code>external_marks</code></td><td>Attended &le; Conducted; Marks &le; Configured Max</td></tr>
</table>

<div class="page-break"></div>
<h1 class="chapter-title">REFERENCES &amp; BIBLIOGRAPHY</h1>
<ol>
  <li>Visvesvaraya Technological University (VTU), <em>2022 Scheme Academic Regulations &amp; CBCS Evaluation Guidelines</em>, Belagavi, Karnataka.</li>
  <li>React Team, <em>React 19 Documentation – Hooks, Context API, and Concurrent Rendering</em>, https://react.dev.</li>
  <li>Microsoft Corporation, <em>TypeScript Handbook &amp; Strict Type Checking</em>, https://www.typescriptlang.org/docs.</li>
  <li>Supabase Inc., <em>PostgreSQL Row Level Security (RLS), GoTrue Auth, and Deno Edge Functions</em>, https://supabase.com/docs.</li>
  <li>Recharts Contributors, <em>Composable Charting Library for React</em>, https://recharts.org.</li>
  <li>Parallax / jsPDF Team, <em>jsPDF &amp; jsPDF-AutoTable Client-Side PDF Generation</em>, https://github.com/parallax/jsPDF.</li>
  <li>SheetJS LLC, <em>SheetJS Community Edition (XLSX) Spreadsheet Parser and Writer</em>, https://sheetjs.com.</li>
  <li>Vercel Inc., <em>Vite &amp; Vercel Edge Network Deployment Documentation</em>, https://vercel.com/docs.</li>
</ol>

</body>
</html>
`

fs.writeFileSync(outHtmlPath, html, 'utf8')
console.log('Generated HTML report at:', outHtmlPath)
