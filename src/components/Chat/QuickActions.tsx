import React from 'react';
import { useTranslation } from '../../hooks/useTranslation';

interface QuickActionsProps {
  onActionClick: (action: string) => void;
}

export const QuickActions: React.FC<QuickActionsProps> = ({ onActionClick }) => {
  const { t } = useTranslation();

  const actions = [
    { key: 'write_first_draft', label: t('write_first_draft'), icon: '✏️' },
    { key: 'get_advice', label: t('get_advice'), icon: '💡' },
    { key: 'learn_something_new', label: t('learn_something_new'), icon: '📚' },
    { key: 'create_image', label: t('create_image'), icon: '🎨' },
    { key: 'make_plan', label: t('make_plan'), icon: '📋' },
    { key: 'brainstorm_ideas', label: t('brainstorm_ideas'), icon: '💭' },
    { key: 'practice_language', label: t('practice_language'), icon: '🗣️' },
    { key: 'take_quiz', label: t('take_quiz'), icon: '📝' }
  ];

  return (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-8">
      {actions.map((action) => (
        <button
          key={action.key}
          onClick={() => onActionClick(action.key)}
          className="flex flex-col items-center p-4 bg-white border border-gray-200 rounded-lg hover:bg-gray-50 hover:border-gray-300 transition-colors group"
        >
          <span className="text-2xl mb-2 group-hover:scale-110 transition-transform">
            {action.icon}
          </span>
          <span className="text-sm font-medium text-gray-700 text-center">
            {action.label}
          </span>
        </button>
      ))}
    </div>
  );
};