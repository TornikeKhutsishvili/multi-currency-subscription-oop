import type { TAccountStatus } from "../types/accountStatus.type";
import type { IRawTransaction } from "./rawTransaction.interface";

export interface IRawUserSubscription {
  userId: string;
  email: string;
  accountStatus: TAccountStatus;
  history: IRawTransaction[];
}