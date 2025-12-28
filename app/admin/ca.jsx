'use client';
import Card from '../../components/Card';
import CAChangeForm from '../../components/CAChangeForm';

export default function CAAdminPage() {
  return (
    <div className="max-w-2xl mx-auto py-8">
      <h1 className="text-2xl font-bold mb-6">Change Contract Address</h1>
      <Card>
        <CAChangeForm onChange={addr => alert('Would update env: ' + addr)} />
        <p className="text-xs text-gray-500 mt-2">This would update the contract address in your environment. (Demo only)</p>
      </Card>
    </div>
  );
}
