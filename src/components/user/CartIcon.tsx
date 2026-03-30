import { ShoppingBag } from 'lucide-react';
import { useStore } from '../../store/useStore';
import { motion, AnimatePresence } from 'framer-motion';

export function CartIcon({ onClick }: { onClick: () => void }) {
  const cart = useStore((state) => state.cart);
  const itemCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <button
      onClick={onClick}
      className="relative p-3 bg-white dark:bg-neutral-800 rounded-full shadow-lg border border-border/50 hover:bg-neutral-50 dark:hover:bg-neutral-700 transition-colors"
    >
      <ShoppingBag className="w-6 h-6 text-foreground" />
      <AnimatePresence>
        {itemCount > 0 && (
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            exit={{ scale: 0 }}
            className="absolute -top-1 -right-1 min-w-[20px] h-5 px-1 bg-primary text-primary-foreground text-xs font-bold rounded-full flex items-center justify-center"
          >
            {itemCount}
          </motion.div>
        )}
      </AnimatePresence>
    </button>
  );
}
