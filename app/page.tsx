import { Hero } from './components/Hero';
import { Features } from './components/Features';
import { CreateIdentity } from './components/CreateIdentity';
import { Header } from './components/Header';

export default function Home() {
  return (
    <main className="min-h-screen bg-bg">
      <Header />
      <Hero />
      <CreateIdentity />
      <Features />
    </main>
  );
}
