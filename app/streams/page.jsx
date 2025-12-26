'use client';
import Card from '../../components/Card';
import StreamCard from '../../components/StreamCard';
import SearchBar from '../../components/SearchBar';
import FilterPanel from '../../components/FilterPanel';
import Grid from '../../components/Grid';
import { useState } from 'react';

const mockStreams = [
  { id: 1, employee: 'ST1ABC...', rate: 1000, status: 'active' },
  { id: 2, employee: 'ST1DEF...', rate: 500, status: 'paused' },
];

export default function StreamsPage() {
  const [query, setQuery] = useState('');
  const [filters, setFilters] = useState({});

  const visible = mockStreams.filter((s) => {
    const matchesQuery = !query || s.employee.toLowerCase().includes(query.toLowerCase());
    const matchesStatus = !filters.status || filters.status === s.status;
    return matchesQuery && matchesStatus;
  });

  return (
    <div className="max-w-7xl mx-auto py-8">
      <h1 className="text-2xl font-bold mb-6">Streams</h1>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="md:col-span-3 space-y-4">
          <Card>
            <SearchBar onSearch={setQuery} placeholder="Search by employee address" />
          </Card>

          <Grid cols={3}>
            {visible.map((s) => (
              <StreamCard key={s.id} stream={s} />
            ))}
          </Grid>
        </div>

        <div className="md:col-span-1">
          <FilterPanel
            filters={[
              {
                key: 'status',
                label: 'Status',
                options: [
                  { label: 'Active', value: 'active' },
                  { label: 'Paused', value: 'paused' },
                  { label: 'Cancelled', value: 'cancelled' },
                ],
              },
            ]}
            onFilterChange={setFilters}
          />
        </div>
      </div>
    </div>
  );
}
