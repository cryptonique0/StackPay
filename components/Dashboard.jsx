"use client";

import { useState, useEffect } from "react";
import { getLocalStorage } from "@stacks/connect";
import { contractAddress, contractName, fetchStreams, getStreamDetails } from "../lib/contract";
import StreamCard from "./StreamCard";
import CreateStream from "./CreateStream";

export default function Dashboard() {
  const [streams, setStreams] = useState([]);
  const [accrued, setAccrued] = useState({});
  const [loading, setLoading] = useState(true);
  const [userAddress, setUserAddress] = useState(null);
  const [filter, setFilter] = useState("all"); // all, employer, employee
  const [refreshKey, setRefreshKey] = useState(0);

  useEffect(() => {
    const data = getLocalStorage();
    setUserAddress(data?.addresses?.stx?.[0]?.address);
  }, []);

  useEffect(() => {
    if (!contractAddress) {
      console.error("Contract address not configured");
      return;
    }

    loadStreams();
  }, [refreshKey]);

  const loadStreams = async () => {
    setLoading(true);
    try {
      // This would fetch streams from your contract
      // For now, we'll use placeholder data
      console.log("Loading streams from contract:", contractAddress);
      setStreams([]);
      setAccrued({});
    } catch (error) {
      console.error("Failed to load streams:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleRefresh = () => {
    setRefreshKey((prev) => prev + 1);
  };

  const filteredStreams = streams.filter((stream, id) => {
    if (filter === "employer") return stream.employer === userAddress;
    if (filter === "employee") return stream.employee === userAddress;
    return true;
  });

  const totalBalance = streams.reduce(
    (sum, stream) => sum + (stream.balance || 0),
    0
  );
  const totalAccrued = Object.values(accrued).reduce((sum, val) => sum + val, 0);

  const microSTXtoSTX = (amount) => (amount / 1_000_000).toFixed(6);

  return (
    <div className="space-y-6">
      {/* Stats Section */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="p-4 bg-gray-800 rounded-lg border border-gray-700">
          <p className="text-gray-400 text-sm">Total Streams</p>
          <p className="text-2xl font-bold mt-1">{streams.length}</p>
        </div>
        <div className="p-4 bg-gray-800 rounded-lg border border-gray-700">
          <p className="text-gray-400 text-sm">Contract Balance</p>
          <p className="text-2xl font-bold mt-1">{microSTXtoSTX(totalBalance)} STX</p>
        </div>
        <div className="p-4 bg-gray-800 rounded-lg border border-gray-700">
          <p className="text-gray-400 text-sm">Your Pending</p>
          <p className="text-2xl font-bold mt-1 text-blue-400">
            {microSTXtoSTX(totalAccrued)} STX
          </p>
        </div>
      </div>

      {/* Filter Section */}
      <div className="flex gap-2 flex-wrap">
        <button
          onClick={() => setFilter("all")}
          className={`px-4 py-2 rounded ${
            filter === "all"
              ? "bg-blue-600"
              : "bg-gray-700 hover:bg-gray-600"
          }`}
        >
          All Streams
        </button>
        <button
          onClick={() => setFilter("employer")}
          className={`px-4 py-2 rounded ${
            filter === "employer"
              ? "bg-blue-600"
              : "bg-gray-700 hover:bg-gray-600"
          }`}
        >
          As Employer
        </button>
        <button
          onClick={() => setFilter("employee")}
          className={`px-4 py-2 rounded ${
            filter === "employee"
              ? "bg-blue-600"
              : "bg-gray-700 hover:bg-gray-600"
          }`}
        >
          As Employee
        </button>
        <button
          onClick={handleRefresh}
          className="px-4 py-2 rounded bg-gray-700 hover:bg-gray-600 ml-auto"
        >
          🔄 Refresh
        </button>
      </div>

      {/* Create Stream Section */}
      <CreateStream />

      {/* Streams List */}
      <div>
        <h2 className="text-2xl font-bold mb-4">Salary Streams</h2>
        {loading ? (
          <p className="text-gray-400">Loading streams...</p>
        ) : filteredStreams.length === 0 ? (
          <p className="text-gray-400">No streams found</p>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {filteredStreams.map((stream, id) => (
              <StreamCard
                key={id}
                stream={stream}
                id={id}
                accrued={accrued[id] || 0}
                onRefresh={handleRefresh}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
