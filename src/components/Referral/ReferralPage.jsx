import React, { useState } from "react";
import { Copy, Check } from "lucide-react";
import LoanPageHeader from "../Loan/LoanPageHeader";
import LoanSearchFilterBar from "../Loan/LoanSearchFilterBar";
import LoanTableShell from "../Loan/LoanTableShell";
import {
  REFERRAL_STATUSES,
  REFERRAL_TYPES,
  getPayouts,
  getReferrals,
  setReferralReward,
} from "../../data/mockReferral";

const PAGE_SIZE = 20;
const BADGE = "inline-flex px-2 py-0.5 rounded-full text-[11px] font-medium";
const TYPE_CLS = {
  Legal: "bg-indigo-100 text-indigo-700",
  Loan: "bg-sky-100 text-sky-700",
  Reward: "bg-violet-100 text-violet-700",
};
const STATUS_CLS = {
  Ongoing: "bg-amber-100 text-amber-700",
  Credited: "bg-emerald-100 text-emerald-700",
  Lost: "bg-red-100 text-red-700",
};
const fmtDate = (iso) =>
  new Date(iso).toLocaleDateString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });

// Reward cell: a number input while the referral is Ongoing (saves on blur / Enter), plain text after.
const RewardCell = ({ row, onSave }) => {
  const [draft, setDraft] = useState(null);
  if (row.status !== "Ongoing")
    return (
      <span className="tabular-nums">{row.reward.toLocaleString("en-IN")}</span>
    );
  const commit = () => {
    const n = Math.round(Number(draft));
    if (draft !== null && Number.isFinite(n) && n >= 0 && n !== row.reward)
      onSave(n);
    setDraft(null);
  };
  return (
    <input
      type="number"
      min="0"
      value={draft ?? row.reward}
      onChange={(e) => setDraft(e.target.value)}
      onBlur={commit}
      onKeyDown={(e) => e.key === "Enter" && e.currentTarget.blur()}
      className="w-20 bg-neutral-100 rounded-md py-0 h-5 px-1.5 text-[13px] font-medium text-neutral-800 tabular-nums outline-none focus:bg-white border border-transparent focus:border-neutral-300"
    />
  );
};

// kind "payout": every payout with its status, reward editable while Ongoing.
// kind "credited": only the credited ones, read-only (coins).
const ReferralPage = ({ kind = "payout" }) => {
  const isReferral = kind === "payout";
  const [, setVersion] = useState(0);
  const [search, setSearch] = useState("");
  const [typeFilter, setTypeFilter] = useState([]);
  const [statusFilter, setStatusFilter] = useState([]);
  const [filtersOpen, setFiltersOpen] = useState(false);
  const [copied, setCopied] = useState(null);
  const [page, setPage] = useState(1);

  const all = isReferral
    ? getReferrals()
    : getPayouts().filter((r) => r.status === "Credited");
  const q = search.trim().toLowerCase();
  const matchesSearch = (r) =>
    !q ||
    `${r.id} ${r.name} ${r.phone} ${r.service} ${r.referrer.name} ${r.referrer.phone} ${r.referrer.cpid}`
      .toLowerCase()
      .includes(q);
  const matchesType = (r) => !typeFilter.length || typeFilter.includes(r.type);
  const matchesStatus = (r) =>
    !statusFilter.length || statusFilter.includes(r.status);

  // Each dropdown's counts respect the other active filters (not its own), like the Loan pages.
  function countOptions(dim, values) {
    return values.map((v) => ({
      value: v,
      label: v,
      count: all.filter(
        (r) =>
          matchesSearch(r) &&
          (dim === "type" || matchesType(r)) &&
          (dim === "status" || matchesStatus(r)) &&
          r[dim] === v,
      ).length,
    }));
  }

  const rows = all.filter(
    (r) => matchesSearch(r) && matchesType(r) && matchesStatus(r),
  );

  const filterKey = JSON.stringify([kind, search, typeFilter, statusFilter]);
  const [prevFilterKey, setPrevFilterKey] = useState(filterKey);
  if (filterKey !== prevFilterKey) {
    setPrevFilterKey(filterKey);
    setPage(1);
  }
  const totalPages = Math.max(1, Math.ceil(rows.length / PAGE_SIZE));
  const currentPage = Math.min(page, totalPages);
  const paged = rows.slice(
    (currentPage - 1) * PAGE_SIZE,
    currentPage * PAGE_SIZE,
  );

  const filters = [
    {
      key: "type",
      label: "Type",
      allLabel: "All Types",
      value: typeFilter,
      onChange: setTypeFilter,
      options: countOptions("type", REFERRAL_TYPES),
    },
    {
      key: "status",
      label: "Status",
      allLabel: "All Status",
      value: statusFilter,
      onChange: setStatusFilter,
      options: countOptions("status", REFERRAL_STATUSES),
    },
  ].filter((f) => isReferral || f.key !== "status"); // payouts are credited-only, so no status filter

  function handleCopy(key, value) {
    navigator.clipboard?.writeText(value).then(() => {
      setCopied(key);
      setTimeout(() => setCopied((k) => (k === key ? null : k)), 1500);
    });
  }
  const Phone = ({ id, value }) => (
    <div className="flex items-center gap-1.5">
      <span>{value}</span>
      <button
        onClick={() => handleCopy(id, value)}
        title="Copy number"
        className="p-1 text-neutral-300 hover:text-neutral-600 hover:bg-neutral-100 rounded transition-colors"
      >
        {copied === id ? (
          <Check size={12} className="text-emerald-600" />
        ) : (
          <Copy size={12} />
        )}
      </button>
    </div>
  );

  const headerRow = (
    <tr>
      <th className="pl-6 pr-4 py-4">ID</th>
      <th className="px-4 py-4">Agent Name</th>
      <th className="px-4 py-4">Agent No</th>
      <th className="px-4 py-4">CPID</th>
      {!isReferral && <th className="px-4 py-4">Service</th>}
      <th className="px-4 py-4">Type</th>
      <th className="px-4 py-4">Date</th>
      {isReferral && <th className="px-4 py-4">Status</th>}
      {isReferral ? (
        <th className="pl-4 pr-6 py-4">Reward</th>
      ) : (
        <>
          <th className="px-4 py-4">Coins</th>
          <th className="px-4 py-4">Client Name</th>
          <th className="pl-4 pr-6 py-4">Client No</th>
        </>
      )}
    </tr>
  );
  const noun = isReferral ? "payouts" : "credited";

  return (
    <div className="flex flex-col bg-neutral-50 h-full text-[13px]">
      <LoanPageHeader
        section="Rewards"
        title={isReferral ? "Payout" : "Credited"}
        countLabel={`${rows.length} ${isReferral ? "Payouts" : "Credited"}`}
      />
      <LoanSearchFilterBar
        search={search}
        onSearchChange={setSearch}
        searchPlaceholder="Search name, number, CPID or ID..."
        filters={filters}
        filtersOpen={filtersOpen}
        onToggleFilters={() => setFiltersOpen((v) => !v)}
      />
      <LoanTableShell
        minWidthPx={isReferral ? 1200 : 1500}
        headerRow={headerRow}
        colSpan={10}
        emptyMessage={`No ${noun} found.`}
        setPage={setPage}
        totalPages={totalPages}
        currentPage={currentPage}
        totalCount={rows.length}
        entityLabel={noun}
      >
        {paged.map((r) => {
          const clientCells = (
            <>
              <td className="px-4 py-4 font-semibold text-neutral-900">
                {r.name}
              </td>
              <td className="pl-4 pr-6 py-4">
                <Phone id={`${r.id}-c`} value={r.phone} />
              </td>
            </>
          );
          return (
            <tr
              key={r.id}
              className="hover:bg-neutral-50/50 transition-colors"
            >
              <td className="pl-6 pr-4 py-4">
                <span className="font-mono text-[11px] bg-neutral-100 text-neutral-600 px-1.5 py-0.5 rounded">
                  {r.id}
                </span>
              </td>
              <td className="px-4 py-4 text-neutral-700">{r.referrer.name}</td>
              <td className="px-4 py-4">
                <Phone id={`${r.id}-a`} value={r.referrer.phone} />
              </td>
              <td className="px-4 py-4 font-mono text-neutral-500">
                {r.referrer.cpid}
              </td>
              {!isReferral && (
                <td className="px-4 py-4 text-neutral-700 font-medium">
                  {r.service}
                </td>
              )}
              <td className="px-4 py-4">
                <span className={`${BADGE} ${TYPE_CLS[r.type]}`}>{r.type}</span>
              </td>
              <td className="px-4 py-4 text-neutral-400">{fmtDate(r.date)}</td>
              {isReferral && (
                <td className="px-4 py-4">
                  <span className={`${BADGE} ${STATUS_CLS[r.status]}`}>
                    {r.status}
                  </span>
                </td>
              )}
              {isReferral ? (
                <td className="pl-4 pr-6 py-4 text-neutral-900 font-medium">
                  <RewardCell
                    row={r}
                    onSave={(n) => {
                      setReferralReward(r.id, n);
                      setVersion((v) => v + 1);
                    }}
                  />
                </td>
              ) : (
                <>
                  <td className="px-4 py-4 text-neutral-900 font-medium tabular-nums">
                    {r.coins.toLocaleString("en-IN")}
                  </td>
                  {clientCells}
                </>
              )}
            </tr>
          );
        })}
      </LoanTableShell>
    </div>
  );
};

export default ReferralPage;
