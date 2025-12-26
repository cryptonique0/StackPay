"use client";

import { useState } from "react";
import { openContractCall } from "@stacks/connect";
import { uintCV } from "@stacks/transactions";
import { contractAddress, contractName } from "../lib/contract";

export default function Withdraw({ streamId, accrued, onSuccess }) {
  const [loading, setLoading] = useState(false);

  if (!streamId || !accrued || accrued <= 0) {
    return null;
  }

  const microSTXtoSTX = (amount) => (amount / 1_000_000).toFixed(6);

  const handleWithdraw = async () => {
    if (!contractAddress) {
      alert("Contract address not configured");
      return;
    }

    setLoading(true);
    try {
      await openContractCall({
        contractAddress,
        contractName,
        functionName: "withdraw",
        functionArgs: [uintCV(BigInt(streamId))],
        onFinish: (data) => {
          console.log("Withdrawal submitted:", data);
          alert(`Withdrawal successful! TX: ${data.txId}`);
          onSuccess?.();
        },
        onCancel: () => {
          alert("Withdrawal cancelled");
        },
      });
    } catch (error) {
      console.error("Withdrawal error:", error);
      alert("Error: " + error.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="mt-4 p-4 bg-blue-900 rounded-lg">
      <p className="text-sm text-gray-300 mb-3">
        You have <strong>{microSTXtoSTX(accrued)} STX</strong> available to withdraw
      </p>
      <button
        onClick={handleWithdraw}
        disabled={loading}
        className="w-full bg-purple-600 hover:bg-purple-700 disabled:opacity-50 px-4 py-2 rounded font-semibold"
      >
        {loading ? "Processing..." : `Withdraw ${microSTXtoSTX(accrued)} STX`}
      </button>
    </div>
  );
}