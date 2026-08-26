"use client";

import { FormEvent, useState } from "react";
import Link from "next/link";

export default function MoneySharePage() {
  const [totalAmount, setTotalAmount] = useState("");
  const [numberOfPeople, setNumberOfPeople] = useState("");
  const [shareAmount, setShareAmount] = useState<number | null>(null);
  const [errorMessage, setErrorMessage] = useState("");

  function handleCalculate(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const amount = Number(totalAmount);
    const people = Number(numberOfPeople);

    if (!amount || amount < 0 || !Number.isFinite(amount)) {
      setShareAmount(null);
      setErrorMessage("กรุณาป้อนจำนวนเงินที่มากกว่าหรือเท่ากับ 0 บาท");
      return;
    }

    if (!people || people < 1 || !Number.isInteger(people)) {
      setShareAmount(null);
      setErrorMessage("กรุณาป้อนจำนวนคนเป็นเลขจำนวนเต็มอย่างน้อย 1 คน");
      return;
    }

    setErrorMessage("");
    setShareAmount(amount / people);
  }

  return (
    <main className="calculator-page">
      <div className="calculator-orbit calculator-orbit-pink" aria-hidden="true" />
      <div className="calculator-orbit calculator-orbit-blue" aria-hidden="true" />
      <section className="calculator-shell" aria-labelledby="calculator-title">
        <Link className="back-link" href="/">
          <span aria-hidden="true">←</span> กลับหน้าหลัก
        </Link>
        <div className="calculator-heading">
          <p className="eyebrow">Money Share App</p>
          <h1 id="calculator-title">คำนวณเงินที่ต้องแชร์</h1>
          <p>ป้อนยอดค่าใช้จ่ายและจำนวนคน ระบบจะคำนวณยอดที่แต่ละคนต้องจ่ายให้ทันที</p>
        </div>

        <form className="calculator-form" onSubmit={handleCalculate}>
          <label htmlFor="total-amount">จำนวนเงินทั้งหมด (บาท)</label>
          <input
            id="total-amount"
            type="number"
            min="0"
            step="0.01"
            inputMode="decimal"
            placeholder="เช่น 1,500"
            value={totalAmount}
            onChange={(event) => setTotalAmount(event.target.value)}
          />

          <label htmlFor="number-of-people">จำนวนคน</label>
          <input
            id="number-of-people"
            type="number"
            min="1"
            step="1"
            inputMode="numeric"
            placeholder="เช่น 4"
            value={numberOfPeople}
            onChange={(event) => setNumberOfPeople(event.target.value)}
          />

          {errorMessage && <p className="form-error" role="alert">{errorMessage}</p>}
          <button className="calculate-button" type="submit">
            คำนวณเงินต่อคน <span aria-hidden="true">→</span>
          </button>
        </form>

        <div className={`result-box${shareAmount === null ? " result-placeholder" : ""}`} aria-live="polite">
          <p className="result-label">แต่ละคนต้องจ่าย</p>
          {shareAmount === null ? (
            <p className="result-hint">ผลลัพธ์จะแสดงที่นี่</p>
          ) : (
            <p className="result-amount">
              {shareAmount.toLocaleString("th-TH", {
                minimumFractionDigits: 2,
                maximumFractionDigits: 2,
              })} <span>บาท</span>
            </p>
          )}
        </div>
      </section>
    </main>
  );
}