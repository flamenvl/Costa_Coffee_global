
import { Helmet } from 'react-helmet-async';

interface SEOProps {
  title: string;
  description: string;
}

function SEO({ title, description }: SEOProps) {
  const fullTitle = `${title} | Costa Coffee`;

  return (
    <Helmet>
      <title>{fullTitle}</title>
      <meta name="description" content={description} />
    </Helmet>
  );
}

export default SEO;
