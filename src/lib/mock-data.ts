export type CategoryKey =
  | "Housing"
  | "Groceries"
  | "Transport"
  | "Dining"
  | "Health"
  | "Utilities"
  | "Shopping"
  | "Savings";

export type Expense = {
  id: string;
  title: string;
  amount: number;
  category: CategoryKey;
  date: string;
  merchant: string;
  paymentMethod: "Card" | "Cash" | "Bank transfer" | "Wallet";
  note: string;
};

export type Budget = {
  category: CategoryKey;
  limit: number;
};

export const categories: CategoryKey[] = [
  "Housing",
  "Groceries",
  "Transport",
  "Dining",
  "Health",
  "Utilities",
  "Shopping",
  "Savings",
];

export const budgetSeed: Budget[] = [
  { category: "Housing", limit: 1450 },
  { category: "Groceries", limit: 520 },
  { category: "Transport", limit: 220 },
  { category: "Dining", limit: 300 },
  { category: "Health", limit: 180 },
  { category: "Utilities", limit: 260 },
  { category: "Shopping", limit: 340 },
  { category: "Savings", limit: 800 },
];

export const expenseSeed: Expense[] = [
  {
    id: "exp-1",
    title: "Apartment rent",
    amount: 1450,
    category: "Housing",
    date: "2026-04-01",
    merchant: "North Square Homes",
    paymentMethod: "Bank transfer",
    note: "Monthly rent",
  },
  {
    id: "exp-2",
    title: "Weekly grocery refill",
    amount: 128,
    category: "Groceries",
    date: "2026-04-05",
    merchant: "Fresh Basket",
    paymentMethod: "Card",
    note: "Vegetables, fruit, pantry staples",
  },
  {
    id: "exp-3",
    title: "Ride-hailing",
    amount: 24,
    category: "Transport",
    date: "2026-04-07",
    merchant: "SwiftCab",
    paymentMethod: "Wallet",
    note: "Client meeting commute",
  },
  {
    id: "exp-4",
    title: "Dinner with friends",
    amount: 86,
    category: "Dining",
    date: "2026-04-11",
    merchant: "Saffron Table",
    paymentMethod: "Card",
    note: "Shared meal",
  },
  {
    id: "exp-5",
    title: "Pharmacy essentials",
    amount: 41,
    category: "Health",
    date: "2026-04-13",
    merchant: "WellCare Pharmacy",
    paymentMethod: "Cash",
    note: "Vitamins and prescription refill",
  },
  {
    id: "exp-6",
    title: "Internet bill",
    amount: 58,
    category: "Utilities",
    date: "2026-04-15",
    merchant: "FiberNet",
    paymentMethod: "Bank transfer",
    note: "Monthly home internet",
  },
  {
    id: "exp-7",
    title: "Desk lamp",
    amount: 72,
    category: "Shopping",
    date: "2026-04-18",
    merchant: "House and Co",
    paymentMethod: "Card",
    note: "Home office refresh",
  },
  {
    id: "exp-8",
    title: "Emergency fund deposit",
    amount: 400,
    category: "Savings",
    date: "2026-04-19",
    merchant: "Future Reserve",
    paymentMethod: "Bank transfer",
    note: "Automated transfer",
  },
  {
    id: "exp-9",
    title: "Farmer's market",
    amount: 92,
    category: "Groceries",
    date: "2026-04-22",
    merchant: "Saturday Market",
    paymentMethod: "Cash",
    note: "Fresh produce and eggs",
  },
  {
    id: "exp-10",
    title: "Coffee and pastry",
    amount: 18,
    category: "Dining",
    date: "2026-04-23",
    merchant: "Morning Fold",
    paymentMethod: "Card",
    note: "Working session",
  },
];
