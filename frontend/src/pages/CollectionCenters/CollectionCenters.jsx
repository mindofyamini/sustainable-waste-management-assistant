import { useState, useMemo } from 'react';
import { Search, Filter, MapPin } from 'lucide-react';
import MapComponent from '../../components/Map/MapComponent';
import styles from './CollectionCenters.module.css';

// Mock data for centers
const mockCenters = [
  {
    id: 1,
    name: "Downtown Recycling Hub",
    lat: 40.7128,
    lng: -74.0060,
    address: "123 Eco Way, New York, NY",
    phone: "(555) 123-4567",
    hours: "Mon-Sat: 8am - 6pm",
    types: ["Paper", "Plastic", "Glass", "Metal"]
  },
  {
    id: 2,
    name: "E-Waste Dropoff NY",
    lat: 40.7282,
    lng: -73.9942,
    address: "45 Tech Street, New York, NY",
    phone: "(555) 987-6543",
    hours: "Tue-Sun: 10am - 5pm",
    types: ["Electronics", "Batteries"]
  },
  {
    id: 3,
    name: "Green Organic Composting",
    lat: 40.7112,
    lng: -73.9599,
    address: "88 Nature Ave, Brooklyn, NY",
    phone: "(555) 456-7890",
    hours: "Mon-Sun: 7am - 7pm",
    types: ["Organic", "Yard Waste"]
  },
  {
    id: 4,
    name: "City Hazmat Collection",
    lat: 40.7484,
    lng: -73.9857,
    address: "200 Safety Blvd, New York, NY",
    phone: "(555) 222-3333",
    hours: "Wed & Sat: 9am - 3pm",
    types: ["Hazardous", "Chemicals", "Paint"]
  }
];

// Extract unique waste types for the filter dropdown
const allWasteTypes = ["All", ...new Set(mockCenters.flatMap(c => c.types))].sort();

const CollectionCenters = () => {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedType, setSelectedType] = useState("All");

  const filteredCenters = useMemo(() => {
    return mockCenters.filter(center => {
      const matchesSearch = center.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                            center.address.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesType = selectedType === "All" || center.types.includes(selectedType);
      return matchesSearch && matchesType;
    });
  }, [searchQuery, selectedType]);

  return (
    <div className={styles.container}>
      <div className={styles.header}>
        <h1 className={styles.title}>Collection Centers</h1>
        <p className={styles.subtitle}>Find the nearest recycling facilities, e-waste drop-offs, and composting sites.</p>
      </div>

      <div className={styles.controlsContainer}>
        <div className={styles.searchBox}>
          <Search className={styles.icon} size={20} />
          <input 
            type="text" 
            placeholder="Search by name or address..." 
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className={styles.input}
          />
        </div>

        <div className={styles.filterBox}>
          <Filter className={styles.icon} size={20} />
          <select 
            value={selectedType} 
            onChange={(e) => setSelectedType(e.target.value)}
            className={styles.select}
          >
            {allWasteTypes.map(type => (
              <option key={type} value={type}>{type}</option>
            ))}
          </select>
        </div>
      </div>

      <div className={styles.layout}>
        <div className={styles.listContainer}>
          <h2 className={styles.listTitle}>
            {filteredCenters.length} {filteredCenters.length === 1 ? 'Center' : 'Centers'} Found
          </h2>
          <div className={styles.centersList}>
            {filteredCenters.map(center => (
              <div key={center.id} className={styles.centerCard}>
                <div className={styles.cardHeader}>
                  <MapPin size={20} className={styles.cardIcon} />
                  <h3>{center.name}</h3>
                </div>
                <p className={styles.cardAddress}>{center.address}</p>
                <div className={styles.cardBadges}>
                  {center.types.slice(0, 3).map((type, i) => (
                    <span key={i} className={styles.miniBadge}>{type}</span>
                  ))}
                  {center.types.length > 3 && <span className={styles.miniBadge}>+{center.types.length - 3}</span>}
                </div>
              </div>
            ))}
            {filteredCenters.length === 0 && (
              <div className={styles.noResults}>
                <p>No collection centers match your criteria.</p>
                <button 
                  className={styles.resetBtn} 
                  onClick={() => { setSearchQuery(""); setSelectedType("All"); }}
                >
                  Reset Filters
                </button>
              </div>
            )}
          </div>
        </div>

        <div className={styles.mapWrapper}>
          <MapComponent centers={filteredCenters} />
        </div>
      </div>
    </div>
  );
};

export default CollectionCenters;
