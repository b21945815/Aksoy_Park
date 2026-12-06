import { useNavigate } from 'react-router-dom';

// Site içinde önceki bir sayfa varsa oraya döner; ziyaretçi bu sayfaya
// doğrudan (ör. eski bir linkten) geldiyse siteden atmak yerine ana sayfaya gider.
export function useMoveBack() {
  const navigate = useNavigate();
  return () => {
    if (window.history.state?.idx > 0) navigate(-1);
    else navigate('/', { replace: true });
  };
}
