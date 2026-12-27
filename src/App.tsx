import { RouterProvider, useRouter } from './lib/router';
import { Layout } from './components/Layout';
import { HomePage } from './pages/HomePage';
import { WorkPage } from './pages/WorkPage';
import { ProjectDetailPage } from './pages/ProjectDetailPage';
import { AboutPage } from './pages/AboutPage';
import { ContactPage } from './pages/ContactPage';
import { StyleguidePage } from './pages/StyleguidePage';

function PageView() {
  const { path } = useRouter();

  let content;
  if (path === '/work') {
    content = <WorkPage />;
  } else if (path.startsWith('/work/')) {
    const slug = path.replace('/work/', '').replace(/\/+$/, '');
    content = <ProjectDetailPage slug={slug} />;
  } else if (path === '/about') {
    content = <AboutPage />;
  } else if (path === '/contact') {
    content = <ContactPage />;
  } else if (path === '/styleguide') {
    content = <StyleguidePage />;
  } else {
    content = <HomePage />;
  }

  return (
    <div key={path} className="page-transition">
      {content}
    </div>
  );
}

export function App() {
  return (
    <RouterProvider>
      <Layout>
        <PageView />
      </Layout>
    </RouterProvider>
  );
}

export default App;
