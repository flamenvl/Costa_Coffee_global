
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import PageHero from '../../components/PageHero/PageHero';
import './OurCoffee.css';
import assetPath from '../../utils/assetPath';

const coffeeSteps = [
  {
    number: '01',
    title: 'The Beans',
    description: 'Discover the coffee beans and the care behind selecting them.',
    image: assetPath('/images/coffee/beans.jpg')
  },
  {
    number: '02',
    title: 'The Roast',
    description: 'Roasting helps develop the aroma, flavour and character of coffee.',
    image: assetPath('/images/coffee/roasting.jpg')
  },
  {
    number: '03',
    title: 'The Craft',
    description: 'Every cup is prepared with attention to the details.',
    image: assetPath('/images/coffee/barista.jpg')
  }
];

function OurCoffee() {
  return (
    <div className="coffee-page">

      <PageHero
        eyebrow="OUR COFFEE"
        title="A passion in every cup."
        description="Explore the coffee, craftsmanship and inspiration behind every Costa experience."
        image={assetPath('/images/coffee/coffee-hero.jpg')}
      />

      <section className="section">
        <div className="container coffee-intro">
          <div>
            <span className="eyebrow">THE COSTA EXPERIENCE</span>
            <h2 className="section-title">
              It all starts with coffee.
            </h2>
          </div>

          <p className="section-description">
            Coffee is more than a drink. It is a moment to pause,
            connect and enjoy. From carefully selected beans
            to the final cup, every detail matters.
          </p>
        </div>
      </section>

      <section className="section coffee-process">
        <div className="container">
          <div className="coffee-process__heading">
            <span className="eyebrow">FROM BEAN TO CUP</span>
            <h2 className="section-title">
              The craft behind great coffee.
            </h2>
          </div>

          <div className="coffee-steps">
            {coffeeSteps.map((step, index) => (
              <motion.article
                className="coffee-step"
                key={step.number}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.15 }}
              >
                <div className="coffee-step__image">
                  <img src={step.image} alt={step.title} loading="lazy" />
                </div>

                <span>{step.number}</span>
                <h3>{step.title}</h3>
                <p>{step.description}</p>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      <section className="coffee-cta">
        <div className="container coffee-cta__inner">
          <div>
            <span className="eyebrow">FIND YOUR FAVOURITE</span>
            <h2 className="section-title">
              Ready for your next cup?
            </h2>
          </div>

          <Link to="/menu" className="coffee-cta__link">
            Explore the Menu <ArrowRight size={18} />
          </Link>
        </div>
      </section>

    </div>
  );
}

export default OurCoffee;
