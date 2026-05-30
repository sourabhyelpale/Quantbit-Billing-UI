import { motion } from "framer-motion";

function AppCard({ app }) {
  const Icon = app.icon;

  return (
    <motion.div
      whileHover={{
        y: -10,
        scale: 1.02
      }}
      transition={{
        duration: 0.3
      }}
      className="app-card"
    >
      <div className="app-icon">
        <Icon />
      </div>

      <h3>{app.title}</h3>

      <p>
        {app.description}
      </p>
    </motion.div>
  );
}

export default AppCard;