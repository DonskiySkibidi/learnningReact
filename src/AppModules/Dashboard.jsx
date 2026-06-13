import { useFinanceState } from "../context/FinanceContext";
import AddPaymentForm from "./addForm";
import Transactions from "./transacions";
import Balance from "./balance";

export default function Dashboard() {
  const financeState = useFinanceState();

  const { accounts, activeAccountId } = financeState;

  return (
    <div className="dashboard-container">
      <div className="main-content">
        <div className="total-balance-block">
          <div className="dashboard-header">
            <h1>
              Всего:{" "}
              {`${accounts.reduce((acc, next) => acc + next.balance, 0).toFixed(2)} руб.`}
            </h1>
          </div>
          <div className="balances">
            {accounts.map((e) => {
              return (
                <Balance
                  isActive={activeAccountId === e.id}
                  key={e.id}
                  acc={e}
                ></Balance>
              );
            })}
          </div>
        </div>

        <AddPaymentForm />
      </div>

      <aside className="sidebar">
        <h2>История операций</h2>
        <Transactions />
      </aside>
    </div>
  );
}
