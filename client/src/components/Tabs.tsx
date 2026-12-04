import '../styles/tabs.css';

interface TabOption<T extends string> {
  id: T;
  label: string;
}

interface TabsProps<T extends string> {
  options: TabOption<T>[];
  value: T;
  label: string;
  onChange: (id: T) => void;
}

function Tabs<T extends string>({ options, value, label, onChange }: TabsProps<T>) {
  return (
    <div className="tabs" role="group" aria-label={label}>
      {options.map(({ id, label: optionLabel }) => (
        <button
          key={id}
          type="button"
          className={value === id ? 'tab tab_active' : 'tab'}
          aria-pressed={value === id}
          onClick={() => onChange(id)}
        >
          {optionLabel}
        </button>
      ))}
    </div>
  );
}

export default Tabs;