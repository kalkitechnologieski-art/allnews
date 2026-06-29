import Link from 'next/link';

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

interface AgencyCardProps {
  agency: Agency;
}

export function AgencyCard({ agency }: AgencyCardProps) {
  return (
    <div className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow">
      <h3 className="text-lg font-semibold text-gray-800">
        <Link href={`/agencies/${agency.slug}`} className="hover:text-blue-600">
          {agency.name}
        </Link>
      </h3>
      <p className="text-sm text-gray-500">{agency.city}, {agency.state}</p>
      <p className="text-sm text-gray-600 mt-2 line-clamp-2">{agency.description}</p>
      <div className="flex flex-wrap gap-1 mt-2">
        {agency.specialties.slice(0, 3).map((s) => (
          <span key={s} className="text-xs bg-blue-50 text-blue-700 px-2 py-1 rounded">
            {s}
          </span>
        ))}
      </div>
      {agency.rating && (
        <div className="mt-2 text-sm text-gray-600">⭐ {agency.rating} ({agency.reviews} reviews)</div>
      )}
      {agency.isKalkiPartner && (
        <div className="mt-2 text-xs text-blue-600 font-medium">🤝 KALKI AI Partner</div>
      )}
    </div>
  );
}
export default AgencyCard;
