import { Router } from './util/router/Router';
import { SiteVerification } from './components/SEO/SiteVerification';

const App = (): JSX.Element => {
  return (
    <>
      <SiteVerification />
      <Router />
    </>
  );
};

export default App;
