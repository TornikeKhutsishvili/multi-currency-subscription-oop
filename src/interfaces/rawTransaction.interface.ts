import type { TCurrency } from "../types/currency.type";
import type { TypeTransactionStatus } from "../types/transactionStatus.type";

export interface IRawTransaction {
  transactionId?: string;
  amount?: number;
  currency: TCurrency;
  status: TypeTransactionStatus;
  date: string;
}