"use client";

import { useState } from "react";
import { openContractCall } from "@stacks/connect";
import { uintCV, standardPrincipalCV } from "@stacks/transactions";
import { contractAddress, contractName } from "../lib/contract";

export default function CreateStream() {
  const [employee, setEmployee] = useState("");
  const [ratePerBlock, setRatePerBlock] = useState("");
  const [fund, setFund] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleCreate() {
    if (!employee || !ratePerBlock || !fund) {
      alert("Please fill in all fields");
      return;
    }

    if (!contractAddress) {
      alert("Contract address not configured");
      return;
    }

    setLoading(true);
    try {
      await openContractCall({
        contractAddress,
        contractName,
        functionName: "create-stream",
        functionArgs: [
          standardPrincipalCV(employee),
          uintCV(BigInt(ratePerBlock)),
          uintCV(BigInt(fund)),
        ],
        onFinish: (data) => {
          console.log("Transaction submitted:", data);
          alert("Stream created! Transaction ID: " + data.txId);
          setEmployee("");
          setRatePerBlock("");
          setFund("");
        },
        onCancel: () => {
          alert("Transaction cancelled");
        },
      });
    } catch (error) {
      console.error("Error creating stream:", error);
      alert("Error: " + error.message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="mt-8 p-6 bg-gray-800 rounded-lg">
      <h2 className="text-2xl font-bold mb-4">Create Salary Stream</h2>
      
      <div className="space-y-4">
        <div>
          <label className="block text-sm mb-2">Employee Address</label>
          <input
            type="text"
            placeholder="ST1234567890ABCDEF..."
            value={employee}
            onChange={(e) => setEmployee(e.target.value)}
            className="w-full px-4 py-2 bg-gray-700 rounded border border-gray-600 text-white"
          />
        </div>

        <div>
          <label className="block text-sm mb-2">Rate Per Block (microSTX)</label>
          <input
            type="number"
            placeholder="e.g., 100000"
            value={ratePerBlock}
            onChange={(e) => setRatePerBlock(e.target.value)}
            className="w-full px-4 py-2 bg-gray-700 rounded border border-gray-600 text-white"
          />
        </div>

        <div>
          <label className="block text-sm mb-2">Initial Fund (microSTX)</label>
          <input
            type="number"
            placeholder="e.g., 1000000"
            value={fund}
            onChange={(e) => setFund(e.target.value)}
            className="w-full px-4 py-2 bg-gray-700 rounded border border-gray-600 text-white"
          />
          <p className="text-xs text-gray-400 mt-1">1 STX = 1,000,000 microSTX</p>
        </div>

        <button
          onClick={handleCreate}
          disabled={loading}
          className="w-full mt-4 bg-green-600 hover:bg-green-700 px-4 py-2 rounded font-semibold disabled:opacity-50"
        >
          {loading ? "Creating..." : "Create Stream"}
        </button>
      </div>
    </div>
  );
}