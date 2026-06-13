import { useFinanceDispatchContext } from "../context/FinanceContext";

export default function Balance({ acc, isActive }) {
  const dispatch = useFinanceDispatchContext();

  return (
    <div
      className={`balance-item ${isActive ? "active" : ""}`}
      onClick={() => {
        dispatch({
          type: "changeActiveAccountId",
          accID: acc.id,
        });
      }}
    >
      <h2 className="balance-title">{`${acc.name}`}</h2>
      <p className="balance-amount">{`${acc.balance} руб.`}</p>
    </div>
  );
}
