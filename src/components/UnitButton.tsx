interface UnitButtonProps {
  label?: string;
  isActive?: boolean;
  onClick: () => void;
  children?: React.ReactNode;
  className?: string;
  variant?: 'toggle' | 'icon';
  disabled?: boolean;
}

const UnitButton = ({
  label,
  isActive = false,
  onClick,
  children,
  className = '',
  variant = 'toggle',
  disabled = false,
}: UnitButtonProps) => {
  const baseClasses = 'flex items-center justify-center transition';
  const toggleClasses = `w-[67px] h-8 rounded-md ${isActive ? 'bg-button-active text-light-gray' : 'text-light-gray-text'}`;
  const iconClasses = `w-9 h-9 hover:bg-dark-gray-hover peer-hover:bg-button-active`;
  const variantClasses = variant === 'toggle' ? toggleClasses : iconClasses;
  const finalClassName = `${baseClasses} ${variantClasses} ${className}`.trim();

  return (
    <button
      className={finalClassName}
      onClick={onClick}
      disabled={disabled}
    >
      {children || label}
    </button>
  );
};

export default UnitButton;

