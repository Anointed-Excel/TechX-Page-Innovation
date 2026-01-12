import { useState, useRef, useEffect } from 'react';
import { FiChevronDown } from "react-icons/fi";
const ReusableDropdown = ({ items, defaultValue, label, onChange }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [selectedItem, setSelectedItem] = useState(defaultValue || (items[0]?.label || items[0]));
  const dropdownRef = useRef(null);

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setIsOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  // Toggle dropdown visibility
  const toggleDropdown = () => {
    setIsOpen(!isOpen);
  };

  // Handle item selection
  const handleSelect = (item) => {
    const value = item.label || item;
    setSelectedItem(value);
    setIsOpen(false);
    if (onChange) {
      onChange(item); // Pass the full item to the parent
    }
  };

  // Handle keyboard navigation
  const handleKeyDown = (event, item) => {
    if (event.key === 'Enter' || event.key === ' ') {
      handleSelect(item);
      event.preventDefault();
    }
  };

  return (
    <div className="dropdown-container" ref={dropdownRef}>
        
      <div className="dropdown-selected" onClick={toggleDropdown} role="button" tabIndex={0} 
      aria-expanded={isOpen} aria-label={`Select ${label || 'item'}, currently selected: ${selectedItem}`}
      onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            toggleDropdown();
            e.preventDefault();
          }
        }}
      >
        {selectedItem}
        <FiChevronDown className={`arrow ${isOpen ? 'open' : ''}`}/>
      </div>
      {isOpen && (
        <div className="items-container">
          {items.map((item, index) => {
            const displayText = item.label || item;
            return (
              <p
                key={index}
                data-value={item.value || displayText}
                className={`items ${selectedItem === displayText ? 'selected' : ''}`}
                onClick={() => handleSelect(item)}
                onKeyDown={(e) => handleKeyDown(e, item)}
                role="option"
                aria-selected={selectedItem === displayText}
                tabIndex={0}
              >
                {displayText}
              </p>
            );
          })}
        </div>
      )}
    </div>
  );
};

export default ReusableDropdown;