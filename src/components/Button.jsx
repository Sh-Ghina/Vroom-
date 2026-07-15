const Button = ({ children, type = "button", onClick, className = "",}) => {
  return (
    <button
      type={type}
      onClick={onClick}
      className={`
        bg-navy
        text-cream
        hover:bg-blue
        dark:bg-lilac
        dark:text-navy
        dark:hover:bg-lilac/80
        transition-all
        duration-300
        font-semibold
        px-8
        py-4
        rounded-xl
        shadow-lg
        active:scale-95
        ${className}
      `}
    >
      {children}
    </button>
  );
};

export default Button;