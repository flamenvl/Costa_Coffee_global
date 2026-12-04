
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import PageHero from '../../components/PageHero/PageHero';
import './OurStory.css';
import assetPath from '../../utils/assetPath';

const milestones = [
  {
    year: '1971',
    title: 'Where it began',
    text: 'Sergio and Bruno Costa founded their coffee business in London.'
  },
  {
    year: '1980s',
    title: 'Growing the experience',
    text: 'The Costa coffee experience continued to develop and reach more customers.'
  },
  {
    year: 'Today',
    title: 'Coffee brings us together',
    text: 'Costa Coffee continues to share its passion for coffee around the world.'
  }
];

function OurStory() {
  return (
    <div className="story-page">

      <PageHero
        eyebrow="OUR STORY"
        title="A story brewed with passion."
        description="Discover the people, history and passion behind Costa Coffee."
        image={assetPath('/images/story/story-hero.jpg')}
      />

      <section className="section">
        <div className="container story-intro">
          <div className="story-intro__image">
            <img
  src={assetPath('/images/story/coffee-heritage.jpg')}
  alt="Coffee heritage"
  loading="lazy"
/>
          </div>

          <div className="story-intro__content">
            <span className="eyebrow">OUR BEGINNINGS</span>
            <h2 className="section-title">
              It started with two brothers and a passion for coffee.
            </h2>

            <p>
              In 1971, brothers Sergio and Bruno Costa began
              their coffee journey in London. Their passion
              for creating great coffee became the foundation
              of the Costa story.
            </p>
          </div>
        </div>
      </section>

      <section className="section story-timeline">
        <div className="container">
          <div className="story-timeline__heading">
            <span className="eyebrow">OUR JOURNEY</span>
            <h2 className="section-title">Moments that shaped us.</h2>
          </div>

          <div className="timeline">
            {milestones.map((item, index) => (
              <motion.article
                key={item.year}
                className="timeline__item"
                initial={{ opacity: 0, x: index % 2 === 0 ? -25 : 25 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
              >
                <span className="timeline__year">{item.year}</span>
                <div>
                  <h3>{item.title}</h3>
                  <p>{item.text}</p>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      <section className="story-values">
        <div className="container story-values__inner">
          <span className="eyebrow">MORE THAN A CUP</span>
          <h2 className="section-title">
            Coffee is better when shared.
          </h2>
          <p>
            Every coffee moment is an opportunity to connect,
            take a break and enjoy something special.
          </p>

          <Link to="/our-coffee" className="story-link">
            Discover Our Coffee <ArrowRight size={18} />
          </Link>
        </div>
      </section>

    </div>
  );
}

export default OurStory;
