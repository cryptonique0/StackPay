'use client';
import Card from '../../components/Card';
import ThemeToggle from '../../components/ThemeToggle';
import Dropdown from '../../components/Dropdown';
import { useState } from 'react';

export default function SettingsPage() {
  const [network, setNetwork] = useState(process.env.NEXT_PUBLIC_NETWORK || 'testnet');

  return (
    <div className="max-w-4xl mx-auto py-8">
      <h1 className="text-2xl font-bold mb-6">Settings</h1>

      <Card title="Appearance">
        <div className="flex items-center justify-between">
          <span>Theme</span>
          <ThemeToggle />
        </div>
      </Card>

      <div className="h-4" />

      <Card title="Network">
        <Dropdown
          label="Select Network"
          options={[
            { label: 'Testnet', value: 'testnet' },
            { label: 'Mainnet', value: 'mainnet' },
          ]}
          value={network}
          onChange={(v) => setNetwork(v)}
        />
        <p className="text-xs text-gray-500 mt-2">
          Current: {network} (from env `NEXT_PUBLIC_NETWORK`)
        </p>
      </Card>
    </div>
  );
}
