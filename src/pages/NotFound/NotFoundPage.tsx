import { useNavigate } from 'react-router-dom';
import { FiHome, FiAlertTriangle } from 'react-icons/fi';
import { Button } from '../../components/common/Button';

export function NotFoundPage() {
  const navigate = useNavigate();

  return (
    <div className="max-w-md mx-auto text-center py-12 sm:py-20 animate-fade-in-up select-none">
      <FiAlertTriangle className="mx-auto text-5xl text-brand-accent-orange mb-5" aria-hidden="true" />

      <div className="flex flex-col gap-3 mb-7">
        <h1 className="text-4xl font-display font-extrabold text-white">404</h1>
        <div className="font-mono text-xs text-brand-accent-orange font-semibold uppercase tracking-widest bg-brand-accent-orange/10 border border-orange-500/25 py-1 px-3 rounded-md inline-block mx-auto">
          Page Not Found
        </div>
        <p className="text-slate-400 text-xs sm:text-sm mt-1 max-w-xs mx-auto font-sans leading-relaxed">
          The page you&apos;re looking for doesn&apos;t exist or has been moved.
        </p>
      </div>

      <Button
        variant="primary"
        leftIcon={<FiHome />}
        onClick={() => navigate('/')}
      >
        Return to Home
      </Button>
    </div>
  );
}

export default NotFoundPage;
