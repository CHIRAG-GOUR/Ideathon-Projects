import React, { useState } from 'react';
import { X, CheckCircle2, HelpCircle, ArrowRight, Award, Sparkles, BookOpen } from 'lucide-react';
import { Lesson } from '../../types';
import { usePocketGrowStore } from '../../store/usePocketGrowStore';
import { GrowingPlantJar, FriendlyPiggyBank, BudgetPieAllocation, BankBuildingSvg } from '../common/SvgIllustrations';

interface LessonModalProps {
  lesson: Lesson;
  onClose: () => void;
}

export const LessonModal: React.FC<LessonModalProps> = ({ lesson, onClose }) => {
  const { completedLessonIds, completeLesson } = usePocketGrowStore();
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [hasAnswered, setHasAnswered] = useState(false);

  const isCompleted = completedLessonIds.includes(lesson.id);

  const handleSelectOption = (idx: number) => {
    if (hasAnswered) return;
    setSelectedOption(idx);
    setHasAnswered(true);
    if (idx === lesson.quiz.correct_index) {
      completeLesson(lesson.id);
    }
  };

  const isCorrect = selectedOption === lesson.quiz.correct_index;

  const renderIllustration = () => {
    switch (lesson.illustration_type) {
      case 'jar':
        return <GrowingPlantJar size={180} className="mx-auto" />;
      case 'piggy':
        return <FriendlyPiggyBank size={160} className="mx-auto" />;
      case 'budget':
        return <BudgetPieAllocation size={160} className="mx-auto" />;
      default:
        return <BankBuildingSvg size={160} className="mx-auto" />;
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/50 backdrop-blur-xs animate-in fade-in duration-200">
      <div className="w-full max-w-2xl bg-white rounded-4xl p-6 sm:p-8 shadow-2xl border border-border-base max-h-[92vh] overflow-y-auto space-y-6">
        {/* Top Header */}
        <div className="flex items-start justify-between gap-4 pb-3 border-b border-border-base">
          <div>
            <div className="flex items-center gap-2">
              <span className="chip-tag bg-lavender text-purple-dark text-[10px] font-black uppercase">
                {lesson.category}
              </span>
              <span className="text-[11px] font-bold text-text-muted">
                {lesson.reading_time} read
              </span>
            </div>
            <h2 className="text-xl sm:text-2xl font-black text-text-main mt-1 font-display">
              {lesson.title}
            </h2>
          </div>

          <button
            onClick={onClose}
            className="p-1.5 rounded-xl text-text-muted hover:text-text-main hover:bg-cream-dark transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Lesson Content & Illustration */}
        <div className="grid grid-cols-1 sm:grid-cols-12 gap-6 items-center">
          <div className="sm:col-span-8 space-y-3">
            <p className="text-sm font-medium text-text-main leading-relaxed">
              {lesson.description}
            </p>

            {/* Practical Rupee Example */}
            <div className="p-3.5 rounded-2xl bg-mint/50 border border-mint-border space-y-1">
              <div className="flex items-center gap-1.5 text-xs font-black text-forest">
                <Sparkles className="w-3.5 h-3.5 text-yellow-dark" />
                <span>Real Rupee Example:</span>
              </div>
              <p className="text-xs font-semibold text-text-main">
                {lesson.rupee_example}
              </p>
            </div>
          </div>

          <div className="sm:col-span-4 flex justify-center p-2 rounded-2xl bg-cream-light border border-border-base">
            {renderIllustration()}
          </div>
        </div>

        {/* Key Takeaways */}
        <div className="space-y-2">
          <h4 className="text-xs font-black uppercase tracking-wider text-text-main">
            Key Money Lessons to Remember:
          </h4>
          <ul className="space-y-1.5 text-xs text-text-muted font-medium">
            {lesson.key_takeaways.map((point, i) => (
              <li key={i} className="flex items-start gap-2">
                <span className="text-forest font-black">✓</span>
                <span>{point}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Interactive Quick Quiz */}
        <div className="p-4 sm:p-5 rounded-3xl bg-cream-light border border-border-base space-y-3">
          <div className="flex items-center gap-2 text-xs font-black text-purple-dark">
            <HelpCircle className="w-4 h-4 text-purple" />
            <span>Interactive Comprehension Quiz</span>
          </div>

          <p className="text-sm font-black text-text-main">
            {lesson.quiz.question}
          </p>

          <div className="space-y-2">
            {lesson.quiz.options.map((opt, idx) => {
              let btnClass = "bg-white border-border-base text-text-main hover:bg-cream-dark";
              if (hasAnswered) {
                if (idx === lesson.quiz.correct_index) {
                  btnClass = "bg-mint border-forest text-forest font-black";
                } else if (idx === selectedOption) {
                  btnClass = "bg-red-50 border-red-300 text-status-error font-bold";
                }
              }

              return (
                <button
                  key={idx}
                  onClick={() => handleSelectOption(idx)}
                  disabled={hasAnswered}
                  className={`w-full p-3 rounded-xl border text-left text-xs transition-all cursor-pointer flex items-center justify-between ${btnClass}`}
                >
                  <span>{opt}</span>
                  {hasAnswered && idx === lesson.quiz.correct_index && (
                    <CheckCircle2 className="w-4 h-4 text-forest flex-shrink-0" />
                  )}
                </button>
              );
            })}
          </div>

          {/* Feedback & Explanation */}
          {hasAnswered && (
            <div className={`p-3 rounded-2xl text-xs font-medium border ${
              isCorrect ? 'bg-mint/40 border-mint-border text-forest' : 'bg-red-50 border-red-200 text-status-error'
            }`}>
              <p className="font-black mb-0.5">
                {isCorrect ? '🎉 Correct Answer!' : '💡 Not quite! Here is the explanation:'}
              </p>
              <p>{lesson.quiz.explanation}</p>
            </div>
          )}
        </div>

        {/* Modal Actions */}
        <div className="flex items-center justify-between pt-2 border-t border-border-base">
          {isCompleted ? (
            <span className="chip-tag bg-mint text-forest border border-mint-border font-black text-xs">
              <CheckCircle2 className="w-4 h-4" />
              <span>Lesson Completed & Badge Awarded!</span>
            </span>
          ) : (
            <button
              onClick={() => completeLesson(lesson.id)}
              className="btn-forest text-xs py-2 px-4"
            >
              <CheckCircle2 className="w-4 h-4" />
              <span>Mark Lesson Complete</span>
            </button>
          )}

          <button
            onClick={onClose}
            className="btn-outline text-xs py-2 px-4"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
};
