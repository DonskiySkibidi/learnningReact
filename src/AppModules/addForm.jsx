import {
  useFinanceDispatchContext,
  useFinanceState,
} from "../context/FinanceContext";
import { useState } from "react";
import { Select } from "antd";

export default function AddPaymentForm() {
  const dispatch = useFinanceDispatchContext();
  const finance = useFinanceState();
  const [account, setAccount] = useState("none");

  const [operationType, setOperationType] = useState("none");

  const [sum, setSum] = useState("");

  const [nameCategory, setNameCategory] = useState("");

  const [titleName, setTitleName] = useState("");

  const { accounts } = finance;
  return (
    <div className="addPayment">
      <h2>Добавить платеж</h2>
      <form
        name="addPaymentForm"
        action="#"
        method="post"
        onSubmit={(e) => {
          e.preventDefault();
          let accId = account;
          let paymentType = operationType;
          let amount = sum;
          let checkTitle = titleName;
          let checkCategory = nameCategory;
          if (accId === "none" || paymentType === "none") return;
          dispatch({
            type: paymentType,
            id: Number(accId),
            amount: Number(amount),
            checkTitle: checkTitle,
            checkCategory: checkCategory,
          });
        }}
      >
        <div className="formGroup">
          <label htmlFor="accountSelectId">Выберете счёт</label>
          <Select
            id="accountSelectId"
            defaultValue="none"
            styles={{
              input: {
                backgroundColor: "transparent",
                border: "none",
                borderRadius: "0",
                boxShadow: "none",
                color: "inherit",
              },
            }}
            onChange={(e) => {
              setAccount(e);
            }}
            options={[
              { value: "none", label: "Не выбрано", disabled: true },

              ...accounts.map((e) => {
                return {
                  value: e.id,

                  label: e.name,
                };
              }),
            ]}
          />
        </div>

        <div className="formGroup">
          <label htmlFor="paymentTypeId">Выберете тип операции</label>
          <Select
            defaultValue={"none"}
            id="paymentTypeId"
            styles={{
              input: {
                backgroundColor: "transparent",
                border: "none",
                borderRadius: "0",
                boxShadow: "none",
                color: "inherit",
              },
            }}
            onChange={(e) => {
              setOperationType(e);
            }}
            options={[
              { value: "none", disabled: true, label: "Не выбрано" },

              { value: "expense", label: "Расход" },

              { value: "income", label: "Доход" },
            ]}
          />
        </div>
        <div className="formGroup">
          <label htmlFor="CheckAmountId">Сумма</label>
          <input
            type="number"
            name="checkSum"
            id="CheckAmountId"
            value={sum}
            onChange={(e) => {
              setSum(Number(e.target.value));
            }}
            min={1}
            required={true}
          />
        </div>
        <div className="formGroup">
          <label htmlFor="categoryNameId">Название категории</label>
          <input
            type="text"
            name="categoryName"
            id="categoryNameId"
            required={true}
            value={nameCategory}
            onChange={(e) => {
              setNameCategory(e.target.value);
            }}
          />
        </div>
        <div className="formGroup">
          <label htmlFor="titleNameId">Титул</label>
          <input
            type="text"
            name="titleName"
            id="titleNameId"
            required={true}
            value={titleName}
            onChange={(e) => {
              setTitleName(e.target.value);
            }}
          />
        </div>
        <div className="submitForm">
          <button className="submitButton" type="submit">
            Подтвердить
          </button>
        </div>
      </form>
    </div>
  );
}
