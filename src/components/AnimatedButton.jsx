import { motion } from "framer-motion";
import { Link } from "react-router-dom";

export default function AnimatedButton({
  to,
  onClick,
  children,
  variant = "primary",
  icon: Icon,
  className = "",
  external = false,
}) {
  const baseClasses =
    variant === "primary"
      ? "btn-primary"
      : variant === "secondary"
      ? "btn-secondary"
      : "text-[#ff6b35] font-medium hover:text-[#ff8c42] transition-colors";

  const content = (
    <motion.span
      className={`inline-flex items-center gap-2 ${baseClasses} ${className}`}
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
    >
      {children}
      {Icon && <Icon className="w-4 h-4" />}
    </motion.span>
  );

  if (external) {
    return (
      <a href={to} target="_blank" rel="noopener noreferrer">
        {content}
      </a>
    );
  }

  if (to) {
    return <Link to={to}>{content}</Link>;
  }

  return (
    <button onClick={onClick} className="inline-flex">
      {content}
    </button>
  );
}

