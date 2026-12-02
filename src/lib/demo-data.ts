export type PaymentChannel = "JazzCash" | "Easypaisa" | "Raast" | "IBFT" | "Bank branch";

export interface Transaction {
  id: string;
  time: string;
  sender: string;
  receiver: string;
  channel: PaymentChannel;
  amount: number;
  city: string;
  riskScore: number;
  ringId?: string;
}

export interface DemoAlert {
  id: string;
  time: string;
  account: string;
  ringId: string;
  riskScore: number;
  detail: string;
}

export interface NetworkAccount {
  id: string;
  name: string;
  city: string;
  wallet: PaymentChannel;
  incoming: number;
  outgoing: number;
  counterparties: number;
  riskScore: number;
  isRingMember: boolean;
}

export interface TransferLink {
  source: string;
  target: string;
  value: number;
  isRingEdge: boolean;
}

export const DETECTED_RING = {
  id: "RING-0427",
  members: 10,
  totalMoved: 18_740_000,
  timeSpan: "3h 18m",
  pattern: "Fan-in · rapid pass-through · cycle",
  confidence: 0.97,
  firstSeen: "02 Dec 2026 · 11:14 PKT",
};

export const RING_ACCOUNTS: NetworkAccount[] = [
  {
    id: "PK-WLT-8841",
    name: "Ayesha Khan",
    city: "Karachi",
    wallet: "JazzCash",
    incoming: 2_740_000,
    outgoing: 2_610_000,
    counterparties: 14,
    riskScore: 0.98,
    isRingMember: true,
  },
  {
    id: "PK-WLT-1276",
    name: "Bilal Ahmed",
    city: "Lahore",
    wallet: "Easypaisa",
    incoming: 1_940_000,
    outgoing: 1_880_000,
    counterparties: 9,
    riskScore: 0.92,
    isRingMember: true,
  },
  {
    id: "PK-BNK-6132",
    name: "Mahira Javed",
    city: "Peshawar",
    wallet: "IBFT",
    incoming: 1_720_000,
    outgoing: 1_680_000,
    counterparties: 8,
    riskScore: 0.89,
    isRingMember: true,
  },
  {
    id: "PK-WLT-4419",
    name: "Usman Raza",
    city: "Karachi",
    wallet: "Raast",
    incoming: 2_230_000,
    outgoing: 2_190_000,
    counterparties: 11,
    riskScore: 0.96,
    isRingMember: true,
  },
  {
    id: "PK-WLT-9045",
    name: "Sana Iqbal",
    city: "Quetta",
    wallet: "JazzCash",
    incoming: 1_610_000,
    outgoing: 1_540_000,
    counterparties: 7,
    riskScore: 0.86,
    isRingMember: true,
  },
  {
    id: "PK-BNK-3528",
    name: "Hamza Tariq",
    city: "Islamabad",
    wallet: "IBFT",
    incoming: 2_460_000,
    outgoing: 2_380_000,
    counterparties: 12,
    riskScore: 0.94,
    isRingMember: true,
  },
  {
    id: "PK-WLT-2914",
    name: "Zainab Noor",
    city: "Lahore",
    wallet: "Easypaisa",
    incoming: 1_380_000,
    outgoing: 1_320_000,
    counterparties: 6,
    riskScore: 0.84,
    isRingMember: true,
  },
  {
    id: "PK-WLT-7780",
    name: "Farhan Siddiqui",
    city: "Karachi",
    wallet: "Raast",
    incoming: 1_970_000,
    outgoing: 1_910_000,
    counterparties: 10,
    riskScore: 0.91,
    isRingMember: true,
  },
  {
    id: "PK-BNK-1653",
    name: "Hira Malik",
    city: "Peshawar",
    wallet: "IBFT",
    incoming: 1_290_000,
    outgoing: 1_240_000,
    counterparties: 5,
    riskScore: 0.82,
    isRingMember: true,
  },
  {
    id: "PK-WLT-5307",
    name: "Omar Farooq",
    city: "Quetta",
    wallet: "JazzCash",
    incoming: 1_400_000,
    outgoing: 1_310_000,
    counterparties: 8,
    riskScore: 0.87,
    isRingMember: true,
  },
];

const OUTSIDE_ACCOUNTS: NetworkAccount[] = [
  {
    id: "PK-WLT-6108",
    name: "Nadia Bibi",
    city: "Karachi",
    wallet: "Easypaisa",
    incoming: 210_000,
    outgoing: 390_000,
    counterparties: 3,
    riskScore: 0.21,
    isRingMember: false,
  },
  {
    id: "PK-WLT-4082",
    name: "Saad Hussain",
    city: "Lahore",
    wallet: "JazzCash",
    incoming: 320_000,
    outgoing: 280_000,
    counterparties: 2,
    riskScore: 0.18,
    isRingMember: false,
  },
  {
    id: "PK-BNK-9374",
    name: "Imran Shah",
    city: "Islamabad",
    wallet: "IBFT",
    incoming: 540_000,
    outgoing: 630_000,
    counterparties: 4,
    riskScore: 0.31,
    isRingMember: false,
  },
  {
    id: "PK-WLT-2264",
    name: "Noreen Akhtar",
    city: "Peshawar",
    wallet: "Raast",
    incoming: 180_000,
    outgoing: 240_000,
    counterparties: 2,
    riskScore: 0.12,
    isRingMember: false,
  },
  {
    id: "PK-WLT-5390",
    name: "Danish Ali",
    city: "Quetta",
    wallet: "JazzCash",
    incoming: 420_000,
    outgoing: 510_000,
    counterparties: 3,
    riskScore: 0.26,
    isRingMember: false,
  },
  {
    id: "PK-BNK-2851",
    name: "Sadia Parveen",
    city: "Karachi",
    wallet: "IBFT",
    incoming: 270_000,
    outgoing: 330_000,
    counterparties: 2,
    riskScore: 0.16,
    isRingMember: false,
  },
  {
    id: "PK-WLT-7143",
    name: "Waqas Ahmed",
    city: "Lahore",
    wallet: "Easypaisa",
    incoming: 370_000,
    outgoing: 490_000,
    counterparties: 4,
    riskScore: 0.29,
    isRingMember: false,
  },
  {
    id: "PK-WLT-9026",
    name: "Rida Anwar",
    city: "Islamabad",
    wallet: "Raast",
    incoming: 160_000,
    outgoing: 190_000,
    counterparties: 2,
    riskScore: 0.11,
    isRingMember: false,
  },
];

export const NETWORK_ACCOUNTS = [...RING_ACCOUNTS, ...OUTSIDE_ACCOUNTS];

export const NETWORK_LINKS: TransferLink[] = [
  { source: "PK-WLT-6108", target: "PK-WLT-8841", value: 740_000, isRingEdge: false },
  { source: "PK-WLT-4082", target: "PK-WLT-1276", value: 520_000, isRingEdge: false },
  { source: "PK-BNK-9374", target: "PK-BNK-6132", value: 680_000, isRingEdge: false },
  { source: "PK-WLT-2264", target: "PK-WLT-4419", value: 410_000, isRingEdge: false },
  { source: "PK-WLT-5390", target: "PK-WLT-9045", value: 390_000, isRingEdge: false },
  { source: "PK-BNK-2851", target: "PK-BNK-3528", value: 620_000, isRingEdge: false },
  { source: "PK-WLT-7143", target: "PK-WLT-2914", value: 470_000, isRingEdge: false },
  { source: "PK-WLT-9026", target: "PK-WLT-7780", value: 330_000, isRingEdge: false },
  { source: "PK-WLT-1276", target: "PK-WLT-4419", value: 1_820_000, isRingEdge: true },
  { source: "PK-BNK-6132", target: "PK-WLT-4419", value: 1_610_000, isRingEdge: true },
  { source: "PK-WLT-9045", target: "PK-WLT-4419", value: 1_430_000, isRingEdge: true },
  { source: "PK-WLT-4419", target: "PK-BNK-3528", value: 2_180_000, isRingEdge: true },
  { source: "PK-BNK-3528", target: "PK-WLT-7780", value: 1_920_000, isRingEdge: true },
  { source: "PK-WLT-7780", target: "PK-BNK-1653", value: 1_240_000, isRingEdge: true },
  { source: "PK-BNK-1653", target: "PK-WLT-5307", value: 1_180_000, isRingEdge: true },
  { source: "PK-WLT-5307", target: "PK-WLT-8841", value: 1_310_000, isRingEdge: true },
  { source: "PK-WLT-8841", target: "PK-WLT-1276", value: 1_760_000, isRingEdge: true },
  { source: "PK-WLT-8841", target: "PK-BNK-6132", value: 1_240_000, isRingEdge: true },
  { source: "PK-WLT-4419", target: "PK-WLT-2914", value: 940_000, isRingEdge: true },
  { source: "PK-WLT-4419", target: "PK-WLT-7780", value: 1_010_000, isRingEdge: true },
  { source: "PK-WLT-2914", target: "PK-WLT-5307", value: 1_030_000, isRingEdge: true },
];

export const INITIAL_TRANSACTIONS: Transaction[] = [
  {
    id: "TX-904281",
    time: "14:32:18",
    sender: "Ayesha Khan",
    receiver: "Bilal Ahmed",
    channel: "JazzCash",
    amount: 1_760_000,
    city: "Karachi",
    riskScore: 0.96,
    ringId: DETECTED_RING.id,
  },
  {
    id: "TX-904280",
    time: "14:32:11",
    sender: "Mahira Javed",
    receiver: "Usman Raza",
    channel: "IBFT",
    amount: 1_610_000,
    city: "Peshawar",
    riskScore: 0.91,
    ringId: DETECTED_RING.id,
  },
  {
    id: "TX-904279",
    time: "14:31:56",
    sender: "Nadia Bibi",
    receiver: "Ayesha Khan",
    channel: "Easypaisa",
    amount: 740_000,
    city: "Karachi",
    riskScore: 0.88,
    ringId: DETECTED_RING.id,
  },
  {
    id: "TX-904278",
    time: "14:31:41",
    sender: "Hamza Tariq",
    receiver: "Farhan Siddiqui",
    channel: "Raast",
    amount: 1_920_000,
    city: "Islamabad",
    riskScore: 0.89,
    ringId: DETECTED_RING.id,
  },
  {
    id: "TX-904277",
    time: "14:31:27",
    sender: "Saad Hussain",
    receiver: "Bilal Ahmed",
    channel: "JazzCash",
    amount: 520_000,
    city: "Lahore",
    riskScore: 0.27,
  },
  {
    id: "TX-904276",
    time: "14:31:08",
    sender: "Zainab Noor",
    receiver: "Omar Farooq",
    channel: "Easypaisa",
    amount: 1_030_000,
    city: "Lahore",
    riskScore: 0.84,
    ringId: DETECTED_RING.id,
  },
  {
    id: "TX-904275",
    time: "14:30:52",
    sender: "Imran Shah",
    receiver: "Mahira Javed",
    channel: "IBFT",
    amount: 680_000,
    city: "Islamabad",
    riskScore: 0.34,
  },
  {
    id: "TX-904274",
    time: "14:30:31",
    sender: "Sana Iqbal",
    receiver: "Hamza Tariq",
    channel: "JazzCash",
    amount: 1_430_000,
    city: "Quetta",
    riskScore: 0.87,
    ringId: DETECTED_RING.id,
  },
];

export const INITIAL_ALERTS: DemoAlert[] = [
  {
    id: "ALT-0112",
    time: "14:32:18",
    account: "Ayesha Khan",
    ringId: DETECTED_RING.id,
    riskScore: 0.98,
    detail: "10-account pass-through pattern",
  },
  {
    id: "ALT-0111",
    time: "14:31:56",
    account: "Usman Raza",
    ringId: DETECTED_RING.id,
    riskScore: 0.94,
    detail: "Funds converged from 14 wallets",
  },
  {
    id: "ALT-0110",
    time: "14:31:27",
    account: "Hamza Tariq",
    ringId: DETECTED_RING.id,
    riskScore: 0.89,
    detail: "Rapid onward transfer detected",
  },
];

export const CONTRIBUTING_FACTORS = [
  { factor: "Flow pattern", score: 93 },
  { factor: "Timing", score: 87 },
  { factor: "Device reuse", score: 78 },
  { factor: "Amount structuring", score: 72 },
];

const STREAM_SENDERS = [
  "Ayesha Khan",
  "Bilal Ahmed",
  "Sana Iqbal",
  "Nadia Bibi",
  "Hamza Tariq",
  "Danish Ali",
  "Hira Malik",
  "Imran Shah",
];
const STREAM_RECEIVERS = [
  "Usman Raza",
  "Mahira Javed",
  "Farhan Siddiqui",
  "Zainab Noor",
  "Omar Farooq",
  "Saad Hussain",
  "Rida Anwar",
  "Waqas Ahmed",
];
const CHANNELS: PaymentChannel[] = ["JazzCash", "Easypaisa", "Raast", "IBFT", "Bank branch"];
const CITIES = ["Karachi", "Lahore", "Peshawar", "Quetta", "Islamabad"];
const STREAM_SCORES = [0.18, 0.31, 0.52, 0.89, 0.27, 0.94, 0.63, 0.42];
const AMOUNTS = [84_500, 176_000, 520_000, 740_000, 1_240_000, 1_760_000, 2_640_000];

function valueAt<T>(items: T[], index: number): T {
  const item = items[index % items.length];
  if (item === undefined) throw new Error("Demo data list cannot be empty.");
  return item;
}

export function isHighRisk(score: number): boolean {
  return score > 0.8;
}

export function makeLiveTransaction(sequence: number, muleBurst = false): Transaction {
  const score = muleBurst ? 0.88 + (sequence % 6) * 0.02 : valueAt(STREAM_SCORES, sequence);
  const seconds = (14 * 60 * 60 + 32 * 60 + 18 + sequence * 9) % 86_400;
  const hour = String(Math.floor(seconds / 3_600)).padStart(2, "0");
  const minute = String(Math.floor((seconds % 3_600) / 60)).padStart(2, "0");
  const second = String(seconds % 60).padStart(2, "0");

  return {
    id: `TX-${String(904282 + sequence).padStart(6, "0")}`,
    time: `${hour}:${minute}:${second}`,
    sender: valueAt(STREAM_SENDERS, sequence),
    receiver: valueAt(STREAM_RECEIVERS, sequence + 3),
    channel: valueAt(CHANNELS, sequence + 2),
    amount: valueAt(AMOUNTS, sequence + 1),
    city: valueAt(CITIES, sequence + 4),
    riskScore: score,
    ...(isHighRisk(score) ? { ringId: DETECTED_RING.id } : {}),
  };
}

export function alertFromTransaction(transaction: Transaction): DemoAlert {
  return {
    id: `ALT-${transaction.id.slice(-4)}`,
    time: transaction.time,
    account: transaction.sender,
    ringId: transaction.ringId ?? DETECTED_RING.id,
    riskScore: transaction.riskScore,
    detail: transaction.ringId ? "Linked transfer in RING-0427" : "High-risk transaction",
  };
}