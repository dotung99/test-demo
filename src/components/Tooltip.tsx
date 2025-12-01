interface TooltipProps {
  message: string;
  position: 'left' | 'right';
  show: boolean;
}

const Tooltip = ({ message, position, show }: TooltipProps) => {
  if (!show) return null;

  return (
    <div className={`absolute -top-9 z-50 animate-fade-in 
        ${position === 'left' && 'left-[18px] -translate-x-1/2'}
        ${position === 'right' && 'right-[18px] translate-x-1/2'}
      }`}>
      <div className="bg-dark-gray text-light-gray px-2 py-1 rounded-lg text-xs whitespace-nowrap shadow-xl">
        {message}
      </div>
      <div className="absolute left-1/2 -translate-x-1/2 bottom-[-4px] border-x-8 border-t-4 border-x-transparent border-t-dark-gray"></div>
    </div>
  )
};

export default Tooltip;

