// Referral: an agent refers a client to ACN — Legal, Loan or Reward. Status: ongoing (reward still editable) → credited, or lost.
export const REFERRAL_TYPES = ['Legal', 'Loan', 'Reward'];
export const REFERRAL_STATUSES = ['Ongoing', 'Credited', 'Lost'];

const SERVICES = {
  Legal: ['Rent Agreement', 'Sale Deed', 'Property Registration', 'Legal Notice'],
  Loan: ['Home Loan', 'Loan Against Property', 'Balance Transfer'],
  Reward: ['Joining Bonus', 'Milestone Bonus'],
};
const NAMES = ['Rohit Verma', 'Neha Kapoor', 'Amit Sharma', 'Pooja Singh', 'Karan Mehta', 'Sneha Iyer', 'Vikram Rao', 'Anjali Das', 'Manish Gupta', 'Divya Nair', 'Sahil Khan', 'Ritu Jain', 'Arjun Reddy', 'Kavita Joshi', 'Nitin Bansal', 'Meera Pillai', 'Rahul Saxena', 'Tanvi Shah'];
const REFERRERS = [
  { name: 'Samarth Jangir', cpid: 'CP1042', phone: '9876501234' },
  { name: 'Priya Malhotra', cpid: 'CP2210', phone: '9988776655' },
  { name: 'Deepak Chauhan', cpid: 'CP3087', phone: '9123456780' },
  { name: 'Farhan Ali', cpid: 'CP1559', phone: '9811122233' },
];
const TYPE_SEQ = ['Legal', 'Loan', 'Reward', 'Legal', 'Loan', 'Reward', 'Legal', 'Loan'];
const STATUS_SEQ = ['Credited', 'Ongoing', 'Ongoing', 'Credited', 'Lost', 'Ongoing', 'Credited'];
const BASE = { Legal: 250, Loan: 1000, Reward: 100 };

const referrals = NAMES.map((name, i) => {
  const type = TYPE_SEQ[i % TYPE_SEQ.length];
  return {
    id: `REF-${3001 + i}`,
    type,
    service: SERVICES[type][i % SERVICES[type].length],
    referrer: REFERRERS[i % REFERRERS.length],
    name,
    phone: `98${String(10000000 + i * 7391234).slice(0, 8)}`,
    date: new Date(Date.now() - (i * 3 + 1) * 86400000).toISOString(),
    status: STATUS_SEQ[i % STATUS_SEQ.length],
    reward: BASE[type] * (1 + (i % 3)),
  };
});

// Payout: the same referrals seen from the money side (coins owed), one row each.
const payouts = referrals.map((r, i) => ({ ...r, id: `PAY-${7001 + i}`, coins: r.reward }));

export const getReferrals = () => referrals;
export const getPayouts = () => payouts;

// Only an ongoing referral's reward can still be changed.
export function setReferralReward(id, reward) {
  const r = referrals.find((x) => x.id === id);
  if (!r || r.status !== 'Ongoing') return;
  r.reward = reward;
  const p = payouts.find((x) => x.id === `PAY-${7000 + Number(id.slice(4)) - 3000}`);
  if (p) p.coins = reward;
}

// Agent payouts: an agent asks for their earned money (Requested) and we pay it to their UPI
// (Paid). Two stages only.
export const PAYOUT_STAGES = ['Requested', 'Paid'];

const UPI_BANKS = ['okhdfcbank', 'oksbi', 'ybl', 'paytm', 'okicici', 'axl'];
const AGENT_POOL = [
  ...REFERRERS,
  { name: 'Anita Deshmukh', cpid: 'CP1893', phone: '9822001122' },
  { name: 'Rakesh Yadav', cpid: 'CP2764', phone: '9899887766' },
  { name: 'Suresh Pillai', cpid: 'CP3341', phone: '9845012345' },
  { name: 'Nisha Rawat', cpid: 'CP1207', phone: '9810099887' },
];

const agentPayouts = Array.from({ length: 16 }, (_, i) => {
  const agent = AGENT_POOL[i % AGENT_POOL.length];
  const paid = i % 5 < 2; // ~40% paid, the rest still Requested
  const requestedAt = Date.now() - (i * 2 + 1) * 86400000;
  return {
    id: `PYT-${5001 + i}`,
    agent,
    upi: `${agent.name.split(' ')[0].toLowerCase()}${agent.phone.slice(-4)}@${UPI_BANKS[i % UPI_BANKS.length]}`,
    amount: [500, 1250, 2000, 750, 3000, 1500, 4200][i % 7],
    status: paid ? 'Paid' : 'Requested',
    requestedAt,
    paidAt: paid ? requestedAt + 86400000 : null,
  };
});

export const getAgentPayouts = () => agentPayouts;

export function markAgentPayoutPaid(id) {
  const p = agentPayouts.find((x) => x.id === id);
  if (!p || p.status === 'Paid') return;
  p.status = 'Paid';
  p.paidAt = Date.now();
}

// Undo a paid payout — back to Requested, paid date cleared.
export function markAgentPayoutUnpaid(id) {
  const p = agentPayouts.find((x) => x.id === id);
  if (!p || p.status !== 'Paid') return;
  p.status = 'Requested';
  p.paidAt = null;
}
