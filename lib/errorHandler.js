// Error handling utilities

export class AppError extends Error {
  constructor(message, code, details = {}) {
    super(message);
    this.name = 'AppError';
    this.code = code;
    this.details = details;
    this.timestamp = new Date().toISOString();
  }
}

export const handleContractError = (error) => {
  const errorCode = error.value?.value || error.message;
  
  const errorMessages = {
    1: 'Unauthorized access - You do not have permission to perform this action',
    2: 'Stream not found - The requested stream does not exist',
    3: 'Stream inactive - This stream has been paused or cancelled',
    4: 'Insufficient balance - Not enough STX available',
    5: 'Invalid parameters - Please check your input values',
  };

  return new AppError(
    errorMessages[errorCode] || 'An unknown error occurred',
    errorCode,
    { originalError: error }
  );
};

export const handleNetworkError = (error) => {
  if (!navigator.onLine) {
    return new AppError('No internet connection', 'OFFLINE');
  }

  if (error.message?.includes('timeout')) {
    return new AppError('Request timeout - Please try again', 'TIMEOUT');
  }

  return new AppError('Network error - Please check your connection', 'NETWORK_ERROR', {
    originalError: error,
  });
};

export const logError = (error, context = {}) => {
  const errorLog = {
    message: error.message,
    code: error.code,
    details: error.details,
    context,
    timestamp: new Date().toISOString(),
    userAgent: typeof navigator !== 'undefined' ? navigator.userAgent : 'unknown',
  };

  // In production, send to error tracking service
  if (process.env.NODE_ENV === 'production') {
    // Send to Sentry, LogRocket, etc.
    console.error('Production Error:', errorLog);
  } else {
    console.error('Error:', errorLog);
  }

  return errorLog;
};

export const retryOperation = async (operation, maxRetries = 3, delay = 1000) => {
  for (let i = 0; i < maxRetries; i++) {
    try {
      return await operation();
    } catch (error) {
      if (i === maxRetries - 1) throw error;
      await new Promise(resolve => setTimeout(resolve, delay * (i + 1)));
    }
  }
};
