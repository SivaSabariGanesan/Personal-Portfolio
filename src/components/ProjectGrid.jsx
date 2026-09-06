// src/components/ProjectGrid.jsx
import React from 'react';
import { ArrowUpRight, ArrowRight, CheckCircle2, QrCode, Shield, Activity, RefreshCw } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function ProjectGrid() {
  return (
    <section id="work" className="py-16 md:py-24 border-b border-[#292C33]">
      <div className="max-w-6xl mx-auto px-4 md:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-16">
          <div>
            <div className="code-label text-[#6F737D] mb-2">002 — PORTFOLIO</div>
            <h2 className="text-2xl sm:text-3xl font-bold text-[#E8E8EA] font-sans">
              <span className="text-[#9B8AFB] font-mono mr-1.5">#</span>selected work
            </h2>
            <p className="text-sm text-[#A1A4AD] mt-1 font-sans">
              Things I've built, shipped, broken, fixed, and learned from.
            </p>
          </div>

          <Link
            to="/projects"
            className="inline-flex items-center gap-1.5 text-xs font-mono text-[#A1A4AD] hover:text-[#9B8AFB] transition-colors"
          >
            <span>View all projects</span>
            <ArrowRight size={13} />
          </Link>
        </div>

        {/* =======================================================
            PROJECT 01: TITANIUM FEST
            Layout: Header + Full-Width Software Dashboard UI + Details Beside
            ======================================================= */}
        <article className="border border-[#292C33] bg-[#14161A] rounded-lg p-6 sm:p-8 mb-16 hover:border-[#383C45] transition-colors">
          <div className="flex flex-wrap items-center justify-between gap-4 pb-6 border-b border-[#292C33]">
            <div>
              <span className="code-label text-[#9B8AFB]">01 // WEB PLATFORM</span>
              <h3 className="text-xl sm:text-2xl font-bold text-[#E8E8EA] mt-1 font-sans">
                Titanium Fest
              </h3>
              <p className="text-xs sm:text-sm text-[#A1A4AD] mt-0.5">
                Full-stack event platform handling 13,000+ user signups with PayU &amp; QR verification.
              </p>
            </div>

            <div className="flex items-center gap-3">
              <a
                href="https://titaniumfest.com"
                target="_blank"
                rel="noreferrer"
                className="btn-action text-xs py-1.5 px-3"
              >
                <span>Live platform</span>
                <ArrowUpRight size={13} />
              </a>
              <a
                href="https://github.com/SivaSabariGanesan"
                target="_blank"
                rel="noreferrer"
                className="btn-ghost text-xs py-1.5 px-2.5"
              >
                <span>GitHub</span>
                <ArrowUpRight size={13} />
              </a>
            </div>
          </div>

          {/* Real Software UI Mockup: Registration & Ticket Validation Dashboard */}
          <div className="my-6 rounded border border-[#292C33] bg-[#0D0E11] p-4 font-mono text-xs overflow-hidden">
            {/* Mockup Toolbar */}
            <div className="flex items-center justify-between pb-3 mb-3 border-b border-[#292C33] text-[11px] text-[#6F737D]">
              <div className="flex items-center gap-2">
                <span className="text-[#55D68A]">● LIVE SYNC</span>
                <span>/admin/gatepass-validation</span>
              </div>
              <div className="flex items-center gap-3">
                <span>GATE: ALPHA-01</span>
                <span>LATENCY: 42ms</span>
              </div>
            </div>

            {/* Mockup Internal Grid */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="border border-[#292C33] bg-[#14161A] p-3 rounded">
                <div className="text-[10px] text-[#6F737D] uppercase">Registered Attendees</div>
                <div className="text-lg font-bold text-[#E8E8EA] mt-1">13,420</div>
                <div className="text-[10px] text-[#55D68A] mt-1">↑ 100% capacity filled</div>
              </div>
              <div className="border border-[#292C33] bg-[#14161A] p-3 rounded">
                <div className="text-[10px] text-[#6F737D] uppercase">QR Passes Scanned</div>
                <div className="text-lg font-bold text-[#E8E8EA] mt-1">4,710 / 4,710</div>
                <div className="text-[10px] text-[#9B8AFB] mt-1">Real-time gate pass sync</div>
              </div>
              <div className="border border-[#292C33] bg-[#14161A] p-3 rounded">
                <div className="text-[10px] text-[#6F737D] uppercase">PayU Webhook Status</div>
                <div className="text-lg font-bold text-[#55D68A] mt-1">1,940 OK (0 FAIL)</div>
                <div className="text-[10px] text-[#6F737D] mt-1">Automated receipt dispatch</div>
              </div>
            </div>
          </div>

          {/* Context & Technical Specifications */}
          <div className="grid grid-cols-1 md:grid-cols-12 gap-6 pt-4 text-xs font-sans">
            <div className="md:col-span-6">
              <h4 className="code-label mb-2">WHAT IT IS</h4>
              <p className="text-[#A1A4AD] leading-relaxed">
                Engineered for Rajalakshmi Engineering College to replace physical ticketing bottlenecks.
                Handled concurrent registrations, high-frequency PayU payment webhooks, and sub-second
                QR token verification at symposium check-in booths.
              </p>
            </div>

            <div className="md:col-span-3">
              <h4 className="code-label mb-2">TECH STACK</h4>
              <div className="flex flex-wrap gap-1.5 font-mono">
                <span className="tag-tech">Next.js</span>
                <span className="tag-tech">PostgreSQL</span>
                <span className="tag-tech">PayU</span>
                <span className="tag-tech">QR Auth</span>
                <span className="tag-tech">JWT</span>
              </div>
            </div>

            <div className="md:col-span-3">
              <h4 className="code-label mb-2">SCALE &amp; RESULTS</h4>
              <ul className="flex flex-col gap-1 font-mono text-[#E8E8EA]">
                <li>• 13,000+ total users</li>
                <li>• 4,700+ event entries</li>
                <li>• 0 duplicate admissions</li>
              </ul>
            </div>
          </div>
        </article>


        {/* =======================================================
            PROJECT 02: KIOSK WEB APPLICATION
            Layout: Asymmetric Split (Text LEFT, Large UI RIGHT)
            ======================================================= */}
        <article className="border border-[#292C33] bg-[#14161A] rounded-lg p-6 sm:p-8 mb-16 hover:border-[#383C45] transition-colors">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            
            {/* Left Side: Technical Story */}
            <div className="lg:col-span-5 flex flex-col justify-between">
              <div>
                <span className="code-label text-[#9B8AFB]">02 // REAL-TIME SYSTEM</span>
                <h3 className="text-xl sm:text-2xl font-bold text-[#E8E8EA] mt-1 mb-2 font-sans">
                  Kiosk Web Application
                </h3>
                <p className="text-xs sm:text-sm text-[#A1A4AD] mb-6 font-sans">
                  Browser-based digital kiosk with WebSocket + Redis transaction pipeline.
                </p>

                <h4 className="code-label mb-2">WHAT IT IS</h4>
                <p className="text-xs text-[#A1A4AD] leading-relaxed mb-6 font-sans">
                  Self-service campus ordering kiosk engineered with zero-latency inventory locks.
                  Uses Redis pub/sub and WebSockets to synchronize order statuses across customer terminals
                  and fulfillment screens concurrently.
                </p>

                <h4 className="code-label mb-2">TECH STACK</h4>
                <div className="flex flex-wrap gap-1.5 font-mono mb-6">
                  <span className="tag-tech">React.js</span>
                  <span className="tag-tech">Django</span>
                  <span className="tag-tech">Redis Pub/Sub</span>
                  <span className="tag-tech">WebSockets</span>
                  <span className="tag-tech">Razorpay</span>
                </div>
              </div>

              <div>
                <a
                  href="https://github.com/SivaSabariGanesan"
                  target="_blank"
                  rel="noreferrer"
                  className="btn-action text-xs py-1.5 px-3 inline-flex items-center gap-1.5"
                >
                  <span>Inspect repository</span>
                  <ArrowUpRight size={13} />
                </a>
              </div>
            </div>

            {/* Right Side: Real Software Interface Preview */}
            <div className="lg:col-span-7">
              <div className="rounded border border-[#292C33] bg-[#0D0E11] p-4 font-mono text-xs overflow-hidden">
                <div className="flex items-center justify-between pb-3 mb-3 border-b border-[#292C33] text-[11px] text-[#6F737D]">
                  <span className="text-[#55D68A]">● SOCKET: CONNECTED</span>
                  <span>QUEUE: ACTIVE [4 ORDERS]</span>
                </div>

                {/* Software Interface Screen */}
                <div className="space-y-2">
                  <div className="flex items-center justify-between p-2.5 rounded bg-[#14161A] border border-[#292C33]">
                    <div>
                      <div className="text-[#E8E8EA] font-semibold">ORD_8921 — Standard Student Meal</div>
                      <div className="text-[10px] text-[#6F737D]">Terminal #04 • Paid via Razorpay UPI</div>
                    </div>
                    <span className="px-2 py-0.5 rounded text-[10px] bg-[#191B20] text-[#55D68A] border border-[#292C33]">
                      DISPATCHED
                    </span>
                  </div>

                  <div className="flex items-center justify-between p-2.5 rounded bg-[#14161A] border border-[#292C33]">
                    <div>
                      <div className="text-[#E8E8EA] font-semibold">ORD_8922 — Lab Access Badge + Pass</div>
                      <div className="text-[10px] text-[#6F737D]">Terminal #02 • Token Generated</div>
                    </div>
                    <span className="px-2 py-0.5 rounded text-[10px] bg-[#191B20] text-[#9B8AFB] border border-[#292C33]">
                      PRINTING
                    </span>
                  </div>

                  <div className="flex items-center justify-between p-2.5 rounded bg-[#14161A] border border-[#292C33]">
                    <div>
                      <div className="text-[#E8E8EA] font-semibold">ORD_8923 — Stationery Checkout Bundle</div>
                      <div className="text-[10px] text-[#6F737D]">Terminal #01 • Redis Key Lock OK</div>
                    </div>
                    <span className="px-2 py-0.5 rounded text-[10px] bg-[#191B20] text-[#E8E8EA] border border-[#292C33]">
                      QUEUED
                    </span>
                  </div>
                </div>

                <div className="mt-3 pt-2 border-t border-[#292C33] flex items-center justify-between text-[10px] text-[#6F737D]">
                  <span>CONCURRENCY LOCK: ENABLED</span>
                  <span>REDIS SYNC: 18ms</span>
                </div>
              </div>
            </div>

          </div>
        </article>


        {/* =======================================================
            PROJECT 03: PMS DEVS
            Layout: Asymmetric Reverse (Large UI FIRST, Details Underneath)
            ======================================================= */}
        <article className="border border-[#292C33] bg-[#14161A] rounded-lg p-6 sm:p-8 hover:border-[#383C45] transition-colors">
          <div className="flex items-center justify-between mb-4">
            <div>
              <span className="code-label text-[#9B8AFB]">03 // WORKFLOW ARCHITECTURE</span>
              <h3 className="text-xl sm:text-2xl font-bold text-[#E8E8EA] mt-1 font-sans">
                PMS Devs
              </h3>
            </div>
            <a
              href="https://github.com/SivaSabariGanesan"
              target="_blank"
              rel="noreferrer"
              className="btn-ghost text-xs py-1.5 px-3 flex items-center gap-1"
            >
              <span>GitHub</span>
              <ArrowUpRight size={13} />
            </a>
          </div>

          <p className="text-xs sm:text-sm text-[#A1A4AD] mb-6 font-sans">
            Modular project management system with fine-grained role-based access control (RBAC).
          </p>

          {/* Large Software UI First: Kanban / Access Control Matrix */}
          <div className="rounded border border-[#292C33] bg-[#0D0E11] p-4 font-mono text-xs overflow-hidden mb-6">
            <div className="flex items-center justify-between pb-3 mb-3 border-b border-[#292C33] text-[11px] text-[#6F737D]">
              <span>WORKSPACE: REC_DEVELOPERS // SPRINT_14</span>
              <span>RBAC ROLES: [MENTOR, PRESIDENT, VP, LEAD]</span>
            </div>

            {/* Columns Layout */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <div className="border border-[#292C33] bg-[#14161A] p-3 rounded">
                <div className="text-[10px] text-[#6F737D] mb-2 font-bold">BACKLOG (08)</div>
                <div className="p-2 rounded bg-[#0D0E11] border border-[#292C33] text-[11px] mb-2 text-[#E8E8EA]">
                  JWT Refresh Interceptor Bug
                  <div className="text-[9px] text-[#9B8AFB] mt-1">LEAD ASSIGNED</div>
                </div>
                <div className="p-2 rounded bg-[#0D0E11] border border-[#292C33] text-[11px] text-[#E8E8EA]">
                  PostgreSQL Index Optimization
                  <div className="text-[9px] text-[#6F737D] mt-1">UNASSIGNED</div>
                </div>
              </div>

              <div className="border border-[#292C33] bg-[#14161A] p-3 rounded">
                <div className="text-[10px] text-[#9B8AFB] mb-2 font-bold">IN REVIEW (03)</div>
                <div className="p-2 rounded bg-[#0D0E11] border border-[#292C33] text-[11px] text-[#E8E8EA]">
                  FastAPI Migration Spec v2
                  <div className="text-[9px] text-[#55D68A] mt-1">MENTOR APPROVAL PENDING</div>
                </div>
              </div>

              <div className="border border-[#292C33] bg-[#14161A] p-3 rounded">
                <div className="text-[10px] text-[#55D68A] mb-2 font-bold">DEPLOYED (24)</div>
                <div className="p-2 rounded bg-[#0D0E11] border border-[#292C33] text-[11px] text-[#A1A4AD]">
                  Sprint 13 Production Bundle
                  <div className="text-[9px] text-[#55D68A] mt-1">PASSED AUDIT</div>
                </div>
              </div>
            </div>
          </div>

          {/* Details Underneath */}
          <div className="grid grid-cols-1 md:grid-cols-12 gap-6 pt-2 text-xs font-sans">
            <div className="md:col-span-8">
              <h4 className="code-label mb-1.5">WHAT IT IS</h4>
              <p className="text-[#A1A4AD] leading-relaxed">
                Engineered for collaborative sprint coordination across university tech committees.
                Eliminated unauthorized state mutations with strict role hierarchical middleware
                and real-time sprint timeline visualizers.
              </p>
            </div>

            <div className="md:col-span-4">
              <h4 className="code-label mb-1.5">TECH &amp; ARCHITECTURE</h4>
              <div className="flex flex-wrap gap-1.5 font-mono">
                <span className="tag-tech">React.js</span>
                <span className="tag-tech">Django</span>
                <span className="tag-tech">PostgreSQL</span>
                <span className="tag-tech">RBAC Auth</span>
              </div>
            </div>
          </div>
        </article>

      </div>
    </section>
  );
}
