# API Documentation

## Contract Functions

### create-stream
Create a new salary stream for an employee.

**Parameters:**
- `employee` (principal): The wallet address of the employee
- `rate-per-block` (uint): Amount of STX per block
- `fund` (uint): Initial funding amount in micro-STX

**Returns:** Stream ID (uint)

### withdraw
Withdraw accrued salary from a stream.

**Parameters:**
- `id` (uint): The stream ID

**Returns:** Amount withdrawn (uint)
