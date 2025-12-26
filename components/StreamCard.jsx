"use client";

import { openContractCall } from "@stacks/connect";
import { uintCV } from "@stacks/transactions";
import { contractAddress, contractName } from "../lib/contract";

export default function StreamCard({ stream, id, accrued, onRefresh }) {
  const formatAddress = (addr) => `${addr.slice(0, 8)}...${addr.slice(-6)}`;
  const microSTXtoSTX = (amount) => (amount / 1_000_000).toFixed(6);

  async function handleWithdraw() {
    try {
      await openContractCall({
        contractAddress,
        contractName,
        functionName: "withdraw",
        functionArgs: [uintCV(BigInt(id))],
        onFinish: (data) => {
          console.log("Withdrawal submitted:", data);
          alert("Withdrawal submitted! TX: " + data.txId);
          onRefresh?.();
        },
        onCancel: () => alert("Withdrawal cancelled"),
      });
    } catch (error) {
      console.error("Error:", error);
      alert("Error: " + error.message);
    }
  }

  async function handleCancel() {
    if (!confirm("Cancel stream and refund remaining balance?")) return;

    try {
      await openContractCall({
        contractAddress,
        contractName,
        functionName: "cancel-stream",
        functionArgs: [uintCV(BigInt(id))],
        onFinish: (data) => {
          alert("Stream cancelled! TX: " + data.txId);
          onRefresh?.();
        },
        onCancel: () => alert("Cancelled"),
      });
    } catch (error) {
      console.error("Error:", error);
      alert("Error: " + error.message);
    }
  }

  async function handlePause() {
    try {
      await openContractCall({
        contractAddress,
        contractName,
        functionName: "pause-stream",
        functionArgs: [uintCV(BigInt(id))],
        onFinish: (data) => {
          alert("Stream paused!");
          onRefresh?.();
        },
        onCancel: () => alert("Cancelled"),
      });
    } catch (error) {
      console.error("Error:", error);
      alert("Error: " + error.message);
    }
  }

  if (!stream) return null;

  const isActive = stream.active;
  const balance = stream.balance || 0;
  const ratePerBlock = stream["rate-per-block"] || 0;
  const totalWithdrawn = stream["total-withdrawn"] || 0;

  return (
    <div className="p-4 bg-gray-800 rounded-lg border border-gray-700 hover:border-blue-500 transition">
      <div className="flex justify-between items-start mb-3">
        <div>
          <p className="text-sm text-gray-400">Stream #{id}</p>
          <p className="text-xs text-gray-500">
            Status: <span className={isActive ? "text-green-400" : "text-red-400"}>
              {isActive ? "Active" : "Inactive"}
            </span>
          </p>
        </div>
        {isActive && accrued > 0 && (
          <span className="bg-blue-600 px-2 py-1 rounded text-xs font-semibold">
            {microSTXtoSTX(accrued)} STX pending
          </span>
        )}
      </div>

      <div className="space-y-2 text-sm mb-4">
        <p>
          <span className="text-gray-400">Employer:</span> {formatAddress(stream.employer)}
        </p>
        <p>
          <span className="text-gray-400">Employee:</span> {formatAddress(stream.employee)}
        </p>
        <p>
          <span className="text-gray-400">Rate:</span> {microSTXtoSTX(ratePerBlock)} STX/block
        </p>
        <p>
          <span className="text-gray-400">Balance:</span> {microSTXtoSTX(balance)} STX
        </p>
        <p>
          <span className="text-gray-400">Withdrawn:</span> {microSTXtoSTX(totalWithdrawn)} STX
        </p>
      </div>

      {isActive && accrued > 0 && (
        <button
          onClick={handleWithdraw}
          className="w-full mb-2 bg-green-600 hover:bg-green-700 px-3 py-2 rounded text-sm font-semibold"
        >
          Withdraw {microSTXtoSTX(accrued)} STX
        </button>
      )}

      <div className="flex gap-2 text-xs">
        {isActive && (
          <>
            <button
              onClick={handlePause}
              className="flex-1 bg-yellow-600 hover:bg-yellow-700 px-2 py-1 rounded"
            >
              Pause
            </button>
            <button
              onClick={handleCancel}
              className="flex-1 bg-red-600 hover:bg-red-700 px-2 py-1 rounded"
            >
              Cancel
            </button>
          </>
        )}
      </div>
    </div>
  );
}