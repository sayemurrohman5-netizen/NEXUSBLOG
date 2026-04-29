import { Layout } from './components/Layout';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { HelmetProvider } from 'react-helmet-async';
import Home from './pages/Home';
import Blog from './pages/Blog';
import PostDetail from './pages/PostDetail';
import Contact from './pages/Contact';

// Simple content pages
const About = () => (
  <div className="max-w-4xl mx-auto py-12 space-y-8">
    <h1 className="text-5xl font-black tracking-tighter uppercase">About NexusBlog</h1>
    <div className="prose prose-neutral max-w-none prose-p:text-lg">
      <p>NexusBlog was founded in 2025 with a simple mission: to provide high-quality, research-driven content that helps modern individuals navigate the complexities of technology, lifestyle, and career.</p>
      <p>We believe that in an era of information overload, clarity is the ultimate luxury. Our team of experts and enthusiasts work tirelessly to distill complex topics into actionable insights and compelling narratives.</p>
      <h2 className="text-3xl font-black mt-12">Our Editorial Values</h2>
      <ul>
        <li><strong>Authenticity:</strong> We only write about what we truly know and value.</li>
        <li><strong>Precision:</strong> Facts are verified, and sources are checked.</li>
        <li><strong>Design:</strong> We believe beauty is as important as the message.</li>
        <li><strong>Humanity:</strong> Behind every screen is a person looking for growth.</li>
      </ul>
    </div>
  </div>
);

const LegalPage = ({ title }: { title: string }) => (
  <div className="max-w-4xl mx-auto py-12 space-y-8">
    <h1 className="text-5xl font-black tracking-tighter uppercase">{title}</h1>
    <div className="prose prose-neutral max-w-none">
      <p>Last updated: April 29, 2026</p>
      <p>This is a placeholder for the {title} content. In a real-world scenario, this would contain the complete legal text required for compliance.</p>
      <h2>1. Introduction</h2>
      <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.</p>
      <h2>2. Use of Information</h2>
      <p>Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.</p>
      <h2>3. Third Party Links</h2>
      <p>Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur.</p>
    </div>
  </div>
);

export default function App() {
  return (
    <HelmetProvider>
      <Router>
        <Layout>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/blog" element={<Blog />} />
            <Route path="/blog/:slug" element={<PostDetail />} />
            <Route path="/about" element={<About />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/privacy-policy" element={<LegalPage title="Privacy Policy" />} />
            <Route path="/terms" element={<LegalPage title="Terms & Conditions" />} />
            <Route path="*" element={<Home />} />
          </Routes>
        </Layout>
      </Router>
    </HelmetProvider>
  );
}
