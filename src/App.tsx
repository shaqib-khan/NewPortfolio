import { RouterProvider, useRouter } from './lib/router';
import { Layout } from './components/Layout';
import { HomePage } from './pages/HomePage';
import { ProjectDetailPage } from './pages/ProjectDetailPage';

function PageView() {
  const { path } = useRouter();

  let content;
  if (path.startsWith('/work/')) {
    const slug = path.replace('/work/', '').replace(/\/+$/, '');
    content = <ProjectDetailPage slug={slug} />;
  } else {
    content = <HomePage />;
  }

  return (
    <div key={path.startsWith('/work/') ? path : '/'} className="page-transition">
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
