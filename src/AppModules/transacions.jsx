import {
  useFinanceState,
  useFinanceDispatchContext,
} from "../context/FinanceContext";

export default function Transactions() {
  const finance = useFinanceState();
  const dispatch = useFinanceDispatchContext();
  const { transactions, accounts, activeAccountId } = finance;
  let copy = transactions.slice();
  if (activeAccountId !== "none") {
    copy = transactions.filter((e) => e.accountId === Number(activeAccountId));
  }
  return (
    <div className="transactions">
      {copy.map((tr) => {
        let type = tr.type;
        let account = accounts.find((e) => e.id === tr.accountId);
        return (
          <div key={tr.id} className={`transaction ${type}`}>
            <h2>{tr.title}</h2>
            <button
              onClick={() => {
                dispatch({
                  type: "deleteTransaction",
                  id: tr.id,
                });
              }}
            >
              <div className="closeButton"></div>
              <div className="closeButton"></div>
            </button>
            <div className="transactionInfo">
              <p>
                Счёт <span>{account.name}</span>
              </p>
              <p>
                Сумма <span>{tr.amount}</span>
              </p>
              <p>
                Категория <span>{tr.category}</span>
              </p>
            </div>
          </div>
        );
      })}
    </div>
  );
}
