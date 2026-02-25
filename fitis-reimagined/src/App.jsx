import React, { useState, useEffect } from 'react';
import Layout from './components/Layout';
import HomePage from './components/HomePage';
import ChapterPage from './components/ChapterPage';
import { CHAPTERS_DATA } from './data';

function App() {
  const [currentPage, setCurrentPage] = useState('home');

  useEffect(() => {
    // Reset scroll with Lenis or native
    window.scrollTo(0, 0);
  }, [currentPage]);

  const renderContent = () => {
    if (CHAPTERS_DATA[currentPage]) return <ChapterPage data={CHAPTERS_DATA[currentPage]} />;
    return <HomePage onNavigate={setCurrentPage} />;
  };

  return (
    <Layout onNavigate={setCurrentPage} currentPage={currentPage}>
      {renderContent()}
    </Layout>
  );
}

export default App;
