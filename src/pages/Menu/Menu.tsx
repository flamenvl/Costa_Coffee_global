
import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import PageHero from '../../components/PageHero/PageHero';
import './Menu.css';
import assetPath from '../../utils/assetPath';

const categories = [
  'All',
  'Coffee',
  'Tea',
  'Cold Drinks',
  'Food'
];

const products = [
  {
    id: 1,
    name: 'Cappuccino',
    category: 'Coffee',
    description: 'Rich espresso topped with steamed milk and delicate foam.',
    image: assetPath('/images/menu/cappuccino.jpg')
  },
  {
    id: 2,
    name: 'Caffè Latte',
    category: 'Coffee',
    description: 'Smooth espresso combined with creamy steamed milk.',
    image: assetPath('/images/menu/latte.jpg')

  },
  {
    id: 3,
    name: 'Flat White',
    category: 'Coffee',
    description: 'A balanced espresso with velvety microfoam.',
    image: assetPath('/images/menu/flat-white.jpg')

  },
  {
    id: 4,
    name: 'English Breakfast Tea',
    category: 'Tea',
    description: 'A classic black tea with a rich and refreshing taste.',
    image: assetPath('/images/menu/tea.jpg')

  },
  {
    id: 5,
    name: 'Iced Latte',
    category: 'Cold Drinks',
    description: 'Espresso and chilled milk served over ice.',
    image: assetPath('/images/menu/iced-latte.jpg')

  },
  {
    id: 6,
    name: 'Fresh Croissant',
    category: 'Food',
    description: 'A buttery pastry, perfect alongside your coffee.',
    image: assetPath('/images/menu/croissant.jpg')
  }
];

function Menu() {
  const [activeCategory, setActiveCategory] = useState('All');

  const filteredProducts = activeCategory === 'All'
    ? products
    : products.filter(
        product => product.category === activeCategory
      );

  return (
    <div className="menu-page">

      <PageHero
        eyebrow="DISCOVER OUR MENU"
        title="Something for every moment."
        description="From your favourite coffee classics to delicious treats, discover something to enjoy."
        image={assetPath('/images/menu/menu-hero.jpg')}
      />

      <section className="section">
        <div className="container">

          <div className="menu-page__heading">
            <span className="eyebrow">OUR SELECTION</span>
            <h2 className="section-title">Explore the Menu</h2>
            <p className="section-description">
              Find your next favourite.
            </p>
          </div>


<div
  className="menu-filters"
  role="group"
  aria-label="Filter products by category"
>
  {categories.map(category => (
    <button
      key={category}
      type="button"
      className={
        activeCategory === category
          ? 'menu-filter active'
          : 'menu-filter'
      }
      aria-pressed={activeCategory === category}
      onClick={() => setActiveCategory(category)}
    >
      {category}
    </button>
  ))}
</div>

          <motion.div layout className="menu-products">
            <AnimatePresence mode="popLayout">
              {filteredProducts.map(product => (
                <motion.article
                  layout
                  key={product.id}
                  className="menu-product"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.3 }}
                >
                  <div className="menu-product__image">
                    <img
                      src={product.image}
                      alt={product.name}
                      loading="lazy"
                    />
                  </div>

                  <div className="menu-product__content">
                    <span>{product.category}</span>
                    <h3>{product.name}</h3>
                    <p>{product.description}</p>
                  </div>
                </motion.article>
              ))}
            </AnimatePresence>
          </motion.div>

          <p className="menu-page__note">
            Product selection and availability may vary by location.
            This is a concept menu, not a live ordering service.
          </p>

        </div>
      </section>

    </div>
  );
}

export default Menu;
