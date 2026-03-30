import React, { useState } from 'react';
import { useStore, type MenuItem } from '../../store/useStore';
import { X, Upload, Sparkles } from 'lucide-react';
import { motion } from 'framer-motion';

interface AddMenuItemFormProps {
  onClose: () => void;
  initialData?: MenuItem;
  isEdit?: boolean;
}

export function AddMenuItemForm({ onClose, initialData, isEdit }: AddMenuItemFormProps) {
  const addMenuItem = useStore((state) => state.addMenuItem);
  const updateMenuItem = useStore((state) => state.updateMenuItem);

  const [formData, setFormData] = useState({
    name: initialData?.name || '',
    description: initialData?.description || '',
    price: initialData?.price?.toString() || '',
    category: initialData?.category || 'Mains',
    imageUrl: initialData?.imageUrl || 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?q=80&w=600&auto=format&fit=crop',
    tags: initialData?.tags?.join(', ') || '',
    servings: initialData?.servings?.toString() || '',
    expiryType: initialData?.expiresAt ? 'custom' : 'none' as 'none' | 'tonight' | 'custom',
    customExpiry: initialData?.expiresAt ? new Date(initialData.expiresAt).toISOString().slice(0, 16) : '',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    let expiresAt: string | undefined = undefined;
    if (formData.expiryType === 'tonight') {
      const tonight = new Date();
      tonight.setHours(23, 59, 59, 999);
      expiresAt = tonight.toISOString();
    } else if (formData.expiryType === 'custom' && formData.customExpiry) {
      expiresAt = new Date(formData.customExpiry).toISOString();
    }

    const itemData = {
      name: formData.name,
      description: formData.description,
      price: parseFloat(formData.price),
      category: formData.category,
      imageUrl: formData.imageUrl,
      tags: formData.tags.split(',').map(tag => tag.trim()).filter(tag => tag !== ''),
      servings: formData.servings === '' ? undefined : parseInt(formData.servings),
      expiresAt,
    };

    if (isEdit && initialData) {
      updateMenuItem({ ...itemData, id: initialData.id });
    } else {
      addMenuItem(itemData);
    }
    onClose();
  };

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      className="bg-white dark:bg-neutral-900 rounded-3xl p-8 w-full max-w-lg shadow-2xl border border-border mt-20 md:mt-0 max-h-[90vh] overflow-y-auto no-scrollbar"
    >
      <div className="flex justify-between items-center mb-6">
        <div>
          <h2 className="text-2xl font-bold flex items-center gap-2">
            <Sparkles className="w-6 h-6 text-primary" />
            {isEdit ? 'Edit Menu Item' : 'New Menu Item'}
          </h2>
          <p className="text-sm text-muted-foreground mt-1">
            {isEdit ? 'Update your signature dish details' : 'Add a signature dish to your menu'}
          </p>
        </div>
        <button
          onClick={onClose}
          className="p-2 hover:bg-neutral-100 dark:hover:bg-neutral-800 rounded-full transition-colors"
        >
          <X className="w-6 h-6" />
        </button>
      </div>

      <form onSubmit={handleSubmit} className="space-y-4">
        {/* ... (rest of the form remains same, just updating the submit button) */}
        <div className="space-y-1">
          <label className="text-xs font-bold uppercase tracking-wider text-muted-foreground ml-1">Dish Name</label>
          <input
            required
            type="text"
            className="w-full px-4 py-3 rounded-xl bg-neutral-50 dark:bg-neutral-800 border border-border/50 focus:border-primary focus:ring-4 focus:ring-primary/5 transition-all outline-none"
            placeholder="e.g. Signature Lobster Bisque"
            value={formData.name}
            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
          />
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div className="space-y-1">
            <label className="text-xs font-bold uppercase tracking-wider text-muted-foreground ml-1">Price ($)</label>
            <input
              required
              type="number"
              step="0.01"
              className="w-full px-4 py-3 rounded-xl bg-neutral-50 dark:bg-neutral-800 border border-border/50 focus:border-primary focus:ring-4 focus:ring-primary/5 transition-all outline-none"
              placeholder="0.00"
              value={formData.price}
              onChange={(e) => setFormData({ ...formData, price: e.target.value })}
            />
          </div>
          <div className="space-y-1">
            <label className="text-xs font-bold uppercase tracking-wider text-muted-foreground ml-1">Servings</label>
            <input
              type="number"
              className="w-full px-4 py-3 rounded-xl bg-neutral-50 dark:bg-neutral-800 border border-border/50 focus:border-primary focus:ring-4 focus:ring-primary/5 transition-all outline-none"
              placeholder="Unlimited"
              value={formData.servings}
              onChange={(e) => setFormData({ ...formData, servings: e.target.value })}
            />
          </div>
        </div>

        <div className="space-y-1">
          <label className="text-xs font-bold uppercase tracking-wider text-muted-foreground ml-1">Expiry (Special Dish)</label>
          <div className="grid grid-cols-3 gap-2">
            {['none', 'tonight', 'custom'].map((type) => (
              <button
                key={type}
                type="button"
                onClick={() => setFormData({ ...formData, expiryType: type as any })}
                className={`py-2 rounded-lg text-[10px] font-bold uppercase border transition-all ${
                  formData.expiryType === type
                    ? 'bg-primary border-primary text-primary-foreground shadow-md'
                    : 'bg-neutral-50 dark:bg-neutral-800 border-border/50 text-muted-foreground hover:border-primary/50'
                }`}
              >
                {type === 'none' ? 'Permanent' : type === 'tonight' ? 'Tonight' : 'Custom'}
              </button>
            ))}
          </div>
          {formData.expiryType === 'custom' && (
            <input
              required
              type="datetime-local"
              className="w-full mt-2 px-4 py-3 rounded-xl bg-neutral-50 dark:bg-neutral-800 border border-border/50 focus:border-primary focus:ring-4 focus:ring-primary/5 transition-all outline-none text-xs"
              value={formData.customExpiry}
              onChange={(e) => setFormData({ ...formData, customExpiry: e.target.value })}
            />
          )}
        </div>

        <div className="space-y-1">
          <label className="text-xs font-bold uppercase tracking-wider text-muted-foreground ml-1">Category</label>
          <select
            className="w-full px-4 py-3 rounded-xl bg-neutral-50 dark:bg-neutral-800 border border-border/50 focus:border-primary focus:ring-4 focus:ring-primary/5 transition-all outline-none appearance-none"
            value={formData.category}
            onChange={(e) => setFormData({ ...formData, category: e.target.value })}
          >
            <option>Starters</option>
            <option>Mains</option>
            <option>Desserts</option>
            <option>Beverages</option>
          </select>
        </div>

        <div className="space-y-1">
          <label className="text-xs font-bold uppercase tracking-wider text-muted-foreground ml-1">Description</label>
          <textarea
            required
            className="w-full px-4 py-3 rounded-xl bg-neutral-50 dark:bg-neutral-800 border border-border/50 focus:border-primary focus:ring-4 focus:ring-primary/5 transition-all outline-none min-h-[60px] resize-none"
            placeholder="Describe the flavors..."
            value={formData.description}
            onChange={(e) => setFormData({ ...formData, description: e.target.value })}
          />
        </div>

        <div className="space-y-1">
          <label className="text-xs font-bold uppercase tracking-wider text-muted-foreground ml-1">Image URL</label>
          <input
            required
            type="url"
            className="w-full px-4 py-3 rounded-xl bg-neutral-50 dark:bg-neutral-800 border border-border/50 focus:border-primary focus:ring-4 focus:ring-primary/5 transition-all outline-none"
            placeholder="Unsplash URL"
            value={formData.imageUrl}
            onChange={(e) => setFormData({ ...formData, imageUrl: e.target.value })}
          />
        </div>

        <div className="space-y-1">
          <label className="text-xs font-bold uppercase tracking-wider text-muted-foreground ml-1">Tags (optional)</label>
          <input
            type="text"
            className="w-full px-4 py-3 rounded-xl bg-neutral-50 dark:bg-neutral-800 border border-border/50 focus:border-primary focus:ring-4 focus:ring-primary/5 transition-all outline-none"
            placeholder="Vegetarian, Spicy..."
            value={formData.tags}
            onChange={(e) => setFormData({ ...formData, tags: e.target.value })}
          />
        </div>

        <button
          type="submit"
          className="w-full py-4 rounded-xl bg-primary text-primary-foreground font-bold shadow-lg shadow-primary/20 hover:bg-primary/90 transition-all active:scale-[0.98] flex items-center justify-center gap-2 mt-2"
        >
          {isEdit ? <Upload className="w-5 h-5" /> : <Upload className="w-5 h-5" />}
          {isEdit ? 'Update Menu Item' : 'Publish to Menu'}
        </button>
      </form>
    </motion.div>
  );
}


