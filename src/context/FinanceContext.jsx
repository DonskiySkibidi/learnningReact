import { createContext } from "react";
import { useContext } from "react";

export function financeReducer(draft, action) {
  switch (action.type) {
    case "expense": {
      const balanceObj = draft.accounts.find((e) => e.id === action.id);
      const money = balanceObj.balance - action.amount;
      balanceObj.balance = money > 0 ? money : 0;
      let date = new Date();
      draft.transactions.push({
        id:
          draft.transactions.length > 0
            ? Math.max(...draft.transactions.map((e) => e.id)) + 1
            : 1,
        accountId: balanceObj.id,
        type: action.type,
        amount: action.amount,
        category: action.checkCategory,
        title: action.checkTitle,
        date: `${date.getFullYear()}-${date.getMonth()}-${date.getDate()}`,
      });
      break;
    }
    case "income": {
      const balanceObj = draft.accounts.find((e) => e.id === action.id);
      const money = balanceObj.balance + action.amount;
      balanceObj.balance = money;
      let date = new Date();
      draft.transactions.push({
        id:
          draft.transactions.length > 0
            ? Math.max(...draft.transactions.map((e) => e.id)) + 1
            : 1,
        accountId: balanceObj.id,
        type: action.type,
        amount: action.amount,
        category: action.checkCategory,
        title: action.checkTitle,
        date: `${date.getFullYear()}-${date.getMonth()}-${date.getDate()}`,
      });
      break;
    }
    case "changeActiveAccountId": {
      if (action.accID === draft.activeAccountId) {
        draft.activeAccountId = "none";
        break;
      }
      draft.activeAccountId = action.accID;
      break;
    }
    case "deleteTransaction": {
      const tr = draft.transactions.find((e) => e.id === action.id);
      const cart = draft.accounts.find((e) => e.id === tr.accountId);
      const trIndex = draft.transactions.findIndex((e) => e.id === action.id);
      if (tr.type === "expense") {
        cart.balance += tr.amount;
      } else {
        cart.balance -= tr.amount;
      }

      draft.transactions.splice(trIndex, 1);
      break;
    }
  }
}

export const initialFinanceState = {
  activeAccountId: "none",
  accounts: [
    { id: 1, name: "Основная карта", balance: 45000, color: "#60519b" },
    { id: 2, name: "Сберегательный вклад", balance: 120000, color: "#2ecc71" },
    { id: 3, name: "Наличка", balance: 3500, color: "#f1c40f" },
  ],
  transactions: [
    {
      id: 101,
      accountId: 1,
      type: "expense",
      category: "Продукты",
      amount: 1200,
      date: "2026-06-08",
      title: "ВкусВилл",
    },
    {
      id: 102,
      accountId: 1,
      type: "income",
      category: "Зарплата",
      amount: 80000,
      date: "2026-06-01",
      title: "Аванс",
    },
    {
      id: 103,
      accountId: 2,
      type: "expense",
      category: "Инвестиции",
      amount: 5000,
      date: "2026-06-05",
      title: "Покупка акций",
    },
  ],
};

export const FinanceStateContext = createContext(null);

export const FinanceDispatchContext = createContext(null);

export function useFinanceState() {
  const context = useContext(FinanceStateContext);
  if (!context) {
    throw new Error(
      "useFinanceState должен использоваться внутри FinanceProvider",
    );
  }
  return context;
}
export function useFinanceDispatchContext() {
  const context = useContext(FinanceDispatchContext);
  if (!context) {
    throw new Error(
      "useFinanceDispatchContext должен использоваться внутри FinanceProvider",
    );
  }
  return context;
}
