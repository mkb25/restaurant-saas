import { motion } from 'framer-motion';
import { Plus } from 'lucide-react';
import type { MenuItem } from '../../data/mockData';
import { useStore } from '../../store/useStore';

export function InfiniteMenu() {
  const allMenuItems = useStore((state) => state.menuItems);
  const addToCart = useStore((state) => state.addToCart);

  // Filter out items with 0 servings or expired.
  const menuItems = allMenuItems.filter((item) => {
    // 1. Check servings
    if (item.servings !== undefined && item.servings <= 0) return false;
    
    // 2. Check expiry
    if (item.expiresAt && new Date(item.expiresAt) < new Date()) return false;

    return true;
  });

  return (
    <div className="w-full h-full py-8">
      <div className="px-6 mb-6">
        <h2 className="text-3xl font-bold tracking-tight text-foreground">
          Discover
        </h2>
        <p className="text-muted-foreground mt-1">
          Explore our exquisite menu
        </p>
      </div>

      <div className="px-4 grid grid-cols-2 gap-4 pb-8">
        {menuItems.map((item, index) => (
          <motion.div
            key={item.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: index * 0.08 }}
          >
            <MenuCard item={item} onAdd={() => addToCart(item)} />
          </motion.div>
        ))}
      </div>
    </div>
  );
}


function MenuCard({ item, onAdd }: { item: MenuItem; onAdd: () => void }) {
  return (
    <div className="w-full bg-white dark:bg-neutral-900 rounded-3xl overflow-hidden shadow-lg border border-black/5 dark:border-white/5 flex flex-col group transition-shadow hover:shadow-2xl">

      {/* Image */}
      <div className="relative w-full aspect-square overflow-hidden bg-neutral-100 dark:bg-neutral-800">
        <img
          src={item.imageUrl}
          alt={item.name}
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
        />

        {/* Bottom gradient for overlays */}
        <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-black/60 to-transparent pointer-events-none" />

        {/* Category badge (top-left) */}
        <span className="absolute top-4 left-4 px-3 py-1 bg-black/50 backdrop-blur-md rounded-full text-xs font-semibold text-white uppercase tracking-wide z-10">
          {item.category}
        </span>

        {/* Tags (top-right) */}
        {item.tags && item.tags.length > 0 && (
          <div className="absolute top-4 right-4 flex flex-col gap-1.5 items-end z-10">
            {item.tags.map((tag) => (
              <span
                key={tag}
                className="px-2.5 py-1 bg-primary/90 backdrop-blur-md rounded-full text-xs font-semibold text-primary-foreground"
              >
                {tag}
              </span>
            ))}
          </div>
        )}

        {/* Price pill pinned over image bottom-right */}
        <div className="absolute bottom-4 right-4 bg-white dark:bg-neutral-900 px-4 py-2 rounded-full shadow-xl z-10">
          <span className="text-base font-bold text-primary">${item.price.toFixed(2)}</span>
        </div>
      </div>

      {/* Text + CTA */}
      <div className="p-4 flex flex-col gap-3">
        <div>
          <h3 className="text-sm font-bold text-foreground leading-tight mb-1 line-clamp-2">{item.name}</h3>
          <p className="text-xs text-muted-foreground leading-relaxed line-clamp-2 hidden sm:block">{item.description}</p>
        </div>

        <button
          onClick={onAdd}
          className="w-full py-3 rounded-xl bg-primary text-primary-foreground text-sm font-semibold flex items-center justify-center gap-1.5 transition-all active:scale-[0.98] hover:bg-primary/90 shadow-md shadow-primary/20"
        >
          <Plus className="w-4 h-4" />
          Add to Order
        </button>
      </div>
    </div>
  );
}
