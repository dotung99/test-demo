import ValueInput from './ValueInput';

interface ValueSelectorProps {
  label: string;
  value: number;
  onChange: (value: number) => void;
  onDecrement: () => void;
  onIncrement: () => void;
  showTooltip: boolean;
  tooltipMessage: string;
  tooltipPosition: 'left' | 'right' | 'center';
  unit: string;
  previousValidValue?: number;
  onValidValueChange?: (value: number) => void;
}

const ValueSelector = ({
  label,
  value,
  onChange,
  onDecrement,
  onIncrement,
  showTooltip,
  tooltipMessage,
  tooltipPosition,
  unit,
  previousValidValue,
  onValidValueChange,
}: ValueSelectorProps) => {
  return (
    <div className="flex items-center justify-between h-9 w-[248px] gap-2">
      <label className="text-light-gray">{label}</label>
      <ValueInput
        value={value}
        onChange={onChange}
        onDecrement={onDecrement}
        onIncrement={onIncrement}
        showTooltip={showTooltip}
        tooltipMessage={tooltipMessage}
        tooltipPosition={tooltipPosition}
        unit={unit}
        previousValidValue={previousValidValue}
        onValidValueChange={onValidValueChange}
      />
    </div>
  );
};

export default ValueSelector;

