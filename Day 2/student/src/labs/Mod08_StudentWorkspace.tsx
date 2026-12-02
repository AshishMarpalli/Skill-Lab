import React, { useState } from "react";

interface TransferValues {
  upiId: string;
  amount: string;
  note: string;
}

interface TransferErrors {
  upiId?: string;
  amount?: string;
  note?: string;
}

// 1. Pure validation function
function validate(values: TransferValues): TransferErrors {
  const errors: TransferErrors = {};

  // UPI ID check (uses .trim() to reject blank spaces)
  const trimmedUpi = values.upiId.trim();
  if (!trimmedUpi) {
    errors.upiId = "UPI ID is required.";
  } else if (!trimmedUpi.includes("@") || trimmedUpi.startsWith("@") || trimmedUpi.endsWith("@")) {
    errors.upiId = "Enter a valid UPI ID (e.g., name@okaxis).";
  }

  // Amount check (₹1 – ₹10,000)
  const trimmedAmount = values.amount.trim();
  const numericAmount = Number(trimmedAmount);
  if (!trimmedAmount) {
    errors.amount = "Amount is required.";
  } else if (Number.isNaN(numericAmount) || numericAmount < 1 || numericAmount > 10000) {
    errors.amount = "Amount must be between ₹1 and ₹10,000.";
  }

  // Note check (min 3 non-space characters)
  const trimmedNote = values.note.trim();
  if (!trimmedNote) {
    errors.note = "Payment note is required.";
  } else if (trimmedNote.length < 3) {
    errors.note = "Note must be at least 3 characters.";
  }

  return errors;
}

export function Mod08_StudentWorkspace() {
  const [values, setValues] = useState<TransferValues>({
    upiId: "",
    amount: "",
    note: "",
  });

  const [touched, setTouched] = useState<Record<keyof TransferValues, boolean>>({
    upiId: false,
    amount: false,
    note: false,
  });

  const [submittedData, setSubmittedData] = useState<TransferValues | null>(null);

  // Derive errors on every render using the pure validate() function
  const errors = validate(values);
  const isValid = Object.keys(errors).length === 0;

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setValues((prev) => ({ ...prev, [name]: value }));
    setSubmittedData(null);
  };

  const handleBlur = (e: React.FocusEvent<HTMLInputElement>) => {
    const { name } = e.target;
    setTouched((prev) => ({ ...prev, [name]: true }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    // Mark all fields touched so any remaining errors appear immediately
    setTouched({ upiId: true, amount: true, note: true });

    // Block submission if form is invalid
    if (!isValid) return;

    setSubmittedData({
      upiId: values.upiId.trim(),
      amount: values.amount.trim(),
      note: values.note.trim(),
    });

    // Reset form after successful transfer
    setValues({ upiId: "", amount: "", note: "" });
    setTouched({ upiId: false, amount: false, note: false });
  };

  return (
    <div style={{ maxWidth: "420px", margin: "2rem auto", fontFamily: "sans-serif" }}>
      <h2>UPI Money Transfer</h2>

      <form onSubmit={handleSubmit} noValidate>
        {/* UPI ID Field */}
        <div style={{ marginBottom: "1rem" }}>
          <label htmlFor="upiId" style={{ display: "block", fontWeight: 600 }}>
            Recipient UPI ID
          </label>
          <input
            id="upiId"
            name="upiId"
            type="text"
            placeholder="e.g., rahul@okicici"
            value={values.upiId}
            onChange={handleChange}
            onBlur={handleBlur}
            style={{ width: "100%", padding: "8px", marginTop: "4px" }}
          />
          {touched.upiId && errors.upiId && (
            <p style={{ color: "#dc2626", fontSize: "0.85rem", margin: "4px 0 0" }}>
              {errors.upiId}
            </p>
          )}
        </div>

        {/* Amount Field */}
        <div style={{ marginBottom: "1rem" }}>
          <label htmlFor="amount" style={{ display: "block", fontWeight: 600 }}>
            Amount (₹)
          </label>
          <input
            id="amount"
            name="amount"
            type="number"
            placeholder="1 - 10000"
            value={values.amount}
            onChange={handleChange}
            onBlur={handleBlur}
            style={{ width: "100%", padding: "8px", marginTop: "4px" }}
          />
          {touched.amount && errors.amount && (
            <p style={{ color: "#dc2626", fontSize: "0.85rem", margin: "4px 0 0" }}>
              {errors.amount}
            </p>
          )}
        </div>

        {/* Note Field */}
        <div style={{ marginBottom: "1rem" }}>
          <label htmlFor="note" style={{ display: "block", fontWeight: 600 }}>
            Payment Note
          </label>
          <input
            id="note"
            name="note"
            type="text"
            placeholder="e.g., Canteen lunch"
            value={values.note}
            onChange={handleChange}
            onBlur={handleBlur}
            style={{ width: "100%", padding: "8px", marginTop: "4px" }}
          />
          {touched.note && errors.note && (
            <p style={{ color: "#dc2626", fontSize: "0.85rem", margin: "4px 0 0" }}>
              {errors.note}
            </p>
          )}
        </div>

        <button
          type="submit"
          style={{
            padding: "10px 16px",
            backgroundColor: isValid ? "#16a34a" : "#9ca3af",
            color: "#fff",
            border: "none",
            borderRadius: "4px",
            cursor: isValid ? "pointer" : "not-allowed",
            fontWeight: 600,
          }}
        >
          Send Money
        </button>
      </form>

      {submittedData && (
        <div
          style={{
            marginTop: "1.25rem",
            padding: "12px",
            backgroundColor: "#dcfce7",
            color: "#166534",
            borderRadius: "6px",
          }}
        >
          <strong>Transfer Successful!</strong> Sent ₹{submittedData.amount} to{" "}
          <code>{submittedData.upiId}</code> ({submittedData.note}).
        </div>
      )}
    </div>
  );
}