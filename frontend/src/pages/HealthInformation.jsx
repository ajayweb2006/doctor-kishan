import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { healthService } from '../services/healthService';
import { useLanguage } from '../hooks/useLanguage';
import { HealthArticleCard } from '../components/HealthArticleCard';
import { LoadingSpinner } from '../components/LoadingSpinner';
import { ErrorMessage } from '../components/ErrorMessage';
import { Input } from '../components/Input';
import { BookOpen, Search, Filter } from 'lucide-react';

export const HealthInformation = () => {
  const { t } = useLanguage();
  const navigate = useNavigate();

  const [articles, setArticles] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const [selectedCategory, setSelectedCategory] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');

  const categories = [
    { value: 'all', label: 'All Articles' },
    { value: 'fever', label: '🌡️ Fever & Infections' },
    { value: 'maternal_health', label: '🤰 Maternal & Pregnancy Care' },
    { value: 'child_health', label: '👶 Child & Infant Care' },
    { value: 'first_aid', label: '🩹 First Aid & Bites' },
    { value: 'nutrition', label: '🌾 Rural Nutrition' },
    { value: 'hygiene', label: '🧼 Sanitation & Hygiene' },
    { value: 'diabetes', label: '🩸 Diabetes & BP Care' },
  ];

  const fetchArticles = async () => {
    setLoading(true);
    setError(null);
    try {
      const params = {};
      if (selectedCategory !== 'all') params.category = selectedCategory;
      if (searchQuery) params.search = searchQuery;
      const data = await healthService.getArticles(params);
      setArticles(data);
    } catch (err) {
      setError("Unable to load health articles. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchArticles();
  }, [selectedCategory]);

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    fetchArticles();
  };

  return (
    <div className="space-y-8 animate-fade-in">
      
      {/* Header Banner */}
      <section className="bg-white rounded-3xl border border-slate-200 p-8 shadow-sm space-y-6">
        <div className="flex items-center gap-3">
          <div className="w-14 h-14 rounded-2xl bg-teal-100 text-teal-800 flex items-center justify-center text-3xl font-bold">
            📖
          </div>
          <div>
            <h1 className="text-3xl font-black text-slate-900">{t('health_info')}</h1>
            <p className="text-slate-600 font-medium text-base">
              Simple, clear health guides written in easy language for rural families.
            </p>
          </div>
        </div>

        {/* Search Input */}
        <form onSubmit={handleSearchSubmit} className="flex gap-3">
          <div className="flex-1">
            <Input
              placeholder="Search health topics e.g. Fever, Pregnancy, Snake bite, ORS..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              icon={Search}
            />
          </div>
          <button
            type="submit"
            className="touch-target px-6 py-3 bg-teal-600 hover:bg-teal-700 text-white font-bold rounded-2xl text-base shadow-sm"
          >
            Search
          </button>
        </form>

        {/* Category Pills */}
        <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-none">
          {categories.map((cat) => (
            <button
              key={cat.value}
              onClick={() => setSelectedCategory(cat.value)}
              className={`px-4 py-2.5 rounded-2xl font-bold text-sm whitespace-nowrap transition-colors cursor-pointer ${
                selectedCategory === cat.value
                  ? 'bg-teal-600 text-white shadow-sm'
                  : 'bg-slate-100 hover:bg-slate-200 text-slate-700'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>
      </section>

      {/* Articles Grid */}
      <section className="space-y-4">
        {loading ? (
          <LoadingSpinner message="Loading rural health articles..." />
        ) : error ? (
          <ErrorMessage message={error} onRetry={fetchArticles} />
        ) : articles.length === 0 ? (
          <p className="text-center text-slate-500 font-medium py-12">No health articles found matching your query.</p>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {articles.map((art) => (
              <HealthArticleCard
                key={art.id}
                article={art}
                onClick={() => navigate(`/health-information/${art.id}`)}
              />
            ))}
          </div>
        )}
      </section>

    </div>
  );
};
