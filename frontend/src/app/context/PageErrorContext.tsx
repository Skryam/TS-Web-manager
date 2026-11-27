import {
  createContext,
  memo,
  useMemo,
  ReactNode,
  use,
  useState,
  useCallback,
} from 'react';

type PageError = string | undefined;

interface PageErrorContextData {
  setError: (error: PageError) => void;
  getError: () => any;
  clearError: () => void;
}

const PageErrorContext = createContext<PageErrorContextData>(
  {} as PageErrorContextData,
);

interface PageErrorProviderProps {
  children: ReactNode | ReactNode[];
}

export const PageErrorProvider = memo(function PageErrorProvider(props: PageErrorProviderProps) {
  const [submitErrors, setSubmitErrors] = useState<PageError>(undefined);

  const getError = useCallback(() => submitErrors, [submitErrors]);
  const setError = useCallback((error: PageError) => setSubmitErrors(error), []);
  const clearError = useCallback(() => setSubmitErrors(undefined), []);

  const context = useMemo<PageErrorContextData>(() => ({setError, getError, clearError}), [setError, getError]);

  return <PageErrorContext {...props} value={context} />;
});

export const usePageErrorContext = (): PageErrorContextData =>
  use(PageErrorContext);

export default PageErrorContext;