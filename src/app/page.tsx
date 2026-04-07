import Link from 'next/link';

export default function Home() {
  return (
    <main style={{ padding: '2rem' }}>
      <h1>Orderly</h1>
      <p>SaaS de pedidos e entregas — estrutura base.</p>
      <nav>
        <Link href="/orders">Pedidos</Link>
      </nav>
    </main>
  );
}
