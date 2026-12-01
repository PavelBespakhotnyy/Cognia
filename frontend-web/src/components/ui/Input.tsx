import './Input.css';

interface InputProps {
  label?: string;
  placeholder?: string;
  type?: string;
  value?: string;
  onChange?: (e: React.ChangeEvent<HTMLInputElement>) => void;
}

export function Input({ label, placeholder, type = 'text', value, onChange }: InputProps) {
  return (
    <div className="ui-input-group">
      {label && <label className="ui-input-label">{label}</label>}
      <input
        type={type}
        className="ui-input-field"
        placeholder={placeholder}
        value={value}
        onChange={onChange}
      />
    </div>
  );
}