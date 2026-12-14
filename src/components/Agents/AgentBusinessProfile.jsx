import React, { useMemo, useState } from 'react';
import { Check, ChevronDown, X } from 'lucide-react';
import { getProjects } from '../../data/mockEdge';
import {
  CRM_OPTIONS,
  MARKETING_CHANNELS,
  MARKETING_HANDLERS,
  MARKETING_SPEND,
  NOT_LISTED,
} from '../../data/mockAgentProfile';

const toggle = (list, v) => (list.includes(v) ? list.filter((x) => x !== v) : [...list, v]);

const Label = ({ children }) => <p className="text-xs font-semibold text-gray-500 mb-1.5">{children}</p>;

const TextInput = (props) => (
  <input {...props} className="w-full mt-2 px-3 py-2 rounded-lg border border-gray-200 text-sm focus:outline-none focus:border-gray-900" />
);

function Select({ options, value, onChange, multi = false, search = false, placeholder = 'Select' }) {
  const [open, setOpen] = useState(false);
  const [q, setQ] = useState('');
  const list = options.filter((o) => o.toLowerCase().includes(q.trim().toLowerCase()));
  const picked = multi ? value : value ? [value] : [];
  const pick = (o) => {
    if (multi) onChange(toggle(value, o));
    else {
      onChange(value === o ? '' : o);
      setOpen(false);
    }
  };

  return (
    <div>
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        className="w-full flex items-center justify-between px-3 py-2 rounded-lg border border-gray-200 text-sm hover:border-gray-400"
      >
        <span className={`truncate ${picked.length ? 'text-gray-900' : 'text-gray-500'}`}>
          {multi ? (picked.length ? `${picked.length} selected` : placeholder) : value || placeholder}
        </span>
        <ChevronDown size={16} className={`shrink-0 ${open ? 'rotate-180' : ''}`} />
      </button>
      {open && (
        <div className="mt-1 rounded-lg border border-gray-200 bg-white shadow-sm">
          {search && (
            <input
              autoFocus
              value={q}
              onChange={(e) => setQ(e.target.value)}
              placeholder="Search"
              className="w-full px-3 py-2 text-sm border-b border-gray-100 focus:outline-none rounded-t-lg"
            />
          )}
          <div className="max-h-48 overflow-y-auto py-1">
            {list.map((o) => (
              <button key={o} type="button" onClick={() => pick(o)} className="w-full flex items-center justify-between px-3 py-1.5 text-sm text-left hover:bg-gray-50">
                <span className={o === NOT_LISTED ? 'font-semibold' : ''}>{o}</span>
                {picked.includes(o) && <Check size={14} />}
              </button>
            ))}
            {!list.length && <p className="px-3 py-1.5 text-sm text-gray-400">No results</p>}
          </div>
        </div>
      )}
      {multi && picked.length > 0 && (
        <div className="flex flex-wrap gap-1.5 mt-2">
          {picked.map((n) => (
            <span key={n} className="inline-flex items-center gap-1 pl-2.5 pr-1.5 py-1 rounded-full bg-gray-100 text-xs font-medium text-gray-700">
              {n}
              <button type="button" onClick={() => onChange(value.filter((x) => x !== n))}>
                <X size={12} />
              </button>
            </span>
          ))}
        </div>
      )}
    </div>
  );
}

export function AgentBusinessProfileForm({ draft, setDraft, onSave, onCancel }) {
  const projectNames = useMemo(() => [...new Set(getProjects().map((p) => p.name).filter(Boolean))].sort(), []);
  const set = (patch) => setDraft((d) => ({ ...d, ...patch }));
  return (
    <div className="px-6 pt-2 pb-4 space-y-4">
      <div>
        <Label>Projects</Label>
        <Select multi search options={[...projectNames, NOT_LISTED]} value={draft.projects} onChange={(projects) => set({ projects })} placeholder="Select projects" />
        {draft.projects.includes(NOT_LISTED) && <TextInput value={draft.projectsOther} onChange={(e) => set({ projectsOther: e.target.value })} placeholder="Project name(s)" />}
      </div>
      <div>
        <Label>Monthly marketing spend</Label>
        <Select options={MARKETING_SPEND} value={draft.marketingSpend} onChange={(marketingSpend) => set({ marketingSpend })} />
      </div>
      <div>
        <Label>Marketing channels</Label>
        <Select multi options={MARKETING_CHANNELS} value={draft.marketingChannels} onChange={(marketingChannels) => set({ marketingChannels })} />
      </div>
      <div>
        <Label>Marketing handled by</Label>
        <Select multi options={MARKETING_HANDLERS} value={draft.marketingHandlers} onChange={(marketingHandlers) => set({ marketingHandlers })} />
      </div>
      <div>
        <Label>CRM</Label>
        <Select options={CRM_OPTIONS} value={draft.crm} onChange={(crm) => set({ crm })} />
        {draft.crm === 'Other' && <TextInput value={draft.crmOther} onChange={(e) => set({ crmOther: e.target.value })} placeholder="CRM name" />}
      </div>
      <div className="flex gap-2">
        <button type="button" onClick={onCancel} className="flex-1 py-2 rounded-lg border border-gray-200 text-sm font-medium text-gray-700 hover:bg-gray-50">
          Cancel
        </button>
        <button type="button" onClick={onSave} className="flex-1 py-2 rounded-lg bg-black text-white text-sm font-medium hover:bg-gray-900">
          Save
        </button>
      </div>
    </div>
  );
}
