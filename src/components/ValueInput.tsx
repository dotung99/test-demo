import { useState, useEffect } from 'react';
import Tooltip from './Tooltip';
import UnitButton from './UnitButton';

interface ValueInputProps {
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

const ValueInput = ({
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
}: ValueInputProps) => {
  const [inputValue, setInputValue] = useState<string>(value.toString());
  const [isFocused, setIsFocused] = useState(false);
  const [hoveredButtonIndex, setHoveredButtonIndex] = useState<number | null>(null);
  const [isInputHovered, setIsInputHovered] = useState(false);
  const [isButton0Hovered, setIsButton0Hovered] = useState(false);
  const [isButton1Hovered, setIsButton1Hovered] = useState(false);

  // Đồng bộ giá trị input khi prop value thay đổi (nhưng không khi user đang gõ)
  useEffect(() => {
    if (!isFocused) {
      setInputValue(value.toString());
    }
  }, [value, isFocused]);

  const cleanAndParseValue = (input: string): number => {
    // Thay dấu phẩy thành dấu chấm
    const cleaned = input.replace(/,/g, '.');

    // Tìm chuỗi số hợp lệ đầu tiên trong string
    let numberMatch = cleaned.match(/^-?\d+\.?\d*/);

    // Nếu không match ở đầu, thử tìm số bất kỳ trong string (cho các trường hợp như "a123")
    if (!numberMatch) {
      numberMatch = cleaned.match(/-?\d+\.?\d*/);
    }

    if (numberMatch) {
      let matched = numberMatch[0];

      // Xử lý nhiều dấu chấm - chỉ giữ dấu chấm đầu tiên và mọi thứ trước dấu chấm thứ hai
      const firstDotIndex = matched.indexOf('.');
      if (firstDotIndex !== -1) {
        const secondDotIndex = matched.indexOf('.', firstDotIndex + 1);
        if (secondDotIndex !== -1) {
          matched = matched.substring(0, secondDotIndex);
        }
      }

      const parsed = parseFloat(matched);
      return isNaN(parsed) ? (previousValidValue !== undefined ? previousValidValue : 0) : parsed;
    }

    // Nếu không tìm thấy số hợp lệ, trả về giá trị hợp lệ trước đó hoặc 0
    return previousValidValue !== undefined ? previousValidValue : 0;
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const rawValue = e.target.value;

    // Thay dấu phẩy thành dấu chấm ngay lập tức
    const normalizedValue = rawValue.replace(/,/g, '.');
    setInputValue(normalizedValue);

    // Thử parse và cập nhật giá trị để validate real-time (cho trạng thái disable button)
    // Nhưng không ép các giá trị không hợp lệ về 0 hoặc previousValidValue khi đang gõ
    const cleanedValue = cleanAndParseValue(normalizedValue);
    if (!isNaN(cleanedValue) || normalizedValue === '' || normalizedValue === '-') {
      onChange(cleanedValue);
    }
  };

  const handleBlur = () => {
    setIsFocused(false);

    let cleanedValue = cleanAndParseValue(inputValue);

    // Nếu input rỗng hoặc không hợp lệ, sử dụng giá trị hợp lệ trước đó hoặc 0
    if (inputValue.trim() === '' || inputValue === '-' || isNaN(cleanedValue)) {
      cleanedValue = previousValidValue !== undefined ? previousValidValue : 0;
    }
    if (cleanedValue < 0) {
      cleanedValue = 0;
    }

    if (unit === '%' && cleanedValue > 100) {
      cleanedValue = previousValidValue !== undefined ? previousValidValue : 100;
    }

    onChange(cleanedValue);
    setInputValue(cleanedValue.toString());

    if (onValidValueChange) {
      onValidValueChange(cleanedValue);
    }
  };

  const handleFocus = () => {
    setIsFocused(true);
  };

  const isDecrementDisabled = value === 0;
  const isIncrementDisabled = unit === '%' && value === 100;

  const buttons = [
    {
      onClick: () => {
        if (!isDecrementDisabled) {
          onDecrement();
        } else {
          setHoveredButtonIndex(0);
          setTimeout(() => setHoveredButtonIndex(null), 2000);
        }
      },
      disabled: isDecrementDisabled,
      className: 'rounded-s-lg',
      icon: '/assets/dash.svg',
      alt: 'Decrease',
      tooltipMessage: 'Value must be greater than 0',
      tooltipPosition: 'left' as const,
    },
    {
      onClick: () => {
        if (!isIncrementDisabled) {
          onIncrement();
        } else {
          setHoveredButtonIndex(1);
          setTimeout(() => setHoveredButtonIndex(null), 2000);
        }
      },
      disabled: isIncrementDisabled,
      className: 'rounded-e-lg',
      icon: '/assets/plus.svg',
      alt: 'Increase',
      tooltipMessage: unit === '%' ? 'Value must smaller than 100' : '',
      tooltipPosition: 'right' as const,
    },
  ];

  const tooltips = [
    { position: 'left' as const },
    { position: 'right' as const },
  ];

  return (
    <div className="flex items-center w-[140px] h-9 group focus-within:ring-2 focus-within:ring-border-color rounded-lg relative">
      {tooltips.filter((tooltip) => tooltip.position === tooltipPosition).map((tooltip) => (
        <Tooltip
          key={tooltip.position}
          message={tooltipMessage}
          position={tooltip.position}
          show={showTooltip}
        />
      ))}
      {buttons.map((button, index) => (
        button.disabled && hoveredButtonIndex === index && (
          <Tooltip
            key={`hover-${index}`}
            message={button.tooltipMessage}
            position={button.tooltipPosition}
            show={true}
          />
        )
      ))}
      <div
        onMouseEnter={() => {
          if (buttons[0].disabled) {
            setHoveredButtonIndex(0);
          }
          setIsInputHovered(false);
          setIsButton0Hovered(true);
        }}
        onMouseLeave={() => {
          setHoveredButtonIndex(null);
          setIsButton0Hovered(false);
        }}
      >
        <UnitButton
          variant="icon"
          onClick={buttons[0].onClick}
          className={`${buttons[0].className} ${isInputHovered || isButton0Hovered ? 'bg-dark-gray-hover' : 'bg-dark-gray'}`}
        >
          <img
            src={buttons[0].icon}
            alt={buttons[0].alt}
            width={20}
            height={20}
            style={buttons[0].disabled
              ? { filter: 'brightness(0) saturate(0%) invert(67%)' }
              : { filter: 'brightness(0) saturate(0%) invert(98%)' }
            }
          />
        </UnitButton>
      </div>
      <input
        type="text"
        value={inputValue}
        onChange={handleChange}
        onBlur={handleBlur}
        onFocus={handleFocus}
        onMouseEnter={() => setIsInputHovered(true)}
        onMouseLeave={() => setIsInputHovered(false)}
        className="peer bg-dark-gray hover:bg-dark-gray-hover text-light-gray w-[68px] h-9 text-center outline-none
          [&::-webkit-inner-spin-button]:appearance-none
          [&::-webkit-outer-spin-button]:appearance-none"
      />
      <div
        onMouseEnter={() => {
          if (buttons[1].disabled) {
            setHoveredButtonIndex(1);
          }
          setIsInputHovered(false);
          setIsButton1Hovered(true);
        }}
        onMouseLeave={() => {
          setHoveredButtonIndex(null);
          setIsButton1Hovered(false);
        }}
      >
        <UnitButton
          variant="icon"
          onClick={buttons[1].onClick}
          className={`${buttons[1].className} ${isInputHovered || isButton1Hovered ? 'bg-dark-gray-hover' : 'bg-dark-gray'}`}
        >
          <img
            src={buttons[1].icon}
            alt={buttons[1].alt}
            width={20}
            height={20}
            style={buttons[1].disabled
              ? { filter: 'brightness(0) saturate(0%) invert(67%)' }
              : { filter: 'brightness(0) saturate(0%) invert(98%)' }
            }
          />
        </UnitButton>
      </div>
    </div>
  );
};

export default ValueInput;

