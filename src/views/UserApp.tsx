import { useState } from 'react';
import { InfiniteMenu } from '../components/user/InfiniteMenu';
import { CartIcon } from '../components/user/CartIcon';
import { CartAndCheckout } from '../components/user/CartAndCheckout';
import { AnimatePresence } from 'framer-motion';
import { Sun, Moon } from 'lucide-react';

interface UserAppProps {
  isDark: boolean;
  onToggleDark: () => void;
}

export function UserApp({ isDark, onToggleDark }: UserAppProps) {
  const [checkoutState, setCheckoutState] = useState<{
    isOpen: boolean;
    step: 'cart' | 'reservation';
  }>({ isOpen: false, step: 'cart' });

  return (
    <div className="relative min-h-screen pb-24 bg-background max-w-md mx-auto md:max-w-2xl lg:max-w-4xl shadow-2xl border-x border-border/20">
      {/* Header */}
      <header className="sticky top-0 z-40 bg-background/80 backdrop-blur-xl border-b border-border/50 px-6 py-4 flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-black tracking-tighter">Étoile</h1>
          <p className="text-xs text-muted-foreground uppercase tracking-widest font-medium">
            Fine Dining
          </p>
        </div>
        <div className="flex items-center gap-2">
          {/* Dark mode toggle */}
          <button
            onClick={onToggleDark}
            className="p-2.5 rounded-full bg-neutral-100 hover:bg-neutral-200 dark:bg-neutral-800 dark:hover:bg-neutral-700 transition-colors"
            title={isDark ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
          >
            {isDark ? <Sun className="w-5 h-5 text-amber-500" /> : <Moon className="w-5 h-5 text-neutral-600" />}
          </button>

          <button
            onClick={() => setCheckoutState({ isOpen: true, step: 'reservation' })}
            className="px-4 py-2 text-sm font-semibold bg-neutral-100 hover:bg-neutral-200 dark:bg-neutral-800 dark:hover:bg-neutral-700 rounded-full transition-colors"
          >
            Reserve Table
          </button>
          <CartIcon onClick={() => setCheckoutState({ isOpen: true, step: 'cart' })} />
        </div>
      </header>

      {/* Main Content */}
      <main>
        <InfiniteMenu />
      </main>

      {/* Floating Action / Modals */}
      <AnimatePresence>
        {checkoutState.isOpen && (
          <CartAndCheckout
            initialStep={checkoutState.step}
            onClose={() => setCheckoutState((s) => ({ ...s, isOpen: false }))}
          />
        )}
      </AnimatePresence>
    </div>
  );
}
