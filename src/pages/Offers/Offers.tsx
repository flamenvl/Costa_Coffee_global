
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import PageHero from '../../components/PageHero/PageHero';
import './Offers.css';
import assetPath from '../../utils/assetPath';

const offers = [
  {
    title: 'Seasonal Inspiration',
    category: 'SEASONAL',
    description: 'Discover coffee ideas and flavours for every season.',
    image: assetPath('/images/offers/seasonal.jpg'),
    link: '/menu',
    action: 'Explore the Menu'
  },
  {
    title: 'Your Coffee Moment',
    category: 'COFFEE EXPERIENCE',
    description: 'Find a coffee that makes your everyday moments special.',
    image: assetPath('/images/offers/coffee-moment.jpg'),
    link: '/our-coffee',
    action: 'Discover Our Coffee'
  },
  {
    title: 'Discover Costa',
    category: 'OUR LOCATIONS',
    description: 'Find your favourite Costa Coffee location.',
    image: assetPath('/images/offers/costa-store.jpg'),
    link: '/locations',
    action: 'Find a Store'
  }
];

function Offers() {
  return (
    <div className="offers-page">

      <PageHero
        eyebrow="DISCOVER MORE"
        title="Something special awaits."
        description="Explore seasonal inspiration, coffee experiences and ways to enjoy Costa."
        image={assetPath('/images/offers/offers-hero.jpg')}
      />

      <section className="section">
        <div className="container">

          <div className="offers-heading">
            <span className="eyebrow">EXPLORE COSTA</span>
            <h2 className="section-title">Discover more moments.</h2>
            <p className="section-description">
              Find inspiration for your next coffee break.
            </p>
          </div>

          <div className="offers-grid">
            {offers.map((offer, index) => (
              <motion.article
                key={offer.title}
                className="offer-card"
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.15 }}
              >
                <div className="offer-card__image">
                  <img src={offer.image} alt={offer.title} loading="lazy" />
                </div>

                <div className="offer-card__content">
                  <span>{offer.category}</span>
                  <h3>{offer.title}</h3>
                  <p>{offer.description}</p>

                  <Link to={offer.link}>
                    {offer.action} <ArrowRight size={17} />
                  </Link>
                </div>
              </motion.article>
            ))}
          </div>

          <p className="offers-note">
            Conceptual promotional content. No active discounts
            or loyalty benefits are being advertised.
          </p>

        </div>
      </section>

    </div>
  );
}

export default Offers;
