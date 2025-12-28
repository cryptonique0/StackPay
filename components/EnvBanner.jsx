'use client';

export default function EnvBanner() {
  const env = process.env.NEXT_PUBLIC_NETWORK || 'testnet';
  const contract = process.env.NEXT_PUBLIC_STACKPAY_CONTRACT_ADDRESS || 'Not set';
  return (
    <div className="w-full bg-yellow-100 text-yellow-800 text-xs py-1 px-2 text-center border-b border-yellow-300">
      <span>Network: <b>{env}</b> | Contract: <b>{contract}</b></span>
    </div>
  );
}
