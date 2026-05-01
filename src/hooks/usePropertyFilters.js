import { useState, useMemo } from 'react';

export const usePropertyFilters = (properties, tabs) => {
  const [activeTab, setActiveTab] = useState(tabs[0]);

  const filteredProperties = useMemo(() => {
    if (activeTab === 'All') return properties;

    return properties.filter(prop => {
      if (activeTab === 'UAE') return prop.location.toLowerCase().includes('uae') || prop.location.toLowerCase().includes('dubai');
      if (activeTab === 'Dehradun') return prop.location.toLowerCase().includes('dehradun');
      if (activeTab === 'Ready to Move') return prop.status.toLowerCase().includes('ready to move');
      return true;
    });
  }, [properties, activeTab]);

  return { activeTab, setActiveTab, filteredProperties };
};
