// Utility functions for StackPay

export const formatSTX = (amount) => {
  return (amount / 1000000).toFixed(6) + ' STX';
};

export const formatAddress = (address) => {
  if (!address) return '';
  return `${address.slice(0, 6)}...${address.slice(-4)}`;
};

export const calculateAccrued = (ratePerBlock, lastWithdrawBlock, currentBlock) => {
  const blocks = currentBlock - lastWithdrawBlock;
  return blocks * ratePerBlock;
};

export const formatBlockHeight = (height) => {
  return height.toLocaleString();
};

export const timeAgo = (blockHeight, currentBlock) => {
  const blocks = currentBlock - blockHeight;
  const minutes = blocks * 10; // Assuming 10 min per block
  
  if (minutes < 60) return `${minutes} minutes ago`;
  if (minutes < 1440) return `${Math.floor(minutes / 60)} hours ago`;
  return `${Math.floor(minutes / 1440)} days ago`;
};
