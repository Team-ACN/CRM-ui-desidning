// Business profile captured per agent (projects, marketing, CRM). Saved to localStorage per agent id.
export const MARKETING_SPEND = ['No marketing spend', 'Under ₹10k', '₹10k – 25k', '₹25k – 50k', '₹50k – 1L', '₹1L – 2L', '₹2L – 5L', '₹5L+'];
export const MARKETING_CHANNELS = ['Property platforms', 'Google Ads', 'Meta Ads (Facebook / Instagram)', 'Organic social media'];
export const MARKETING_HANDLERS = ['Self', 'In-house team', 'Agency'];
export const CRM_OPTIONS = ['LeadRat', 'Sell.Do', 'LeadSquared', 'Zoho CRM', 'Kylas', 'TeleCRM', 'Freshsales', 'Excel / Google Sheets', 'No CRM', 'Other'];
export const NOT_LISTED = 'Not listed';

export const blankAgentProfile = () => ({
  projects: [],
  projectsOther: '',
  marketingSpend: '',
  marketingChannels: [],
  marketingHandlers: [],
  crm: '',
  crmOther: '',
});

const key = (id) => `acn.agentProfile.${id}`;

export function getAgentProfile(id) {
  try {
    return { ...blankAgentProfile(), ...JSON.parse(localStorage.getItem(key(id)) || '{}') };
  } catch {
    return blankAgentProfile();
  }
}

export function saveAgentProfile(id, profile) {
  localStorage.setItem(key(id), JSON.stringify(profile));
}

export const profileRows = (p) => [
  ['Projects', [...p.projects.filter((x) => x !== NOT_LISTED), ...(p.projects.includes(NOT_LISTED) && p.projectsOther ? [p.projectsOther] : [])].join(', ')],
  ['Marketing Spend', p.marketingSpend],
  ['Marketing Channels', p.marketingChannels.join(', ')],
  ['Marketing By', p.marketingHandlers.join(', ')],
  ['CRM', p.crm === 'Other' ? p.crmOther || 'Other' : p.crm],
];
