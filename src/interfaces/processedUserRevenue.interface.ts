export interface IProcessedUserRevenue {
  userId: string;
  email: string;
  totalPaidUSD: number;
  transactionCount: number;
  lastActiveDate: string;
}