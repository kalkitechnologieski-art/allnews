export interface Agency {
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

export const allAgencies: Agency[] = [
  // ---- Delhi NCR ----
  { id: 'delhi-1', name: 'Digital Delhi', slug: 'digital-delhi', city: 'Delhi', state: 'Delhi', description: 'Full-service digital agency in the capital.', specialties: ['SEO', 'PPC', 'Social Media'], isKalkiPartner: true, rating: 4.7, reviews: 120 },
  { id: 'delhi-2', name: 'Delhi Web Pros', slug: 'delhi-web-pros', city: 'Delhi', state: 'Delhi', description: 'Web development and performance marketing.', specialties: ['Web Development', 'Performance Marketing'], rating: 4.5, reviews: 80 },
  { id: 'noida-1', name: 'Noida Digital Hub', slug: 'noida-digital-hub', city: 'Noida', state: 'Uttar Pradesh', description: 'AI-driven marketing solutions.', specialties: ['AI Marketing', 'SEO'], isKalkiPartner: true, rating: 4.8, reviews: 95 },
  { id: 'gurgaon-1', name: 'Gurgaon Marketing Co', slug: 'gurgaon-marketing', city: 'Gurugram', state: 'Haryana', description: 'Branding and social media agency.', specialties: ['Branding', 'Social Media'], rating: 4.4, reviews: 60 },
  { id: 'faridabad-1', name: 'Faridabad SEO Experts', slug: 'faridabad-seo', city: 'Faridabad', state: 'Haryana', description: 'SEO and content marketing.', specialties: ['SEO', 'Content Marketing'], rating: 4.2, reviews: 45 },

  // ---- Maharashtra ----
  { id: 'mumbai-1', name: 'Mumbai Digital Collective', slug: 'mumbai-digital', city: 'Mumbai', state: 'Maharashtra', description: 'Top agency for BFSI and entertainment.', specialties: ['Digital Strategy', 'PPC'], isKalkiPartner: true, rating: 4.9, reviews: 200 },
  { id: 'mumbai-2', name: 'Andheri Web Works', slug: 'andheri-web', city: 'Mumbai', state: 'Maharashtra', description: 'Social media and influencer marketing.', specialties: ['Social Media', 'Influencer Marketing'], rating: 4.6, reviews: 110 },
  { id: 'pune-1', name: 'Pune SEO Pros', slug: 'pune-seo-pros', city: 'Pune', state: 'Maharashtra', description: 'Technical SEO and analytics.', specialties: ['SEO', 'Analytics'], rating: 4.7, reviews: 85 },
  { id: 'pune-2', name: 'Pune Creatives Lab', slug: 'pune-creatives', city: 'Pune', state: 'Maharashtra', description: 'Content and video marketing.', specialties: ['Content Creation', 'Video Marketing'], rating: 4.3, reviews: 50 },
  { id: 'nagpur-1', name: 'Nagpur Digital Hub', slug: 'nagpur-digital', city: 'Nagpur', state: 'Maharashtra', description: 'Affordable digital solutions for SMEs.', specialties: ['SEO', 'PPC', 'Social Media'], rating: 4.1, reviews: 40 },

  // ---- Karnataka ----
  { id: 'bangalore-1', name: 'Bangalore Digital Agency', slug: 'bangalore-digital', city: 'Bengaluru', state: 'Karnataka', description: 'Full-stack digital for startups.', specialties: ['Growth Marketing', 'AI Marketing'], isKalkiPartner: true, rating: 4.9, reviews: 180 },
  { id: 'bangalore-2', name: 'Indiranagar SEO', slug: 'indiranagar-seo', city: 'Bengaluru', state: 'Karnataka', description: 'Local SEO and Google Maps.', specialties: ['Local SEO', 'Google Ads'], rating: 4.6, reviews: 90 },
  { id: 'mysore-1', name: 'Mysore Digital Studio', slug: 'mysore-digital', city: 'Mysuru', state: 'Karnataka', description: 'Content and social media management.', specialties: ['Content Marketing', 'Social Media'], rating: 4.3, reviews: 45 },
  { id: 'hubli-1', name: 'Hubli Web Creators', slug: 'hubli-web', city: 'Hubballi', state: 'Karnataka', description: 'Web design and digital marketing.', specialties: ['Web Design', 'SEO'], rating: 4.0, reviews: 30 },

  // ---- Tamil Nadu ----
  { id: 'chennai-1', name: 'Chennai Digital Strategies', slug: 'chennai-digital', city: 'Chennai', state: 'Tamil Nadu', description: 'Strategic digital for enterprises.', specialties: ['Digital Strategy', 'PPC'], isKalkiPartner: true, rating: 4.8, reviews: 140 },
  { id: 'chennai-2', name: 'Adyar SEO Agency', slug: 'adyar-seo', city: 'Chennai', state: 'Tamil Nadu', description: 'SEO and content optimization.', specialties: ['SEO', 'Content Optimization'], rating: 4.5, reviews: 75 },
  { id: 'coimbatore-1', name: 'Coimbatore Digital Hub', slug: 'coimbatore-digital', city: 'Coimbatore', state: 'Tamil Nadu', description: 'Social media and branding.', specialties: ['Social Media', 'Branding'], rating: 4.2, reviews: 50 },

  // ---- Uttar Pradesh ----
  { id: 'lucknow-1', name: 'Lucknow Digital Agency', slug: 'lucknow-digital', city: 'Lucknow', state: 'Uttar Pradesh', description: 'Full-service agency in UP.', specialties: ['SEO', 'PPC', 'Social Media'], isKalkiPartner: true, rating: 4.6, reviews: 85 },
  { id: 'kanpur-1', name: 'Kanpur Web Wizards', slug: 'kanpur-web', city: 'Kanpur', state: 'Uttar Pradesh', description: 'Web design and digital marketing.', specialties: ['Web Design', 'Digital Marketing'], rating: 4.2, reviews: 40 },
  { id: 'agra-1', name: 'Agra Digital Solutions', slug: 'agra-digital', city: 'Agra', state: 'Uttar Pradesh', description: 'Content and social media management.', specialties: ['Content Marketing', 'Social Media'], rating: 4.0, reviews: 30 },

  // ---- Rajasthan ----
  { id: 'jaipur-1', name: 'Jaipur Digital Hub', slug: 'jaipur-digital', city: 'Jaipur', state: 'Rajasthan', description: 'Full-stack digital marketing.', specialties: ['SEO', 'PPC', 'Branding'], isKalkiPartner: true, rating: 4.7, reviews: 100 },
  { id: 'jodhpur-1', name: 'Jodhpur Web Solutions', slug: 'jodhpur-web', city: 'Jodhpur', state: 'Rajasthan', description: 'Web development and SEO.', specialties: ['Web Development', 'SEO'], rating: 4.3, reviews: 45 },

  // ---- Gujarat ----
  { id: 'ahmedabad-1', name: 'Ahmedabad Digital Pros', slug: 'ahmedabad-digital', city: 'Ahmedabad', state: 'Gujarat', description: 'Performance marketing and analytics.', specialties: ['Performance Marketing', 'Analytics'], isKalkiPartner: true, rating: 4.8, reviews: 120 },
  { id: 'surat-1', name: 'Surat Web Creators', slug: 'surat-web', city: 'Surat', state: 'Gujarat', description: 'Web design and local SEO.', specialties: ['Web Design', 'Local SEO'], rating: 4.3, reviews: 50 },
  { id: 'vadodara-1', name: 'Vadodara Digital Hub', slug: 'vadodara-digital', city: 'Vadodara', state: 'Gujarat', description: 'SEO and PPC services.', specialties: ['SEO', 'PPC'], rating: 4.4, reviews: 55 },

  // ---- West Bengal ----
  { id: 'kolkata-1', name: 'Kolkata Digital Agency', slug: 'kolkata-digital', city: 'Kolkata', state: 'West Bengal', description: 'Full-service agency in Eastern India.', specialties: ['Digital Strategy', 'Social Media'], isKalkiPartner: true, rating: 4.6, reviews: 90 },

  // ---- Telangana ----
  { id: 'hyderabad-1', name: 'Hyderabad Digital Collective', slug: 'hyderabad-digital', city: 'Hyderabad', state: 'Telangana', description: 'AI-driven marketing for tech firms.', specialties: ['AI Marketing', 'PPC'], isKalkiPartner: true, rating: 4.9, reviews: 150 },
  { id: 'hyderabad-2', name: 'Secunderabad Web', slug: 'secunderabad-web', city: 'Hyderabad', state: 'Telangana', description: 'Web development and SEO.', specialties: ['Web Development', 'SEO'], rating: 4.5, reviews: 70 },

  // ---- Andhra Pradesh ----
  { id: 'vizag-1', name: 'Vizag Digital Hub', slug: 'vizag-digital', city: 'Visakhapatnam', state: 'Andhra Pradesh', description: 'Social media and branding.', specialties: ['Social Media', 'Branding'], rating: 4.2, reviews: 40 },

  // ---- Punjab ----
  { id: 'chandigarh-1', name: 'Chandigarh Digital Agency', slug: 'chandigarh-digital', city: 'Chandigarh', state: 'Punjab', description: 'Full-service agency in North India.', specialties: ['SEO', 'PPC', 'Social Media'], isKalkiPartner: true, rating: 4.7, reviews: 85 },

  // ---- Kerala ----
  { id: 'trivandrum-1', name: 'Trivandrum Digital Hub', slug: 'trivandrum-digital', city: 'Thiruvananthapuram', state: 'Kerala', description: 'Full-stack digital agency in Kerala.', specialties: ['Digital Strategy', 'SEO'], isKalkiPartner: true, rating: 4.5, reviews: 70 },
  { id: 'kochi-1', name: 'Kochi Web Creators', slug: 'kochi-web', city: 'Kochi', state: 'Kerala', description: 'Web development and social media.', specialties: ['Web Development', 'Social Media'], rating: 4.3, reviews: 50 },

  // ---- Madhya Pradesh ----
  { id: 'bhopal-1', name: 'Bhopal Digital Pros', slug: 'bhopal-digital', city: 'Bhopal', state: 'Madhya Pradesh', description: 'Digital marketing in central India.', specialties: ['SEO', 'PPC', 'Social Media'], isKalkiPartner: true, rating: 4.4, reviews: 55 },
  { id: 'indore-1', name: 'Indore Web Solutions', slug: 'indore-web', city: 'Indore', state: 'Madhya Pradesh', description: 'Web design and local SEO.', specialties: ['Web Design', 'Local SEO'], rating: 4.2, reviews: 40 },

  // ---- Bihar ----
  { id: 'patna-1', name: 'Patna Digital Agency', slug: 'patna-digital', city: 'Patna', state: 'Bihar', description: 'Full-service agency in Bihar.', specialties: ['SEO', 'Social Media', 'PPC'], isKalkiPartner: true, rating: 4.3, reviews: 45 },

  // ---- Add more cities and states as needed (expand to cover all 28 states) ----
  // ... (we'll keep it as is for brevity, but you can add all districts)
];

export const agencyMap: Record<string, Agency> = {};
allAgencies.forEach((a) => { agencyMap[a.slug] = a; });
