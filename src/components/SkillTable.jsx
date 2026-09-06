// src/components/SkillTable.jsx
import SkillTag from './SkillTag';
import { skillCategories } from '../data/skills';

export default function SkillTable({ preview = false }) {
  const categories = preview ? skillCategories.slice(0, 3) : skillCategories;

  return (
    <div className="overflow-x-auto scrollbar-hide">
      <div
        className={`grid gap-px border border-border/60 rounded-xl overflow-hidden min-w-[600px] ${
          preview
            ? 'grid-cols-3'
            : 'grid-cols-2 md:grid-cols-3 lg:grid-cols-5'
        }`}
      >
        {categories.map((cat) => (
          <div key={cat.label} className="bg-card p-4">
            {/* Category Header */}
            <div className="flex items-center gap-2 mb-3 pb-2 border-b border-border/40">
              <span className="text-base">{cat.icon}</span>
              <span className="text-text text-xs font-bold tracking-wide">{cat.label}</span>
            </div>

            {/* Tags */}
            <div className="flex flex-wrap gap-1.5">
              {cat.skills.map((skill) => (
                <SkillTag key={skill} skill={skill} />
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
