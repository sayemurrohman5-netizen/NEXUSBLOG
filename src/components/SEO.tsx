import { Helmet } from 'react-helmet-async';

interface SEOProps {
  title?: string;
  description?: string;
  image?: string;
  url?: string;
  type?: string;
}

export const SEO = ({ 
  title = 'NexusBlog - Quality Content for the Modern Reader', 
  description = 'NexusBlog provides deep dives into technology, lifestyle, travel, and more. Stay updated with our latest editorial pieces.', 
  image = '/og-image.jpg', 
  url = 'https://nexusblog.com',
  type = 'website'
}: SEOProps) => {
  const siteTitle = title.includes('NexusBlog') ? title : `${title} | NexusBlog`;

  return (
    <Helmet>
      {/* Basic Meta Tags */}
      <title>{siteTitle}</title>
      <meta name="description" content={description} />
      
      {/* Open Graph / Facebook */}
      <meta property="og:type" content={type} />
      <meta property="og:url" content={url} />
      <meta property="og:title" content={siteTitle} />
      <meta property="og:description" content={description} />
      <meta property="og:image" content={image} />

      {/* Twitter */}
      <meta property="twitter:card" content="summary_large_image" />
      <meta property="twitter:url" content={url} />
      <meta property="twitter:title" content={siteTitle} />
      <meta property="twitter:description" content={description} />
      <meta property="twitter:image" content={image} />

      {/* AdSense Placeholder Script - Would be replaced with actual script */}
      {/* <script async src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-XXXXXXXXXXXXXXXX" crossorigin="anonymous"></script> */}
    </Helmet>
  );
};
