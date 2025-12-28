// Constants for StackPay application

export const NETWORK_CONFIG = {
  mainnet: {
    name: 'Stacks Mainnet',
    url: 'https://stacks-node-api.mainnet.stacks.co',
    chainId: 1,
  },
  testnet: {
    name: 'Stacks Testnet',
    url: 'https://stacks-node-api.testnet.stacks.co',
    chainId: 2147483648,
  },
};

export const CONTRACT_ADDRESS = process.env.NEXT_PUBLIC_STACKPAY_CONTRACT_ADDRESS || '';
export const CONTRACT_NAME = process.env.NEXT_PUBLIC_STACKPAY_CONTRACT_NAME || 'stackpay';

export const BLOCKS_PER_DAY = 144;
export const BLOCKS_PER_MONTH = 4320;
export const AVERAGE_BLOCK_TIME = 600; // 10 minutes in seconds

export const ERROR_MESSAGES = {
  UNAUTHORIZED: 'Unauthorized access',
  STREAM_NOT_FOUND: 'Stream not found',
  STREAM_INACTIVE: 'Stream is inactive',
  INSUFFICIENT_BALANCE: 'Insufficient balance',
  INVALID_PARAMETERS: 'Invalid parameters',
};

export const SUCCESS_MESSAGES = {
  STREAM_CREATED: 'Salary stream created successfully',
  WITHDRAWAL_SUCCESS: 'Salary withdrawn successfully',
  STREAM_PAUSED: 'Stream paused successfully',
  STREAM_RESUMED: 'Stream resumed successfully',
  STREAM_CANCELLED: 'Stream cancelled successfully',
};
