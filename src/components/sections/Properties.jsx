import { motion, AnimatePresence } from 'framer-motion';
import data from '../../data/properties.json';
import { usePropertyFilters } from '../../hooks/usePropertyFilters';

const PropertyCard = ({ property, index, isFeatured = false }) => {
  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.9 }}
      transition={{ duration: 0.5, delay: index * 0.05 }}
      className={`prop-card group ${isFeatured ? 'prop-card-featured' : ''}`}
      style={{ clipPath: 'polygon(0 0, 100% 0, 100% calc(100% - 16px), calc(100% - 16px) 100%, 0 100%)' }}
    >
      <img
        src={property.image}
        alt={property.name}
        className={`prop-img ${isFeatured ? 'prop-img-featured' : 'prop-img-standard'}`}
      />
      <div className="prop-body">
        <div className="prop-status">
          <span className="prop-status-dot"></span>
          {property.status}
        </div>
        <h3 className="prop-title">{property.name}</h3>
        <div className="prop-location">
          <span className="text-copper">◎</span>
          {property.location}
        </div>
        <div className="prop-footer">
          <span className="prop-tag">{property.tag}</span>
          <a href={property.link} target="_blank" rel="noopener noreferrer" className="prop-link">
            ↗
          </a>
        </div>
      </div>
    </motion.div>
  );
};

const Properties = () => {
  const { activeTab, setActiveTab, filteredProperties } = usePropertyFilters(data.items, data.tabs);

  return (
    <section id="properties" className="props-section">
      <div className="props-header">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <div className="sec-label">{data.label}</div>
          <h2 className="sec-h2">{data.title.line1} <em>{data.title.italic}</em></h2>
        </motion.div>
        <a href={data.viewAll.href} className="btn-line" target="_blank" rel="noopener noreferrer">
          {data.viewAll.text}
        </a>
      </div>

      <div className="props-tabs">
        {data.tabs.map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`props-tab-btn ${activeTab === tab ? 'props-tab-btn-active' : 'props-tab-btn-inactive'}`}
          >
            {tab}
          </button>
        ))}
      </div>

      <motion.div layout className="props-grid">
        <AnimatePresence mode="popLayout">
          {filteredProperties.map((prop, idx) => (
            <PropertyCard key={prop.name} property={prop} index={idx} isFeatured={prop.featured && activeTab === 'All'} />
          ))}
        </AnimatePresence>
      </motion.div>
    </section>
  );
};

export default Properties;
