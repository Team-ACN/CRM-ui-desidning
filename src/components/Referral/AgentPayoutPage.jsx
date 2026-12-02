import React, { useState } from 'react';
import { Check, Copy } from 'lucide-react';
import LoanPageHeader from '../Loan/LoanPageHeader';
import LoanSearchFilterBar from '../Loan/LoanSearchFilterBar';
import LoanTableShell from '../Loan/LoanTableShell';
import { PAYOUT_STAGES, getAgentPayouts, markAgentPayoutPaid, markAgentPayoutUnpaid } from '../../data/mockReferral';

const PAGE_SIZE = 20;
const BADGE = 'inline-flex px-2 py-0.5 rounded-full text-[11px] font-medium';
const STAGE_CLS = { Requested: 'bg-amber-100 text-amber-700', Paid: 'bg-emerald-100 text-emerald-700' };
const fmtDate = (ts) => new Date(ts).toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' });
const inr = (n) => `₹${n.toLocaleString('en-IN')}`;

// Agent payouts: who, their UPI, how much — and two stages: Requested → Paid.
const AgentPayoutPage = () => {
  const [, setVersion] = useState(0);
  const [search, setSearch] = useState('');
  const [stageFilter, setStageFilter] = useState([]);
  const [filtersOpen, setFiltersOpen] = useState(false);
  const [copied, setCopied] = useState(null);
  const [page, setPage] = useState(1);

  const all = getAgentPayouts();
  const q = search.trim().toLowerCase();
  const matchesSearch = (r) => !q || `${r.id} ${r.agent.name} ${r.agent.phone} ${r.agent.cpid} ${r.upi}`.toLowerCase().includes(q);
  const matchesStage = (r) => !stageFilter.length || stageFilter.includes(r.status);
  const rows = all.filter((r) => matchesSearch(r) && matchesStage(r));

  const filterKey = JSON.stringify([search, stageFilter]);
  const [prevFilterKey, setPrevFilterKey] = useState(filterKey);
  if (filterKey !== prevFilterKey) {
    setPrevFilterKey(filterKey);
    setPage(1);
  }
  const totalPages = Math.max(1, Math.ceil(rows.length / PAGE_SIZE));
  const currentPage = Math.min(page, totalPages);
  const paged = rows.slice((currentPage - 1) * PAGE_SIZE, currentPage * PAGE_SIZE);

  const filters = [
    {
      key: 'stage',
      label: 'Stage',
      allLabel: 'All Stages',
      value: stageFilter,
      onChange: setStageFilter,
      options: PAYOUT_STAGES.map((v) => ({ value: v, label: v, count: all.filter((r) => matchesSearch(r) && r.status === v).length })),
    },
  ];

  function handleCopy(key, value) {
    navigator.clipboard?.writeText(value).then(() => {
      setCopied(key);
      setTimeout(() => setCopied((k) => (k === key ? null : k)), 1500);
    });
  }
  const Copyable = ({ id, value, mono }) => (
    <div className="flex items-center gap-1.5">
      <span className={mono ? 'font-mono text-neutral-600' : ''}>{value}</span>
      <button onClick={() => handleCopy(id, value)} title="Copy" className="p-1 text-neutral-300 hover:text-neutral-600 hover:bg-neutral-100 rounded transition-colors">
        {copied === id ? <Check size={12} className="text-emerald-600" /> : <Copy size={12} />}
      </button>
    </div>
  );

  const headerRow = (
    <tr>
      <th className="pl-6 pr-4 py-4">ID</th>
      <th className="px-4 py-4">Agent Name</th>
      <th className="px-4 py-4">Agent No</th>
      <th className="px-4 py-4">CPID</th>
      <th className="px-4 py-4">UPI ID</th>
      <th className="px-4 py-4">Amount</th>
      <th className="px-4 py-4">Requested Date</th>
      <th className="px-4 py-4">Stage</th>
      <th className="px-4 py-4">Paid Date</th>
      <th className="pl-4 pr-6 py-4 w-36" />
    </tr>
  );

  return (
    <div className="flex flex-col bg-neutral-50 h-full text-[13px]">
      <LoanPageHeader section="Rewards" title="Payout" countLabel={`${rows.length} Payouts`} />
      <LoanSearchFilterBar
        search={search}
        onSearchChange={setSearch}
        searchPlaceholder="Search agent, number, CPID or UPI..."
        filters={filters}
        filtersOpen={filtersOpen}
        onToggleFilters={() => setFiltersOpen((v) => !v)}
      />
      <LoanTableShell
        minWidthPx={1200}
        headerRow={headerRow}
        colSpan={10}
        emptyMessage="No payouts found."
        setPage={setPage}
        totalPages={totalPages}
        currentPage={currentPage}
        totalCount={rows.length}
        entityLabel="payouts"
      >
        {paged.map((r) => (
          <tr key={r.id} className="hover:bg-neutral-50/50 transition-colors">
            <td className="pl-6 pr-4 py-4">
              <span className="font-mono text-[11px] bg-neutral-100 text-neutral-600 px-1.5 py-0.5 rounded">{r.id}</span>
            </td>
            <td className="px-4 py-4 font-semibold text-neutral-900">{r.agent.name}</td>
            <td className="px-4 py-4">
              <Copyable id={`${r.id}-n`} value={r.agent.phone} />
            </td>
            <td className="px-4 py-4 font-mono text-neutral-500">{r.agent.cpid}</td>
            <td className="px-4 py-4">
              <Copyable id={`${r.id}-u`} value={r.upi} mono />
            </td>
            <td className="px-4 py-4 font-medium text-neutral-900 tabular-nums">{inr(r.amount)}</td>
            <td className="px-4 py-4 text-neutral-400">{fmtDate(r.requestedAt)}</td>
            <td className="px-4 py-4">
              <span className={`${BADGE} ${STAGE_CLS[r.status]}`}>{r.status}</span>
            </td>
            <td className="px-4 py-4 text-neutral-400">{r.paidAt ? fmtDate(r.paidAt) : '—'}</td>
            <td className="pl-4 pr-6 py-4 text-right">
              {r.status === 'Requested' ? (
                <button
                  type="button"
                  onClick={() => {
                    markAgentPayoutPaid(r.id);
                    setVersion((v) => v + 1);
                  }}
                  className="px-3 py-1 rounded-full bg-neutral-900 hover:bg-neutral-800 text-white font-medium text-[12px] transition-colors"
                >
                  Mark paid
                </button>
              ) : (
                <button
                  type="button"
                  onClick={() => {
                    markAgentPayoutUnpaid(r.id);
                    setVersion((v) => v + 1);
                  }}
                  className="px-3 py-1 rounded-full border border-neutral-200 bg-white hover:bg-neutral-50 text-neutral-600 font-medium text-[12px] transition-colors"
                >
                  Mark unpaid
                </button>
              )}
            </td>
          </tr>
        ))}
      </LoanTableShell>
    </div>
  );
};

export default AgentPayoutPage;
