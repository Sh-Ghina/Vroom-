const Button = ({ children, type = "button", onClick, className = "",}) => {
  return (
    <button
      type={type}
      onClick={onClick}
      className={`
        bg-navy
        dark:bg-lilac/90
        hover:bg-blue
        dark:hover:bg-lilac/70 
        text-cream
        dark:text-navy
        font-semibold
        px-8
        py-4
        rounded-xl
        shadow-lg
        transition-all
        duration-300
        active:scale-95
        ${className}
      `}
    >
      {children}
    </button>
  );
};

export default Button;