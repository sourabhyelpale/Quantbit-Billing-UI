import { motion } from "framer-motion";

function FeatureCard({
  icon,
  title,
  description,
}) {
  const Icon = icon;

  return (
    <motion.div
      className="feature-card"
      whileHover={{
        y: -8
      }}
    >
      <div className="feature-icon">
        <Icon />
      </div>

      <h3>{title}</h3>

      <p>{description}</p>
    </motion.div>
  );
}

export default FeatureCard;