import { useImmerReducer } from "use-immer";
import { useEffect } from "react";
import {
  FinanceStateContext,
  FinanceDispatchContext,
  financeReducer,
  initialFinanceState,
} from "../context/FinanceContext";

function loadLocalStorage() {
  const key = "finance";
  try {
    const json = localStorage.getItem(key);
    const object = JSON.parse(json);
    if (object) {
      return object;
    } else {
      return initialFinanceState;
    }
  } catch (error) {
    console.log(error);
    return initialFinanceState;
  }
}

const loadedFinance = loadLocalStorage();

function FinanceProvider({ children }) {
  const [financeState, dispatch] = useImmerReducer(
    financeReducer,
    loadedFinance,
  );
  useEffect(() => {
    localStorage.setItem("finance", JSON.stringify(financeState));
  }, [financeState.transactions, financeState.accounts]);
  return (
    <FinanceStateContext value={financeState}>
      <FinanceDispatchContext value={dispatch}>
        {children}
      </FinanceDispatchContext>
    </FinanceStateContext>
  );
}

export default FinanceProvider;
