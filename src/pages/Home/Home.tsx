
import { motion } from 'framer-motion';
import { ArrowRight, MapPin } from 'lucide-react';
import { Link } from 'react-router-dom';

import Button from '../../components/Button/Button';
import Reveal from '../../components/Reveal/Reveal';
import assetPath from '../../utils/assetPath';

import {
  fadeUp,
  staggerContainer,
} from '../../utils/animations';

import './Home.css';

const products = [
  {
    name: 'Signature Latte',
    description: 'Smooth espresso with silky steamed milk.',
image: assetPath('/images/home/menu-coffee.jpg'),    
category: 'Coffee',
  },
  {
    name: 'Freshly Baked',
    description: 'A delicious treat to enjoy with your coffee.',
      image: assetPath('/images/home/menu-food.jpg'),
    category: 'Food',
  },
];

function Home() {
  return (
    <div className="home">

      {/* HERO SECTION */}
      <section className="hero">
        <div
  className="hero__image"
  style={{
    '--hero-image': `url("${assetPath('/images/home/hero-coffee.jpg')}")`,
  } as React.CSSProperties}
/>

        <div className="container hero__container">
          <motion.div
            className="hero__content"
            variants={staggerContainer}
            initial="hidden"
            animate="visible"
          >
            <motion.span
              className="hero__eyebrow"
              variants={fadeUp}
            >
              GOOD COFFEE. GOOD MOOD.
            </motion.span>

            <motion.h1 variants={fadeUp}>
              A little moment
              <br />
              of <span>happiness.</span>
            </motion.h1>

            <motion.p variants={fadeUp}>
              Discover the world of Costa Coffee.
              Your favourite coffee, made with passion.
            </motion.p>

            <motion.div
              className="hero__actions"
              variants={fadeUp}
            >
              <Button to="/menu">
                Explore Our Menu <ArrowRight size={17} />
              </Button>

              <Button to="/our-story" variant="outline">
                Our Story
              </Button>
            </motion.div>
          </motion.div>
        </div>

        <div className="hero__scroll">
          SCROLL TO EXPLORE
        </div>
      </section>

      {/* INTRODUCTION */}
      <section className="section coffee-section">
        <Reveal>
          <div className="container coffee-section__grid">

            <div className="coffee-section__image">
              <img
                src={assetPath('/images/home/our-coffee.jpg')}
                alt="Freshly prepared coffee"
                loading="lazy"
              />
            </div>

            <div className="coffee-section__content">
              <span className="eyebrow">OUR PASSION</span>

              <h2 className="section-title">
                Great coffee starts
                with great passion.
              </h2>

              <p className="section-description">
                Every cup has a story. Discover the passion,
                craftsmanship and coffee expertise behind
                every Costa Coffee experience.
              </p>

              <Link to="/our-coffee" className="text-link">
                Discover Our Coffee <ArrowRight size={17} />
              </Link>
            </div>

          </div>
        </Reveal>
      </section>

      {/* MENU */}
      <section className="section menu-section">
        <div className="container">

          <Reveal>
            <div className="section-heading">
              <div>
                <span className="eyebrow">
                  SOMETHING FOR EVERYONE
                </span>

                <h2 className="section-title">
                  Explore Our Menu
                </h2>
              </div>

              <Link to="/menu" className="text-link">
                View Full Menu <ArrowRight size={17} />
              </Link>
            </div>
          </Reveal>

          <motion.div
            className="menu-grid"
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
          >
            {products.map((product) => (
              <motion.article
                className="product-card"
                key={product.name}
                variants={fadeUp}
                whileHover={{
                  y: -5,
                  transition: { duration: 0.25 },
                }}
              >
                <div className="product-card__image">
                  <img
                    src={product.image}
                    alt={product.name}
                    loading="lazy"
                  />
                </div>

                <div className="product-card__content">
                  <span>{product.category}</span>

                  <h3>{product.name}</h3>

                  <p>{product.description}</p>

                  <Link to="/menu" className="text-link">
                    Discover More <ArrowRight size={16} />
                  </Link>
                </div>
              </motion.article>
            ))}
          </motion.div>

        </div>
      </section>

      {/* OUR STORY */}
      <section className="story-section">
        <Reveal>
          <div className="story-section__image">
            <img
              src={assetPath('/images/home/our-story.jpg')}
              alt="Coffee shop experience"
              loading="lazy"
            />
          </div>
        </Reveal>

        <Reveal>
          <div className="story-section__content">
            <span className="eyebrow">SINCE 1971</span>

            <h2 className="section-title">
              More than just coffee.
            </h2>

            <p>
              A passion for coffee has brought us together
              for generations. Discover the story behind
              Costa Coffee.
            </p>

            <Button to="/our-story" variant="secondary">
              Discover Our Story <ArrowRight size={17} />
            </Button>
          </div>
        </Reveal>
      </section>

      {/* STORE LOCATOR */}
      <section className="section location-section">
        <Reveal>
          <div className="container location-section__inner">

            <div>
              <span className="eyebrow">
                WHEREVER YOU ARE
              </span>

              <h2 className="section-title">
                Your next Costa
                is closer than you think.
              </h2>

              <p className="section-description">
                Find your nearest Costa Coffee and enjoy
                your favourite coffee wherever life takes you.
              </p>

              <Button to="/locations">
                <MapPin size={17} />
                Find Your Costa
              </Button>
            </div>

            <div className="location-section__image">
              <img
                src={assetPath('/images/home/locations.jpg')}
                alt="Costa Coffee shop"
                loading="lazy"
              />
            </div>

          </div>
        </Reveal>
      </section>

    </div>
  );
}

export default Home;
