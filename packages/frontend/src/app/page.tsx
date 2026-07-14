// packages/frontend/src/app/page.tsx
import TestLauncher from './components/TestLauncher';

export default function Home() {
  return (
    <main style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: '100vh' }}>
      <TestLauncher />
    </main>
  );
}