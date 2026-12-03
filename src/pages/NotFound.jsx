import { Link } from 'react-router-dom';
import useSEO from '../hooks/useSEO';
export default function NotFound() {
  useSEO({ title: 'Page not found', description: 'The page you are looking for could not be found.', path: '/404' });
  return (<section className="container-x py-48 text-center"><h1 className="text-5xl font-extrabold">Page not found</h1><p className="mt-4 text-slate-600">The page you are looking for does not exist or has moved.</p><Link to="/" className="btn-primary mt-8">Back to home</Link></section>);
}
