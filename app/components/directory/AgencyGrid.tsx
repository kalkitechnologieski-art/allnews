import AgencyCard from '../ui/AgencyCard';

interface Agency {
  id: string;
  name: string;
  slug: string;
  city: string;
  state: string;
  description: string;
  specialties: string[];
  isKalkiPartner?: boolean;
  rating?: number;
  reviews?: number;
}

interface AgencyGridProps {
  agencies: Agency[];
}

export function AgencyGrid({ agencies }: AgencyGridProps) {
  if (agencies.length === 0) {
    return (
      <div className="text-center py-12">
        <p className="text-gray-500 text-lg">No agencies found matching your criteria.</p>
      </div>
    );
  }
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mt-6">
      {agencies.map((agency) => (
        <AgencyCard key={agency.id} agency={agency} />
      ))}
    </div>
  );
}
export default AgencyGrid;
