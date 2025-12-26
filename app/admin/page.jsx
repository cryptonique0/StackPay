'use client';
import StatCard from '../../components/StatCard';
import Grid from '../../components/Grid';

export default function AdminPage() {
  return (
    <div className="max-w-7xl mx-auto py-8">
      <h1 className="text-2xl font-bold mb-6">Admin</h1>
      <Grid cols={3}>
        <StatCard title="Active Streams" value={42} change="+5" trend="up" />
        <StatCard title="Total Paid (STX)" value={"12,345"} change="+2%" trend="up" />
        <StatCard title="Pending Withdrawals" value={3} change="-1" trend="down" />
      </Grid>
    </div>
  );
}
