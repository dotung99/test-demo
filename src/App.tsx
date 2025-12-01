import { useState } from 'react';
import UnitSelector from './components/UnitSelector';
import ValueSelector from './components/ValueSelector';

const App = () => {
  const [unit, setUnit] = useState('%');
  const [value, setValue] = useState(1);
  const [previousValidValue, setPreviousValidValue] = useState<number>(1);
  const [showTooltip, setShowTooltip] = useState(false);
  const [tooltipMessage, setTooltipMessage] = useState('');
  const [tooltipPosition, setTooltipPosition] = useState<'left' | 'right' | 'center'>('center');

  const handleUnitChange = (newUnit: string) => {
    if (newUnit === '%' && value > 100) {
      setValue(100);
      setPreviousValidValue(100);
    }
    setUnit(newUnit);
  };

  const handleValidValueChange = (newValue: number) => {
    if (newValue >= 0) {
      if (unit === '%' && newValue <= 100) {
        setPreviousValidValue(newValue);
      } else if (unit === 'px') {
        setPreviousValidValue(newValue);
      }
    }
  };

  const decrementValue = () => {
    const newValue = value - 1;
    if (newValue < 0 || value === 0) {
      setTooltipMessage('Value must be greater than 0');
      setTooltipPosition('left');
      setShowTooltip(true);
      setTimeout(() => setShowTooltip(false), 2000);
    } else {
      setValue(newValue);
      if (unit === '%' && newValue >= 0 && newValue <= 100) {
        setPreviousValidValue(newValue);
      } else if (unit === 'px' && newValue >= 0) {
        setPreviousValidValue(newValue);
      }
    }
  };

  const incrementValue = () => {
    const newValue = value + 1;
    if (unit === '%' && (newValue > 100 || value === 100)) {
      setTooltipMessage('Value must smaller than 100');
      setTooltipPosition('right');
      setShowTooltip(true);
      setTimeout(() => setShowTooltip(false), 2000);
    } else {
      setValue(newValue);
      if (unit === '%' && newValue >= 0 && newValue <= 100) {
        setPreviousValidValue(newValue);
      } else if (unit === 'px' && newValue >= 0) {
        setPreviousValidValue(newValue);
      }
    }
  };

  return (
    <div className="w-screen h-screen bg-neutral-950 flex items-center justify-center text-light-gray">
      <div className="w-96 bg-neutral-800 p-4 rounded-lg justify-items-center">
        <div className="bg-dark-gray-2 p-4 w-[280px] font-sans flex flex-col gap-4 items-center text-xs">
          <UnitSelector
            label="Unit"
            unit={unit}
            onUnitChange={handleUnitChange}
          />
          <ValueSelector
            label="Value"
            value={value}
            onChange={setValue}
            onDecrement={decrementValue}
            onIncrement={incrementValue}
            showTooltip={showTooltip}
            tooltipMessage={tooltipMessage}
            tooltipPosition={tooltipPosition}
            unit={unit}
            previousValidValue={previousValidValue}
            onValidValueChange={handleValidValueChange}
          />
        </div>
      </div>
    </div>
  )
}

export default App