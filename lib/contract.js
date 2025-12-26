import { cvToJSON, fetchCallReadOnlyFunction } from "@stacks/transactions";
import { network } from "./stacks";

// Contract info from environment variables
export const contractAddress = process.env.NEXT_PUBLIC_STACKPAY_CONTRACT_ADDRESS;
export const contractName = process.env.NEXT_PUBLIC_STACKPAY_CONTRACT_NAME || "stackpay";

// Fetch all active streams from the smart contract
export const fetchStreams = async () => {
  if (!contractAddress) {
    console.error("Contract address is not defined in environment variables.");
    return [];
  }

  try {
    const result = await fetchCallReadOnlyFunction({
      contractAddress,
      contractName,
      functionName: "get-contract-stats",
      functionArgs: [],
      network,
      senderAddress: contractAddress,
    });

    const stats = cvToJSON(result);
    console.log("Contract stats:", stats);
    return stats;
  } catch (err) {
    console.error("Failed to fetch streams:", err);
    return [];
  }
};

// Get details of a specific stream
export const getStreamDetails = async (streamId) => {
  if (!contractAddress) {
    console.error("Contract address is not defined");
    return null;
  }

  try {
    const result = await fetchCallReadOnlyFunction({
      contractAddress,
      contractName,
      functionName: "get-stream",
      functionArgs: [{ type: "uint", value: streamId.toString() }],
      network,
      senderAddress: contractAddress,
    });

    return cvToJSON(result);
  } catch (err) {
    console.error("Failed to fetch stream details:", err);
    return null;
  }
};

// Get accrued amount for a stream
export const getAccruedAmount = async (streamId) => {
  if (!contractAddress) {
    console.error("Contract address is not defined");
    return 0;
  }

  try {
    const result = await fetchCallReadOnlyFunction({
      contractAddress,
      contractName,
      functionName: "get-accrued-amount",
      functionArgs: [{ type: "uint", value: streamId.toString() }],
      network,
      senderAddress: contractAddress,
    });

    return cvToJSON(result);
  } catch (err) {
    console.error("Failed to fetch accrued amount:", err);
    return 0;
  }
};

// Get all streams for an employee
export const getEmployeeStreams = async (employeeAddress) => {
  if (!contractAddress) {
    console.error("Contract address is not defined");
    return [];
  }

  try {
    const result = await fetchCallReadOnlyFunction({
      contractAddress,
      contractName,
      functionName: "get-employee-streams",
      functionArgs: [{ type: "principal", value: employeeAddress }],
      network,
      senderAddress: contractAddress,
    });

    return cvToJSON(result);
  } catch (err) {
    console.error("Failed to fetch employee streams:", err);
    return [];
  }
};

// Get all streams for an employer
export const getEmployerStreams = async (employerAddress) => {
  if (!contractAddress) {
    console.error("Contract address is not defined");
    return [];
  }

  try {
    const result = await fetchCallReadOnlyFunction({
      contractAddress,
      contractName,
      functionName: "get-employer-streams",
      functionArgs: [{ type: "principal", value: employerAddress }],
      network,
      senderAddress: contractAddress,
    });

    return cvToJSON(result);
  } catch (err) {
    console.error("Failed to fetch employer streams:", err);
    return [];
  }
};