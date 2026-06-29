'use client';

interface FilterBarProps {
  states: string[];
  cities: string[];
  categories: string[];
  selectedState: string;
  setSelectedState: (val: string) => void;
  selectedCity: string;
  setSelectedCity: (val: string) => void;
  selectedCategory: string;
  setSelectedCategory: (val: string) => void;
}

export function FilterBar({
  states,
  cities,
  categories,
  selectedState,
  setSelectedState,
  selectedCity,
  setSelectedCity,
  selectedCategory,
  setSelectedCategory,
}: FilterBarProps) {
  return (
    <div className="flex flex-wrap gap-4 items-center justify-center my-6">
      <select
        value={selectedState}
        onChange={(e) => setSelectedState(e.target.value)}
        className="px-4 py-2 border border-gray-300 rounded-full bg-white shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
      >
        <option value="">All States</option>
        {states.map((s) => (
          <option key={s} value={s}>{s}</option>
        ))}
      </select>

      <select
        value={selectedCity}
        onChange={(e) => setSelectedCity(e.target.value)}
        className="px-4 py-2 border border-gray-300 rounded-full bg-white shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
      >
        <option value="">All Cities</option>
        {cities.map((c) => (
          <option key={c} value={c}>{c}</option>
        ))}
      </select>

      <select
        value={selectedCategory}
        onChange={(e) => setSelectedCategory(e.target.value)}
        className="px-4 py-2 border border-gray-300 rounded-full bg-white shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
      >
        <option value="">All Services</option>
        {categories.map((c) => (
          <option key={c} value={c}>{c}</option>
        ))}
      </select>

      <button
        onClick={() => {
          setSelectedState('');
          setSelectedCity('');
          setSelectedCategory('');
        }}
        className="px-4 py-2 text-sm text-blue-600 hover:underline"
      >
        Clear Filters
      </button>
    </div>
  );
}
export default FilterBar;
