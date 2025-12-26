// Validation utilities for StackPay

export const validateAddress = (address) => {
  if (!address) return { valid: false, error: 'Address is required' };
  
  // Stacks address validation
  const stacksRegex = /^S[A-Z0-9]{39,40}$/;
  if (!stacksRegex.test(address)) {
    return { valid: false, error: 'Invalid Stacks address format' };
  }
  
  return { valid: true };
};

export const validateAmount = (amount) => {
  if (!amount || amount <= 0) {
    return { valid: false, error: 'Amount must be greater than 0' };
  }
  
  if (isNaN(amount)) {
    return { valid: false, error: 'Amount must be a valid number' };
  }
  
  return { valid: true };
};

export const validateStreamRate = (rate) => {
  if (!rate || rate <= 0) {
    return { valid: false, error: 'Rate per block must be greater than 0' };
  }
  
  if (isNaN(rate)) {
    return { valid: false, error: 'Rate must be a valid number' };
  }
  
  return { valid: true };
};

export const validateStreamForm = (formData) => {
  const errors = {};
  
  const addressValidation = validateAddress(formData.employee);
  if (!addressValidation.valid) {
    errors.employee = addressValidation.error;
  }
  
  const rateValidation = validateStreamRate(formData.ratePerBlock);
  if (!rateValidation.valid) {
    errors.ratePerBlock = rateValidation.error;
  }
  
  const amountValidation = validateAmount(formData.amount);
  if (!amountValidation.valid) {
    errors.amount = amountValidation.error;
  }
  
  return {
    valid: Object.keys(errors).length === 0,
    errors,
  };
};
