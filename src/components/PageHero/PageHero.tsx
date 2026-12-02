
import { motion } from 'framer-motion';
import './PageHero.css';

interface PageHeroProps {
  eyebrow: string;
  title: string;
  description: string;
  image: string;
}

function PageHero({
  eyebrow,
  title,
  description,
  image
}: PageHeroProps) {
  return (
    <section
      className="page-hero"
      style={{
        backgroundImage: `
          linear-gradient(
            90deg,
            rgba(35, 20, 20, 0.8),
            rgba(35, 20, 20, 0.15)
          ),
          url("${image}")
        `
      }}
    >
      <div className="container">
        <motion.div
          className="page-hero__content"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
        >
          <span>{eyebrow}</span>
          <h1>{title}</h1>
          <p>{description}</p>
        </motion.div>
      </div>
    </section>
  );
}

export default PageHero;
