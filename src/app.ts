import type { IProcessedUserRevenue } from "./interfaces/processedUserRevenue.interface";
import type { IRawTransaction } from "./interfaces/rawTransaction.interface";
import type { IRawUserSubscription } from "./interfaces/rawUserSubscription.interface";
import { rawSubscriptions } from "./RawData";

class FinancialDataProcessor {
  constructor(private subscriptions: IRawUserSubscription[]) {}

  // მთავარი მეთოდი - რეპორტინგი
  public generateReport(): IProcessedUserRevenue[] {
    return this.subscriptions
      .filter((user) => user.accountStatus === "active")
      .map((user) => this.processUser(user));
  }

  // თითოეული მომხმარებლის დამუშავება
  private processUser(user: IRawUserSubscription): IProcessedUserRevenue {
    const validTransactions = user.history.filter(
      (transaction) => this.isValidTransaction(transaction) && transaction.status === "success"
    );

    const totalPaidUSD = validTransactions.reduce(
      (total, transaction) => total + this.convertToUSD(transaction),
      0
    );

    const transactionCount = validTransactions.length;

    const lastActiveDate =
      transactionCount === 0
        ? "N/A"
        : validTransactions.reduce((latest, current) => current.date > latest.date ? current : latest).date;

    return {
      userId: user.userId,
      email: user.email,
      totalPaidUSD,
      transactionCount,
      lastActiveDate,
    };
  }

  // ტრანზაქციის ვალიდაცია
  private isValidTransaction(transaction: IRawTransaction): boolean {
    return (transaction.transactionId !== undefined && transaction.amount !== undefined);
  }

  // ვალუტის კონვერტაცია
  private convertToUSD(transaction: IRawTransaction): number {
    if (transaction.amount === undefined) return 0;
    if (transaction.currency === "USD") return transaction.amount;
    return transaction.amount / 2.7;
  }
}



const processor = new FinancialDataProcessor(rawSubscriptions);
const report = processor.generateReport();
console.log(report);