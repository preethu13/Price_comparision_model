import React from 'react';
import { TrendingDown, TrendingUp, Minus, AlertCircle } from 'lucide-react';
import { ProductData } from '../types';

interface RecommendationCardProps {
  product: ProductData;
}

export const RecommendationCard: React.FC<RecommendationCardProps> = ({ product }) => {
  const getRecStyles = (rec: string) => {
    switch (rec) {
      case 'BUY_NOW':
        return {
          bg: 'bg-green-50',
          border: 'border-green-100',
          text: 'text-green-800',
          icon: <TrendingDown className="h-6 w-6 text-green-600" />,
          label: 'Great Price',
          accent: 'bg-green-500'
        };
      case 'WAIT':
        return {
          bg: 'bg-red-50',
          border: 'border-red-100',
          text: 'text-red-800',
          icon: <TrendingUp className="h-6 w-6 text-red-600" />,
          label: 'Price High',
          accent: 'bg-red-500'
        };
      default:
        return {
          bg: 'bg-yellow-50',
          border: 'border-yellow-100',
          text: 'text-yellow-800',
          icon: <Minus className="h-6 w-6 text-yellow-600" />,
          label: 'Stable',
          accent: 'bg-yellow-500'
        };
    }
  };

  const styles = getRecStyles(product.recommendation);

  return (
    <div className={`rounded-2xl border ${styles.border} ${styles.bg} p-6 h-full flex flex-col`}>
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-sm font-semibold uppercase tracking-wider text-gray-500">AI Verdict</h3>
        <div className={`px-3 py-1 rounded-full text-xs font-bold text-white ${styles.accent}`}>
           {product.confidenceScore}% Confidence
        </div>
      </div>

      <div className="flex items-center gap-3 mb-4">
        <div className="p-3 bg-white rounded-xl shadow-sm border border-gray-100">
            {styles.icon}
        </div>
        <div>
            <h2 className={`text-2xl font-bold ${styles.text}`}>
                {product.recommendation.replace('_', ' ')}
            </h2>
            <p className="text-sm font-medium text-gray-600">{styles.label}</p>
        </div>
      </div>

      <p className="text-gray-700 text-sm leading-relaxed flex-grow">
        {product.recommendationReason}
      </p>

      <div className="mt-6 pt-4 border-t border-gray-200/50 flex items-start gap-2 text-xs text-gray-500">
        <AlertCircle className="h-4 w-4 shrink-0" />
        <p>Based on 30-day historical data analysis and current market trends.</p>
      </div>
    </div>
  );
};