function Button({ children, variant = "primary", onClick, type = "button" }) {
  const baseStyles = "px-6 py-3 text-sm font-semibold rounded-full transition";

  const variants = {
    primary: "bg-black text-white hover:bg-gray-800",
    secondary: "bg-white text-black border border-black hover:bg-gray-100",
  };

  return (
    <button
      type={type}
      onClick={onClick}
      className={`${baseStyles} ${variants[variant]}`}
    >
      {children}
    </button>
  );
}

export default Button;