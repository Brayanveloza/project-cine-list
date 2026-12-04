import { useEffect, useId, useRef, useState } from 'react';
import '../styles/dropdown.css';

interface DropdownOption<T extends string> {
  id: T;
  label: string;
}

interface DropdownProps<T extends string> {
  options: DropdownOption<T>[];
  value: T;
  onChange: (id: T) => void;
}

function Dropdown<T extends string>({ options, value, onChange }: DropdownProps<T>) {
  const [isOpen, setIsOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const menuId = useId();
  const selectedLabel = options.find((option) => option.id === value)?.label ?? '';

  useEffect(() => {
    if (!isOpen) return;

    const handleClickOutside = (event: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setIsOpen(false);
    };

    document.addEventListener('mousedown', handleClickOutside);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen]);

  const handleSelect = (id: T) => {
    onChange(id);
    setIsOpen(false);
  };

  return (
    <div className="dropdown" ref={containerRef}>
      <button
        className={isOpen ? 'dropdown__button dropdown__button_open' : 'dropdown__button'}
        type="button"
        aria-haspopup="true"
        aria-expanded={isOpen}
        aria-controls={menuId}
        onClick={() => setIsOpen((previous) => !previous)}
      >
        {selectedLabel}
      </button>

      {isOpen && (
        <ul className="dropdown__menu" id={menuId}>
          {options.map(({ id, label }) => (
            <li key={id}>
              <button
                className={
                  id === value ? 'dropdown__option dropdown__option_active' : 'dropdown__option'
                }
                type="button"
                aria-current={id === value}
                onClick={() => handleSelect(id)}
              >
                {label}
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default Dropdown;