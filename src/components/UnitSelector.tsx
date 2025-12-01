import UnitButton from './UnitButton';

interface UnitSelectorProps {
  label: string;
  unit: string;
  onUnitChange: (unit: string) => void;
}

const UnitSelector = ({ label, unit, onUnitChange }: UnitSelectorProps) => {
  const units = [
    { label: '%', value: '%' },
    { label: 'px', value: 'px' },
  ];

  return (
    <div className="flex items-center justify-between h-9 w-[248px] gap-2">
      <label className="text-light-gray">{label}</label>
      <div className="flex bg-dark-gray w-[140px] h-9 p-0.5 gap-0.5 items-center justify-center rounded-lg">
        {units.map((unitOption) => (
          <UnitButton
            key={unitOption.value}
            label={unitOption.label}
            isActive={unit === unitOption.value}
            onClick={() => onUnitChange(unitOption.value)}
          />
        ))}
      </div>
    </div>
  );
};

export default UnitSelector;

