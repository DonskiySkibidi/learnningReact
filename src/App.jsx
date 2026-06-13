import "./css/App.css";
import FinanceProvider from "./AppModules/FinanceProvider";
// import { useFinanceState } from "./context/FinanceContext";
import Dashboard from "./AppModules/Dashboard";
function Main() {
  return (
    <FinanceProvider>
      <Dashboard />
    </FinanceProvider>
  );
}


export default Main;
