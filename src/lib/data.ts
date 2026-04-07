/* =============================================
   AGORA — APP TYPES & INITIAL DATA
   ============================================= */

export type DebateStatus = 'live' | 'upcoming' | 'ended';
export type ArgSide = 'for' | 'against';

export interface DebateHost {
  name: string;
  initials: string;
  color: string;
}

export interface Debate {
  id: string;
  title: string;
  summary: string;
  category: string;
  status: DebateStatus;
  featured: boolean;
  forLabel: string;
  againstLabel: string;
  votesFor: number;
  votesAgainst: number;
  secsRemaining: number;
  viewers: number;
  createdAt: string;
  host: DebateHost;
}

export interface Argument {
  id: string;
  debateId: string;
  side: ArgSide;
  userId: string;
  userName: string;
  userInitials: string;
  userColor: string;
  text: string;
  likes: number;
  time: string;
  strength: number;
  replies: number;
}

export interface LeaderboardUser {
  id: string;
  rank: number;
  name: string;
  initials: string;
  color: string;
  points: number;
  debates: number;
  badge: string;
}

export interface Notification {
  id: string;
  text: string;
  time: string;
  read: boolean;
  icon: string;
}

export interface CurrentUser {
  id: string;
  name: string;
  email?: string;
  bio?: string;
  initials: string;
  color: string;
  points: number;
  votedDebates: Record<string, ArgSide>;
  likedArgs: Set<string>;
  postedArgs: string[];
  joinedDate: string;
  notifications: Notification[];
}

export const CATEGORIES = ['ALL', 'TECHNOLOGY', 'SOCIETY', 'ECONOMICS', 'POLITICS', 'ENVIRONMENT', 'SCIENCE', 'CULTURE'] as const;

export const INITIAL_DEBATES: Debate[] = [
  {
    id: 'd1',
    title: 'Should AI-generated art be eligible for copyright protection?',
    summary: 'As generative AI reshapes creative industries, the question of intellectual property rights for machine-generated content becomes urgent. Who owns what a machine creates?',
    category: 'TECHNOLOGY', status: 'live', featured: true,
    forLabel: 'AI Art Deserves Copyright', againstLabel: 'No Copyright Without Human Authorship',
    votesFor: 2489, votesAgainst: 1802, secsRemaining: 48 * 60 + 23, viewers: 2847, createdAt: '2h ago',
    host: { name: 'TechPolicy Forum', initials: 'TP', color: '#1d4e89' }
  },
  {
    id: 'd2',
    title: 'Should social media platforms have mandatory age verification?',
    summary: 'Teen mental health concerns are driving calls for stricter age checks on social platforms. But privacy advocates warn of surveillance risks. Where do we draw the line?',
    category: 'SOCIETY', status: 'live', featured: false,
    forLabel: 'Age Verification Protects Youth', againstLabel: 'Privacy Rights Trump Age Checks',
    votesFor: 3211, votesAgainst: 1789, secsRemaining: 22 * 60 + 11, viewers: 1203, createdAt: '4h ago',
    host: { name: 'OpenDebate', initials: 'OD', color: '#2a9d8f' }
  },
  {
    id: 'd3',
    title: 'Is remote work ultimately better for the economy?',
    summary: 'The post-pandemic shift to remote work reshaped offices, cities, and productivity. Now that the dust has settled, has working from home been good or bad for economic output?',
    category: 'ECONOMICS', status: 'live', featured: false,
    forLabel: 'Remote Work Boosts Economy', againstLabel: 'Office Work Is More Productive',
    votesFor: 2100, votesAgainst: 2300, secsRemaining: 61 * 60 + 44, viewers: 891, createdAt: '1h ago',
    host: { name: 'WorkFuture', initials: 'WF', color: '#e63946' }
  },
  {
    id: 'd4',
    title: 'Should voting be made mandatory for all eligible citizens?',
    summary: 'With voter turnout declining in many democracies, compulsory voting has been proposed as a fix. But is forcing citizens to vote compatible with the freedom not to participate?',
    category: 'POLITICS', status: 'live', featured: false,
    forLabel: 'Mandatory Voting Strengthens Democracy', againstLabel: 'Freedom Includes Right Not to Vote',
    votesFor: 4100, votesAgainst: 1600, secsRemaining: 90 * 60, viewers: 3411, createdAt: '30m ago',
    host: { name: 'CivicHub', initials: 'CH', color: '#6c63ff' }
  },
  {
    id: 'd5',
    title: 'Is nuclear energy the best solution to the climate crisis?',
    summary: 'As renewable energy struggles to keep up with baseload demand, nuclear proponents argue it offers clean, reliable power. Critics cite costs, waste, and safety risks.',
    category: 'ENVIRONMENT', status: 'upcoming', featured: false,
    forLabel: 'Nuclear Is Climate Solution', againstLabel: 'Renewables Are Safer & Cheaper',
    votesFor: 0, votesAgainst: 0, secsRemaining: 0, viewers: 0, createdAt: 'starts in 2h',
    host: { name: 'ClimateDebates', initials: 'CD', color: '#2a9d8f' }
  },
  {
    id: 'd6',
    title: 'Should universal basic income be implemented globally?',
    summary: 'UBI trials have shown promising results in Finland, Kenya, and California. Can unconditional cash transfers replace welfare systems and address inequality at scale?',
    category: 'ECONOMICS', status: 'ended', featured: false,
    forLabel: 'UBI Ends Poverty', againstLabel: 'UBI Is Economically Unsustainable',
    votesFor: 8922, votesAgainst: 7100, secsRemaining: 0, viewers: 0, createdAt: '2 days ago',
    host: { name: 'EconPolicy', initials: 'EP', color: '#f4a261' }
  }
];

export const INITIAL_ARGUMENTS: Record<string, Argument[]> = {
  'd1': [
    { id: 'a1', debateId: 'd1', side: 'for', userId: 'u_sara', userName: 'SaraC', userInitials: 'SC', userColor: '#e63946', text: "Creative prompting is itself an art form requiring significant human skill. The output of a well-crafted prompt represents intellectual effort comparable to directing or curating. Denying copyright protection ignores the substantial creative input of the AI user.", likes: 94, time: '2 min ago', strength: 5, replies: 3 },
    { id: 'a2', debateId: 'd1', side: 'against', userId: 'u_mike', userName: 'MikeR', userInitials: 'MR', userColor: '#1d4e89', text: "Copyright law is built on the premise of human authorship. An AI cannot hold rights — it has no legal personhood — and the human who clicked \"generate\" did not author the output in any meaningful creative sense. Granting copyright here would be a legal fiction.", likes: 81, time: '5 min ago', strength: 4, replies: 5 },
    { id: 'a3', debateId: 'd1', side: 'for', userId: 'u_lila', userName: 'LilaA', userInitials: 'LA', userColor: '#f4a261', text: "We already grant copyright to corporations, not just individuals. If a company can own a copyright, a framework can be devised where human commissioners of AI art hold the rights. The creative vision and intent originates with the human prompter.", likes: 56, time: '9 min ago', strength: 3, replies: 2 },
    { id: 'a4', debateId: 'd1', side: 'against', userId: 'u_tom', userName: 'TomH', userInitials: 'TH', userColor: '#2a9d8f', text: "AI art systems are trained on millions of artists' copyrighted works. Allowing copyright on AI outputs creates a one-way street: existing creators' work is used freely while a machine gets new protections. This is fundamentally unjust to human artists.", likes: 112, time: '14 min ago', strength: 5, replies: 7 },
    { id: 'a5', debateId: 'd1', side: 'against', userId: 'u_jen', userName: 'JenP', userInitials: 'JP', userColor: '#8a8578', text: "If AI art gets copyright, we'll see a flood of machine-generated content with legal protection crowding out human creators in licensing markets. This has real economic consequences and threatens creative livelihoods.", likes: 44, time: '19 min ago', strength: 3, replies: 1 },
    { id: 'a6', debateId: 'd1', side: 'for', userId: 'u_raj', userName: 'RajK', userInitials: 'RK', userColor: '#6c63ff', text: "Without copyright protection, businesses have no incentive to invest in AI creative tools. Intellectual property protection drives innovation. A nuanced framework — perhaps shorter terms or lower thresholds — could balance interests.", likes: 38, time: '27 min ago', strength: 3, replies: 4 },
    { id: 'a7', debateId: 'd1', side: 'against', userId: 'u_cara', userName: 'CaraN', userInitials: 'CN', userColor: '#e63946', text: "The US Copyright Office has already ruled that purely AI-generated images cannot be registered. Following existing legal precedent is the correct path. Any change requires democratic debate and legislative action, not judicial or regulatory improvisation.", likes: 67, time: '33 min ago', strength: 4, replies: 2 }
  ],
  'd2': [
    { id: 'b1', debateId: 'd2', side: 'for', userId: 'u_alex', userName: 'AlexD', userInitials: 'AD', userColor: '#2a9d8f', text: "Studies show teens who spend more than 3 hours daily on social media face significantly higher risks of depression and anxiety. Age verification is a basic protective measure comparable to age restrictions on alcohol and gambling.", likes: 203, time: '15 min ago', strength: 5, replies: 8 },
    { id: 'b2', debateId: 'd2', side: 'against', userId: 'u_priya', userName: 'PriyaV', userInitials: 'PV', userColor: '#6c63ff', text: "Any age verification system requires collecting sensitive biometric or ID data from hundreds of millions of users. This creates honeypots for hackers and invites government surveillance. The cure could be worse than the disease.", likes: 178, time: '22 min ago', strength: 5, replies: 6 },
    { id: 'b3', debateId: 'd2', side: 'for', userId: 'u_ben', userName: 'BenT', userInitials: 'BT', userColor: '#e63946', text: "Age verification already works for adult content sites in several jurisdictions without catastrophic privacy failures. The technology exists. What's lacking is political will to protect children online.", likes: 91, time: '35 min ago', strength: 3, replies: 3 }
  ],
  'd3': [
    { id: 'c1', debateId: 'd3', side: 'for', userId: 'u_nina', userName: 'NinaS', userInitials: 'NS', userColor: '#f4a261', text: "Remote workers save an average of 55 minutes daily on commuting. That time redirected into productivity, family, and health has compounding economic benefits that traditional GDP metrics fail to capture.", likes: 134, time: '8 min ago', strength: 4, replies: 5 },
    { id: 'c2', debateId: 'd3', side: 'against', userId: 'u_dave', userName: 'DaveM', userInitials: 'DM', userColor: '#1d4e89', text: "Commercial real estate collapse from remote work has devastated urban economies. City centers in San Francisco, Chicago, and London have seen 30–40% drops in foot traffic, decimating small businesses and tax revenues.", likes: 156, time: '19 min ago', strength: 5, replies: 7 }
  ],
  'd4': [
    { id: 'e1', debateId: 'd4', side: 'for', userId: 'u_sophia', userName: 'SophiaL', userInitials: 'SL', userColor: '#2a9d8f', text: "Australia has had compulsory voting since 1924. Voter turnout consistently exceeds 90% and the country has stable, centrist governance. Countries with high turnout elect governments that better represent the full population.", likes: 267, time: '5 min ago', strength: 5, replies: 9 },
    { id: 'e2', debateId: 'd4', side: 'against', userId: 'u_frank', userName: 'FrankO', userInitials: 'FO', userColor: '#e63946', text: "A vote cast under compulsion is meaningless. If we force reluctant citizens to the ballot, we get random or protest votes that distort democratic outcomes. Quality of participation matters more than quantity.", likes: 198, time: '12 min ago', strength: 4, replies: 6 }
  ],
  'd5': [],
  'd6': []
};

export const INITIAL_LEADERBOARD: LeaderboardUser[] = [
  { id: 'u_sara', rank: 1, name: 'SaraC',  initials: 'SC', color: '#e63946', points: 3420, debates: 48, badge: '🏆 Champion' },
  { id: 'u_mike', rank: 2, name: 'MikeR',  initials: 'MR', color: '#1d4e89', points: 2891, debates: 39, badge: '⚡ Debater' },
  { id: 'u_jen',  rank: 3, name: 'JenP',   initials: 'JP', color: '#2a9d8f', points: 2014, debates: 31, badge: '🔥 Rising' },
  { id: 'u_tom',  rank: 4, name: 'TomH',   initials: 'TH', color: '#f4a261', points: 1788, debates: 27, badge: '💡 Thinker' },
  { id: 'u_alex', rank: 5, name: 'AlexD',  initials: 'AD', color: '#6c63ff', points: 1544, debates: 22, badge: '✍ Writer' },
  { id: 'u_priya', rank: 6, name: 'PriyaV', initials: 'PV', color: '#2a9d8f', points: 1201, debates: 19, badge: '🎯 Precise' },
  { id: 'u_nina', rank: 7, name: 'NinaS',  initials: 'NS', color: '#f4a261', points: 988,  debates: 17, badge: '🌟 Star' },
  { id: 'u_raj',  rank: 8, name: 'RajK',   initials: 'RK', color: '#6c63ff', points: 822,  debates: 14, badge: '📚 Scholar' },
  { id: 'u_dave', rank: 9, name: 'DaveM',  initials: 'DM', color: '#1d4e89', points: 711,  debates: 12, badge: '🎤 Vocal' },
  { id: 'u_cara', rank: 10, name: 'CaraN', initials: 'CN', color: '#e63946', points: 634,  debates: 10, badge: '⚖ Fair' },
];

export const FEED_NAMES = ['User4821','AlexD','Priya_V','JohnM','CaraN','User5821','EmilyK','DriveBy99','NehaR','SamP','User9032','LilaA'];
export const FEED_ACTIONS: [string, string, string][] = [
  ['voted FOR', '↑', 'red'],
  ['voted AGAINST', '↓', 'blue'],
  ['liked an argument', '♥', 'red'],
  ['joined the debate', '→', 'green'],
  ['posted a new argument', '✍', 'gold'],
];

export function getVotePct(debate: Debate) {
  const total = debate.votesFor + debate.votesAgainst;
  if (total === 0) return { for: 50, against: 50, total: 0 };
  return {
    for: Math.round((debate.votesFor / total) * 100),
    against: Math.round((debate.votesAgainst / total) * 100),
    total,
  };
}

export function fmt(n: number): string {
  if (n >= 1000) return (n / 1000).toFixed(1) + 'k';
  return n.toString();
}

export function fmtTime(secs: number): string {
  const m = Math.floor(secs / 60);
  const s = secs % 60;
  return m + ':' + s.toString().padStart(2, '0');
}
