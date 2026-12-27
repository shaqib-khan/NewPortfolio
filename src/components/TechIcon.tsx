import { Code2 } from 'lucide-react';

interface IconSpec {
  src: string;
  invertOnDark?: boolean;
}

const DEVICON_BASE = 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons';

const TECH_ICON_MAP: Record<string, IconSpec> = {
  JavaScript: { src: `${DEVICON_BASE}/javascript/javascript-original.svg` },
  Python: { src: `${DEVICON_BASE}/python/python-original.svg` },
  Java: { src: `${DEVICON_BASE}/java/java-original.svg` },
  C: { src: `${DEVICON_BASE}/c/c-original.svg` },
  'C/C++': { src: `${DEVICON_BASE}/cplusplus/cplusplus-original.svg` },
  TypeScript: { src: `${DEVICON_BASE}/typescript/typescript-original.svg` },
  HTML5: { src: `${DEVICON_BASE}/html5/html5-original.svg` },
  CSS3: { src: `${DEVICON_BASE}/css3/css3-original.svg` },
  'React.js': { src: `${DEVICON_BASE}/react/react-original.svg` },
  React: { src: `${DEVICON_BASE}/react/react-original.svg` },
  'Tailwind CSS': { src: `${DEVICON_BASE}/tailwindcss/tailwindcss-original.svg` },
  'Node.js': { src: `${DEVICON_BASE}/nodejs/nodejs-original.svg` },
  'Express.js': { src: `${DEVICON_BASE}/express/express-original.svg`, invertOnDark: true },
  MongoDB: { src: `${DEVICON_BASE}/mongodb/mongodb-original.svg` },
  MySQL: { src: `${DEVICON_BASE}/mysql/mysql-original.svg` },
  Mongoose: { src: `${DEVICON_BASE}/mongoose/mongoose-original.svg`, invertOnDark: true },
  Git: { src: `${DEVICON_BASE}/git/git-original.svg` },
  GitHub: { src: `${DEVICON_BASE}/github/github-original.svg`, invertOnDark: true },
  'Git & GitHub': { src: `${DEVICON_BASE}/git/git-original.svg` },
  'VS Code': { src: `${DEVICON_BASE}/vscode/vscode-original.svg` },
  Postman: { src: `${DEVICON_BASE}/postman/postman-original.svg` },
  Vercel: { src: `${DEVICON_BASE}/vercel/vercel-original.svg`, invertOnDark: true },
  Netlify: { src: `${DEVICON_BASE}/netlify/netlify-original.svg` },
  Pandas: { src: `${DEVICON_BASE}/pandas/pandas-original.svg`, invertOnDark: true },
  NumPy: { src: `${DEVICON_BASE}/numpy/numpy-original.svg` },
  Matplotlib: { src: `${DEVICON_BASE}/matplotlib/matplotlib-original.svg` },
};

export function TechIcon({ name }: { name: string }) {
  const spec = TECH_ICON_MAP[name];
  if (!spec) {
    return <Code2 className="w-4 h-4 text-[#00ff2b] shrink-0" />;
  }

  return (
    <img
      src={spec.src}
      alt={name}
      loading="lazy"
      className={`w-4 h-4 object-contain shrink-0 ${
        spec.invertOnDark ? 'brightness-0 invert' : ''
      }`}
    />
  );
}

