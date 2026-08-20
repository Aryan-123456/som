import React from 'react';
import { Category } from '../../types';
import { ChevronDown } from 'lucide-react';

interface FilterSidebarProps {
  selectedCategories: Category[];
  selectedMaterials: string[];
  priceRange: [number, number];
  onCategoryChange: (categories: Category[]) => void;
  onMaterialChange: (materials: string[]) => void;
  onPriceChange: (range: [number, number]) => void;
  onClear: () => void;
}

const categories: { value: Category; label: string }[] = [
  { value: 'rings', label: 'Rings' },
  { value: 'necklaces', label: 'Necklaces' },
  { value: 'bracelets', label: 'Bracelets' },
  { value: 'earrings', label: 'Earrings' },
  { value: 'watches', label: 'Watches' },
];

const materials = [
  '18K White Gold',
  '18K Yellow Gold',
  '14K Rose Gold',
  'Platinum',
  'Rose Gold',
];

const FilterSidebar: React.FC<FilterSidebarProps> = ({
  selectedCategories,
  selectedMaterials,
  priceRange,
  onCategoryChange,
  onMaterialChange,
  onPriceChange,
  onClear,
}) => {
  const toggleCategory = (cat: Category) => {
    if (selectedCategories.includes(cat)) {
      onCategoryChange(selectedCategories.filter((c) => c !== cat));
    } else {
      onCategoryChange([...selectedCategories, cat]);
    }
  };

  const toggleMaterial = (mat: string) => {
    if (selectedMaterials.includes(mat)) {
      onMaterialChange(selectedMaterials.filter((m) => m !== mat));
    } else {
      onMaterialChange([...selectedMaterials, mat]);
    }
  };

  const hasFilters = selectedCategories.length > 0 || selectedMaterials.length > 0 || priceRange[0] > 0 || priceRange[1] < 15000;

  return (
    <aside className="space-y-8">
      <div className="flex items-center justify-between">
        <h3 className="font-heading text-h4 font-semibold text-rich-black">Filters</h3>
        {hasFilters && (
          <button
            onClick={onClear}
            className="text-caption font-body text-gold hover:text-gold-dark transition-colors"
          >
            Clear All
          </button>
        )}
      </div>

      {/* Category filter */}
      <div>
        <details open className="group">
          <summary className="flex items-center justify-between cursor-pointer pb-3 border-b border-warm-border mb-4">
            <span className="font-body font-semibold text-sm text-rich-black uppercase tracking-wide">
              Category
            </span>
            <ChevronDown size={16} className="text-rich-black/40 transition-transform group-open:rotate-180" />
          </summary>
          <div className="space-y-3">
            {categories.map((cat) => (
              <label key={cat.value} className="flex items-center gap-3 cursor-pointer group/item">
                <input
                  type="checkbox"
                  checked={selectedCategories.includes(cat.value)}
                  onChange={() => toggleCategory(cat.value)}
                  className="w-4 h-4 rounded border-warm-border text-gold focus:ring-gold/30 cursor-pointer"
                />
                <span className="font-body text-sm text-rich-black/70 group-hover/item:text-rich-black transition-colors">
                  {cat.label}
                </span>
              </label>
            ))}
          </div>
        </details>
      </div>

      {/* Price filter */}
      <div>
        <details open className="group">
          <summary className="flex items-center justify-between cursor-pointer pb-3 border-b border-warm-border mb-4">
            <span className="font-body font-semibold text-sm text-rich-black uppercase tracking-wide">
              Price Range
            </span>
            <ChevronDown size={16} className="text-rich-black/40 transition-transform group-open:rotate-180" />
          </summary>
          <div className="space-y-4">
            <input
              type="range"
              min={0}
              max={15000}
              step={500}
              value={priceRange[1]}
              onChange={(e) => onPriceChange([priceRange[0], parseInt(e.target.value)])}
              className="w-full accent-gold"
            />
            <div className="flex items-center justify-between text-caption text-rich-black/60 font-body">
              <span>${priceRange[0].toLocaleString()}</span>
              <span>${priceRange[1].toLocaleString()}</span>
            </div>
          </div>
        </details>
      </div>

      {/* Material filter */}
      <div>
        <details open className="group">
          <summary className="flex items-center justify-between cursor-pointer pb-3 border-b border-warm-border mb-4">
            <span className="font-body font-semibold text-sm text-rich-black uppercase tracking-wide">
              Material
            </span>
            <ChevronDown size={16} className="text-rich-black/40 transition-transform group-open:rotate-180" />
          </summary>
          <div className="space-y-3">
            {materials.map((mat) => (
              <label key={mat} className="flex items-center gap-3 cursor-pointer group/item">
                <input
                  type="checkbox"
                  checked={selectedMaterials.includes(mat)}
                  onChange={() => toggleMaterial(mat)}
                  className="w-4 h-4 rounded border-warm-border text-gold focus:ring-gold/30 cursor-pointer"
                />
                <span className="font-body text-sm text-rich-black/70 group-hover/item:text-rich-black transition-colors">
                  {mat}
                </span>
              </label>
            ))}
          </div>
        </details>
      </div>
    </aside>
  );
};

export default FilterSidebar;
