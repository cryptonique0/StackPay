'use client';
import { useState } from 'react';

export default function CAChangeForm({ onChange }) {
  const [address, setAddress] = useState('');
  return (
    <form
      onSubmit={e => {
        e.preventDefault();
        if (onChange) onChange(address);
      }}
      className="flex gap-2 items-center"
    >
      <input
        type="text"
        value={address}
        onChange={e => setAddress(e.target.value)}
        placeholder="New contract address"
        className="px-3 py-2 border rounded w-64"
      />
      <button type="submit" className="px-4 py-2 bg-blue-600 text-white rounded">Change</button>
    </form>
  );
}
