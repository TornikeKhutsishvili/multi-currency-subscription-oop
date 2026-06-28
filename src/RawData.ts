import type { IRawUserSubscription } from "./interfaces/rawUserSubscription.interface";

export const rawSubscriptions: IRawUserSubscription[] = [
  {
    userId: "usr-01",
    email: "gio@gmail.com",
    accountStatus: "active",
    history: [
      {
        transactionId: "tx-101",
        amount: 50,
        currency: "USD",
        status: "success",
        date: "2026-01-10",
      },
      {
        transactionId: "tx-102",
        amount: 135,
        currency: "GEL",
        status: "success",
        date: "2026-02-15",
      },
      {
        transactionId: "tx-103",
        amount: 20,
        currency: "USD",
        status: "failed",
        date: "2026-02-20",
      },
    ],
  },
  {
    userId: "usr-02",
    email: "ani@gmail.com",
    accountStatus: "suspended",
    history: [
      {
        transactionId: "tx-104",
        amount: 100,
        currency: "USD",
        status: "success",
        date: "2026-03-01",
      },
    ],
  },
  {
    userId: "usr-03",
    email: "luka@gmail.com",
    accountStatus: "active",
    history: [
      {
        amount: 30,
        currency: "USD",
        status: "success",
        date: "2026-01-05",
      },
      {
        transactionId: "tx-105",
        amount: 40,
        currency: "USD",
        status: "success",
        date: "2026-04-12",
      },
    ],
  },
  {
    userId: "usr-04",
    email: "elene@gmail.com",
    accountStatus: "active",
    history: [],
  },
]