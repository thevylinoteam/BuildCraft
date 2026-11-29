import { createRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import './index.css';

async function boot() {
  const root = createRoot(document.getElementById('root'));
  if (import.meta.env.VITE_BUILDCRAFT_DEMO !== 'false') {
    const { default: Showcase } = await import('./showcase/Showcase.jsx');
    root.render(<BrowserRouter><Showcase /></BrowserRouter>);
  } else {
    const [{default: App},{store},{Provider}] = await Promise.all([import('./App.jsx'),import('./store/store.js'),import('react-redux')]);
    root.render(<BrowserRouter><Provider store={store}><App /></Provider></BrowserRouter>);
  }
}
boot().catch(error=>{console.error(error);document.getElementById('root').textContent='Unable to load the application. Please reload.';});
