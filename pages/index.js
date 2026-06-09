import Head from 'next/head';

export default function Home() {
  return (
    <div className="min-h-screen bg-gray-100">
      <Head>
        <title>RFME-AI</title>
      </Head>
      <main className="flex items-center justify-center h-screen">
        <h1 className="text-4xl font-bold text-amber-600">Welcome to RFME-AI</h1>
      </main>
    </div>
  );
}