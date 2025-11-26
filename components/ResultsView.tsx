import React from 'react';
import { ProductData } from '../types';
import { PriceChart } from './PriceChart';
import { RecommendationCard } from './RecommendationCard';
import { RegionalChart } from './RegionalChart';
import { ExternalLink, Star, ArrowRight } from 'lucide-react';

interface ResultsViewProps {
  data: ProductData;
  onSearch: (query: string) => void;
}

export const ResultsView: React.FC<ResultsViewProps> = ({ data, onSearch }) => {
  return (
    <div className="max-w-6xl mx-auto space-y-8 animate-fade-in pb-12">
      
      {/* Header Section */}
      <div className="bg-white rounded-3xl p-6 md:p-8 shadow-sm border border-gray-100 flex flex-col md:flex-row gap-8 items-start">
        <div className="w-full md:w-1/3 aspect-square bg-gray-50 rounded-2xl overflow-hidden flex items-center justify-center relative">
          <img 
            src={data.imageUrl} 
            alt={data.name} 
            className="w-full h-full object-cover mix-blend-multiply opacity-90 hover:opacity-100 transition-opacity"
          />
          <div className="absolute bottom-4 right-4 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-lg text-xs font-medium text-gray-600 shadow-sm">
            {data.category}
          </div>
        </div>
        
        <div className="flex-1 w-full">
          <div className="flex justify-between items-start mb-2">
            <h1 className="text-3xl font-bold text-gray-900 leading-tight">{data.name}</h1>
          </div>

          {/* Rating Badge */}
          <div className="flex items-center gap-2 mb-4">
            <div className="flex text-yellow-400">
               {[...Array(5)].map((_, i) => (
                 <Star 
                    key={i} 
                    className={`h-4 w-4 ${i < Math.round(data.rating) ? 'fill-current' : 'text-gray-300'}`} 
                 />
               ))}
            </div>
            <span className="text-sm font-semibold text-gray-900">{data.rating.toFixed(1)}</span>
            <span className="text-sm text-gray-500">({data.reviewCount.toLocaleString()} reviews)</span>
          </div>

          <p className="text-gray-600 mb-6 leading-relaxed">{data.description}</p>
          
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
             <div className="bg-gray-50 rounded-2xl p-5">
                <p className="text-sm text-gray-500 mb-1">Best Current Price</p>
                <div className="flex items-baseline gap-1">
                    <span className="text-3xl font-bold text-gray-900">{data.currency}{data.currentBestPrice.toLocaleString('en-IN')}</span>
                </div>
             </div>
             
             {/* Recommendation Widget */}
             <div className="h-full">
                <RecommendationCard product={data} />
             </div>
          </div>
        </div>
      </div>

      {/* Analytics Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Main Chart Column */}
        <div className="lg:col-span-2 space-y-8">
            
            {/* Price Trend Chart */}
            <div className="bg-white rounded-3xl p-6 md:p-8 shadow-sm border border-gray-100">
              <div className="flex items-center justify-between mb-8">
                <h2 className="text-xl font-bold text-gray-900">Price Trend History</h2>
                <select className="bg-gray-50 border-none text-sm font-medium text-gray-600 rounded-lg px-3 py-1 cursor-pointer hover:bg-gray-100">
                    <option>Last 30 Days</option>
                </select>
              </div>
              <PriceChart data={data.priceHistory} currency={data.currency} />
            </div>

            {/* Regional Analysis Chart */}
            <div className="bg-white rounded-3xl p-6 md:p-8 shadow-sm border border-gray-100">
               <h2 className="text-xl font-bold text-gray-900 mb-2">Regional Market Analysis</h2>
               <p className="text-sm text-gray-500 mb-6">Compare sales volume ("Products Bought") and user ratings across key regions.</p>
               <RegionalChart data={data.regionalStats} />
            </div>

        </div>

        {/* Offers Column */}
        <div className="bg-white rounded-3xl p-6 md:p-8 shadow-sm border border-gray-100 flex flex-col h-fit">
            <h2 className="text-xl font-bold text-gray-900 mb-6">Top Retailers</h2>
            <div className="flex flex-col gap-4">
                {data.offers.map((offer, idx) => (
                    <div key={idx} className="group flex items-center justify-between p-4 rounded-xl border border-gray-100 hover:border-indigo-100 hover:bg-indigo-50/30 transition-all">
                        <div>
                            <p className="font-semibold text-gray-900">{offer.name}</p>
                            <p className="text-xs text-gray-500">{offer.shipping}</p>
                        </div>
                        <div className="text-right">
                             <p className="font-bold text-indigo-600">{data.currency}{offer.price.toLocaleString('en-IN')}</p>
                             <a href={offer.url} onClick={(e) => e.preventDefault()} className="text-xs text-indigo-600 font-medium hover:underline flex items-center justify-end gap-0.5 mt-1">
                                Visit <ExternalLink className="h-3 w-3" />
                             </a>
                        </div>
                    </div>
                ))}
            </div>
            
            <div className="mt-8 pt-6 border-t border-gray-100">
                <h3 className="text-sm font-semibold text-gray-900 mb-4">Compare Alternatives</h3>
                <div className="space-y-3">
                    {data.alternatives.map((alt, idx) => (
                        <button 
                            key={idx} 
                            onClick={() => onSearch(alt.name)}
                            className="w-full group flex items-center justify-between p-3 rounded-xl border border-transparent hover:border-indigo-100 hover:bg-indigo-50 hover:shadow-sm transition-all cursor-pointer text-left"
                        >
                            <div className="flex flex-col flex-1 min-w-0 pr-4">
                                <span className="text-gray-700 font-medium group-hover:text-indigo-700 transition-colors truncate">{alt.name}</span>
                                <span className="text-xs text-gray-500 truncate opacity-0 group-hover:opacity-100 transition-opacity flex items-center gap-1">
                                    Analyze <ArrowRight className="h-3 w-3" />
                                </span>
                            </div>
                            <span className="font-bold text-gray-900 text-sm whitespace-nowrap">{data.currency}{alt.price.toLocaleString('en-IN')}</span>
                        </button>
                    ))}
                </div>
            </div>
        </div>
      </div>
    </div>
  );
};