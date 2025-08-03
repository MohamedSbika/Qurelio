import React, { useState } from 'react';

interface InputFormProps {
  onSubmit: (standardId: string) => void;
}

const InputForm: React.FC<InputFormProps> = ({ onSubmit }) => {
  const [standardId, setStandardId] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (standardId) {
      onSubmit(standardId);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="mb-4">
      <div className="flex space-x-2">
        <input
          type="text"
          value={standardId}
          onChange={(e) => setStandardId(e.target.value)}
          placeholder="Enter Standard ID"
          className="border p-2 rounded"
        />
        <button
          type="submit"
          className="bg-blue-500 text-white p-2 rounded hover:bg-blue-600"
        >
          Generate Report
        </button>
      </div>
    </form>
  );
};

export default InputForm;