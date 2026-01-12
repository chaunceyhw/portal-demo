
export interface User {
  name: string;
  avatar: string;
  email: string;
  balance: number;
}

export type SubscriptionPeriod = 'month' | 'quarter' | 'year';

export interface BillingItem {
  id: string;
  name: string;
  description?: string;
  unit: string; // e.g. "次", "1k tokens", "张"
  cost: number; // Cost in points
}

export interface SubscriptionPlan {
  period: SubscriptionPeriod;
  price: number;
  currency: string;
  pointsPerCycle: number; // Points granted per cycle (usually monthly)
  cycleName: string; // e.g. "月度额度"
  highlight?: string; // e.g. "赠送 20%"
  features: string[]; // e.g. ["优先客服", "并发数+2"]
}

export interface AppConfig {
  id: string;
  name: string;
  description: string;
  icon: string; // URL or emoji
  type: 'chat' | 'workflow' | 'tool';
  status: 'active' | 'inactive';
  inviteCode?: string;
  invitedCount?: number;
  billing: {
    modes: ('usage' | 'subscription')[]; 
    items: BillingItem[]; // List of all chargeable actions in this app
    subscriptionPlans?: SubscriptionPlan[]; 
  };
}

export interface UserSubscription {
  id: string;
  appId: string;
  appName: string;
  planName: string; // e.g. "专业版月付"
  status: 'active' | 'expired' | 'canceled';
  
  // Lifecycle
  startDate: string;
  endDate: string; // Final expiration of the contract
  
  // Cycle Logic
  cyclePointsLimit: number; // Max points for current month
  cyclePointsUsed: number; // Used points in current month
  nextResetDate: string; // When the points will refresh
  
  // Billing Logic
  allowOverage: boolean; // If true, continue service via pay-as-you-go after limit reached
}

export interface ApiEndpoint {
  id: string;
  method: 'GET' | 'POST' | 'PUT' | 'DELETE';
  path: string;
  name: string;
  description: string;
  cost: string; // e.g. "0.01 / 1k tokens"
}

export interface ApiModule {
  id: string;
  name: string;
  icon: string;
  description: string;
  endpoints: ApiEndpoint[];
}

export interface ApiKey {
  id: string;
  name: string;
  prefix: string;
  // permissions: Array of Module IDs (for full access) or Endpoint IDs (for specific access)
  permissions: string[]; 
  status: 'active' | 'revoked';
  lastUsed: string;
  createdAt: string;
}

export interface Transaction {
  id: string;
  transactionNo: string; // Added distinct transaction number
  date: string;
  type: 'charge' | 'expense';
  category: 'api' | 'subscription' | 'refund' | 'topup'; // More granular category
  amount: number;
  balanceAfter: number; // Snapshot of balance
  description: string;
  module: string;
}

export interface DailyUsage {
  date: string;
  tokens: number;
  cost: number;
}