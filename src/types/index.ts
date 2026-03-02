// ─────────────────────────────────────────────────────────────
// Real Estate Platform – TypeScript Interfaces
// Currency: INR (Indian Rupees)
// Context: Indian real estate market
// ─────────────────────────────────────────────────────────────

// ─── Enumerations ────────────────────────────────────────────

export type PropertyType =
  | 'apartment'
  | 'villa'
  | 'independent-house'
  | 'plot'
  | 'commercial-office'
  | 'commercial-shop'
  | 'penthouse'
  | 'studio'
  | 'builder-floor';

export type PropertyStatus =
  | 'ready-to-move'
  | 'under-construction'
  | 'new-launch'
  | 'resale';

export type FacingDirection =
  | 'north'
  | 'south'
  | 'east'
  | 'west'
  | 'north-east'
  | 'north-west'
  | 'south-east'
  | 'south-west';

export type BHKType = '1 BHK' | '2 BHK' | '3 BHK' | '4 BHK' | '4+ BHK' | 'Studio';

export type SortOption =
  | 'relevance'
  | 'price-asc'
  | 'price-desc'
  | 'newest'
  | 'area-asc'
  | 'area-desc'
  | 'rating';

export type AmenityCategory =
  | 'sports'
  | 'wellness'
  | 'security'
  | 'convenience'
  | 'kids'
  | 'green'
  | 'parking'
  | 'utilities';

export type AgentSpecialization =
  | 'residential'
  | 'commercial'
  | 'luxury'
  | 'plots'
  | 'rental'
  | 'nri';

// ─── Floor Plan ───────────────────────────────────────────────

export interface FloorPlan {
  /** Unique identifier for the floor plan */
  id: string;

  /** Display name, e.g. "2 BHK – Type A" */
  name: string;

  /** URL to the floor plan image (PNG / SVG) */
  image: string;

  /** Carpet / built-up area in square feet */
  area: number;

  /** Number of bedrooms */
  bedrooms: number;

  /** Number of bathrooms */
  bathrooms: number;

  /** Price for this specific configuration in INR */
  price: number;
}

// ─── Amenity ──────────────────────────────────────────────────

export interface Amenity {
  /** Unique identifier */
  id: string;

  /** Display name, e.g. "Swimming Pool" */
  name: string;

  /** Icon name or URL (e.g. Lucide icon key or image path) */
  icon: string;

  /** Logical grouping for filtering / display */
  category: AmenityCategory;
}

// ─── Property ─────────────────────────────────────────────────

export interface Property {
  /** Unique identifier (UUID or database ID) */
  id: string;

  /** Listing title, e.g. "Spacious 3 BHK in Whitefield" */
  title: string;

  /** URL-friendly slug derived from the title */
  slug: string;

  /** Full markdown-capable description of the property */
  description: string;

  // ── Pricing ─────────────────────────────────────────────────

  /** Total asking price in INR (e.g. 7500000 = ₹75 Lakhs) */
  price: number;

  /** Price per square foot in INR */
  pricePerSqFt: number;

  /**
   * Indicative EMI in INR/month, calculated assuming
   * 80 % loan, 8.5 % p.a., 20-year tenure
   */
  emi: number;

  // ── Classification ──────────────────────────────────────────

  propertyType: PropertyType;
  status: PropertyStatus;

  // ── Size & Layout ───────────────────────────────────────────

  /** Number of bedrooms */
  bedrooms: number;

  /** Number of bathrooms (full) */
  bathrooms: number;

  /** Carpet area in square feet */
  area: number;

  /** Floor number on which the unit sits (0 = Ground) */
  floor: number;

  /** Total number of floors in the building / tower */
  totalFloors: number;

  /** Direction the main entrance / living room faces */
  facing: FacingDirection;

  /** Age of property in years (0 for new/under-construction) */
  age: number;

  // ── Location ────────────────────────────────────────────────

  /** Street / society address line */
  address: string;

  /** City name, e.g. "Bengaluru" */
  city: string;

  /** Indian state name, e.g. "Karnataka" */
  state: string;

  /** Micro-market / locality name, e.g. "Whitefield" */
  locality: string;

  /** WGS-84 latitude for map pin */
  latitude: number;

  /** WGS-84 longitude for map pin */
  longitude: number;

  // ── Media ───────────────────────────────────────────────────

  /** Ordered list of full-resolution image URLs */
  images: string[];

  /**
   * Ordered list of thumbnail image URLs
   * (same order as `images`, used for gallery previews)
   */
  thumbnails: string[];

  // ── Builder / Developer ─────────────────────────────────────

  /** Builder / developer display name, e.g. "Sobha Limited" */
  builder: string;

  // ── Trust & Compliance ──────────────────────────────────────

  /** True if the listing has been verified by the platform team */
  isVerified: boolean;

  /** True if the project is registered under RERA */
  isRERA: boolean;

  /**
   * RERA registration number (state-specific format).
   * Null when `isRERA` is false.
   * Example: "PRM/KA/RERA/1251/309/PR/171012/000171"
   */
  reraId: string | null;

  // ── Relations ───────────────────────────────────────────────

  /** Array of Amenity IDs available in this project */
  amenityIds: string[];

  /** Available floor plan configurations */
  floorPlans: FloorPlan[];

  // ── Meta ────────────────────────────────────────────────────

  /**
   * ISO 8601 date-time string when the listing was first posted
   * e.g. "2025-11-20T10:30:00+05:30"
   */
  postedDate: string;

  /**
   * Marketing / trust badges shown on the listing card.
   * Examples: "Hot Deal", "Zero Brokerage", "Bank Approved",
   *           "Price Reduced", "Featured"
   */
  badges: string[];
}

// ─── City ─────────────────────────────────────────────────────

export interface City {
  /** Unique identifier */
  id: string;

  /** City name, e.g. "Mumbai" */
  name: string;

  /** Hero / thumbnail image URL for the city card */
  image: string;

  /** Total active property listings in this city */
  propertyCount: number;
}

// ─── Agent ────────────────────────────────────────────────────

export interface Agent {
  /** Unique identifier */
  id: string;

  /** Full name of the agent */
  name: string;

  /** Profile photo URL */
  photo: string;

  /** Average star rating (1–5, one decimal place) */
  rating: number;

  /** Total number of verified reviews */
  reviewCount: number;

  /** Number of active/sold listings handled by this agent */
  propertyCount: number;

  /**
   * Primary contact phone number in Indian format
   * e.g. "+91 98765 43210"
   */
  phone: string;

  /** Business email address */
  email: string;

  /** Brokerage firm or agency name, e.g. "PropTech Realty" */
  company: string;

  specialization: AgentSpecialization;
}

// ─── Review ───────────────────────────────────────────────────

export interface Review {
  /** Unique identifier */
  id: string;

  /** Display name of the reviewer */
  userName: string;

  /** Avatar / profile photo URL of the reviewer (nullable) */
  userPhoto: string | null;

  /** Star rating given by the reviewer (1–5) */
  rating: number;

  /**
   * ISO 8601 date string of the review
   * e.g. "2025-09-15"
   */
  date: string;

  /** Written review text */
  comment: string;

  /** ID of the property being reviewed */
  propertyId: string;
}

// ─── Property Category ────────────────────────────────────────

export interface PropertyCategory {
  /** Unique identifier */
  id: string;

  /** Display name, e.g. "Apartments", "Villas", "Plots" */
  name: string;

  /** Icon name or URL representing this category */
  icon: string;

  /** Total number of listings in this category */
  count: number;
}

// ─── Market Insight ───────────────────────────────────────────

export interface MarketInsight {
  /** City name this insight applies to */
  city: string;

  /**
   * Average property price in INR per square foot
   * e.g. 8500 means ₹8,500 / sq ft
   */
  avgPrice: number;

  /**
   * Year-over-year price change as a percentage.
   * Positive = appreciation, Negative = depreciation.
   * e.g. 12.5 means +12.5 %
   */
  priceChange: number;

  /**
   * Composite demand index score (0–100).
   * Higher score indicates stronger buyer demand.
   */
  demandIndex: number;

  /**
   * List of top-performing localities within the city,
   * ordered by demand / appreciation.
   * e.g. ["Whitefield", "Electronic City", "Sarjapur Road"]
   */
  topLocalities: string[];
}

// ─── Filter State ─────────────────────────────────────────────

export interface FilterState {
  /**
   * Free-text location search string
   * (city, locality, landmark, or pincode)
   * e.g. "Whitefield, Bengaluru"
   */
  location: string;

  /**
   * Selected property type filter.
   * Null means "all types".
   */
  propertyType: PropertyType | null;

  budget: {
    /**
     * Minimum budget in INR.
     * e.g. 2500000 = ₹25 Lakhs
     */
    min: number;

    /**
     * Maximum budget in INR.
     * e.g. 50000000 = ₹5 Crores
     */
    max: number;
  };

  /**
   * Selected BHK configurations.
   * Empty array means "all BHK types".
   * e.g. ["2 BHK", "3 BHK"]
   */
  bhk: BHKType[];

  /**
   * Selected availability statuses.
   * Empty array means "all statuses".
   */
  status: PropertyStatus[];

  /** Result sort order */
  sortBy: SortOption;
}
