import { useState } from 'react';
import { useStore, type MenuItem } from '../store/useStore';
import type { Order } from '../store/useStore';
import { OrderCard } from '../components/admin/OrderCard';
import { AddMenuItemForm } from '../components/admin/AddMenuItemForm';
import { motion, AnimatePresence } from 'framer-motion';
import { LayoutDashboard, LogOut, Sun, Moon, Plus, Trash2, Pencil } from 'lucide-react';

export function AdminDashboard({ onLogout, isDark, onToggleDark }: { onLogout: () => void; isDark: boolean; onToggleDark: () => void }) {
  const [activeTab, setActiveTab] = useState<'orders' | 'menu'>('orders');
  const [isAddingAddForm, setIsAddingAddForm] = useState(false);
  const [editingItem, setEditingItem] = useState<MenuItem | null>(null);
  const orders = useStore((state) => state.orders);
  const menuItems = useStore((state) => state.menuItems);
  const removeMenuItem = useStore((state) => state.removeMenuItem);

  const pendingOrders = orders.filter((o) => o.status === 'Pending');
  const confirmedOrders = orders.filter((o) => o.status === 'Confirmed');
  const completedOrders = orders.filter((o) => o.status === 'Completed');

  const handleEdit = (item: MenuItem) => {
    setEditingItem(item);
    setIsAddingAddForm(true);
  };

  const handleCloseForm = () => {
    setIsAddingAddForm(false);
    setEditingItem(null);
  };
/* ... headers and tabs ... */

  return (
    <div className="min-h-screen bg-neutral-50 dark:bg-neutral-950">
      <header className="sticky top-0 z-40 bg-white/80 dark:bg-neutral-900/80 backdrop-blur-xl border-b border-border px-3 py-3 sm:px-6 md:px-8 md:py-4 shadow-sm">
        <div className="flex justify-between items-center gap-2">
          <div className="flex items-center gap-2 sm:gap-3">
            <div className="p-1.5 sm:p-2 bg-primary/10 rounded-lg sm:rounded-xl text-primary">
              <LayoutDashboard className="w-4 h-4 sm:w-5 md:w-6 sm:h-5 md:h-6" />
            </div>
            <div>
              <h1 className="text-sm sm:text-lg md:text-xl font-bold tracking-tight">Étoile Admin</h1>
              <p className="text-[10px] sm:text-xs text-muted-foreground font-medium hidden sm:block">
                Restaurant Operations
              </p>
            </div>
          </div>
          <div className="flex items-center gap-1.5 sm:gap-2 md:gap-3">
            <button
              onClick={onToggleDark}
              className="p-1.5 sm:p-2 md:p-2.5 rounded-full bg-neutral-100 hover:bg-neutral-200 dark:bg-neutral-800 dark:hover:bg-neutral-700 transition-colors"
              title={isDark ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
            >
              {isDark ? <Sun className="w-4 h-4 sm:w-5 sm:h-5 text-amber-500" /> : <Moon className="w-4 h-4 sm:w-5 sm:h-5 text-neutral-600" />}
            </button>
            <button
              onClick={onLogout}
              className="flex items-center gap-1 sm:gap-2 px-2 py-1.5 sm:px-3 md:px-4 sm:py-2 text-xs sm:text-sm font-semibold text-muted-foreground hover:text-foreground hover:bg-neutral-100 dark:hover:bg-neutral-800 rounded-lg transition-colors"
            >
              <LogOut className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
              <span className="hidden sm:inline">Exit</span>
              <span className="hidden md:inline">Dashboard</span>
            </button>
          </div>
        </div>
        
        {/* Mobile-First Tab Navigation */}
        <nav className="flex items-center gap-1 bg-neutral-100 dark:bg-neutral-800 p-1 rounded-xl mt-3 max-w-md mx-auto">
          <button
            onClick={() => setActiveTab('orders')}
            className={`flex-1 px-3 py-2 rounded-lg text-xs sm:text-sm font-bold transition-all ${
              activeTab === 'orders'
                ? 'bg-white dark:bg-neutral-700 shadow-sm text-primary'
                : 'text-muted-foreground hover:text-foreground'
            }`}
          >
            Orders
          </button>
          <button
            onClick={() => setActiveTab('menu')}
            className={`flex-1 px-3 py-2 rounded-lg text-xs sm:text-sm font-bold transition-all ${
              activeTab === 'menu'
                ? 'bg-white dark:bg-neutral-700 shadow-sm text-primary'
                : 'text-muted-foreground hover:text-foreground'
            }`}
          >
            Menu
          </button>
        </nav>
      </header>

      <main className="p-3 sm:p-4 md:p-6 lg:p-8 max-w-[1600px] mx-auto">
        <AnimatePresence mode="wait">
          {activeTab === 'orders' ? (
            <motion.div
              key="orders"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="space-y-4 md:grid md:grid-cols-2 md:space-y-0 lg:grid-cols-3 gap-3 sm:gap-4 md:gap-6 lg:gap-8"
            >
              <OrderColumn title="New Orders" status="Pending" orders={pendingOrders} />
              <OrderColumn title="In Kitchen" status="Confirmed" orders={confirmedOrders} />
              <OrderColumn title="Completed" status="Completed" orders={completedOrders} />
            </motion.div>
          ) : (
            <motion.div
              key="menu"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="space-y-4 sm:space-y-6 md:space-y-8"
            >
              <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3 sm:gap-4">
                <div>
                  <h2 className="text-xl sm:text-2xl md:text-3xl font-bold tracking-tight">Menu Management</h2>
                  <p className="text-xs sm:text-sm text-muted-foreground">Manage your restaurant selections</p>
                </div>
                <button
                  onClick={() => setIsAddingAddForm(true)}
                  className="w-full sm:w-auto flex items-center justify-center gap-2 px-4 py-2.5 sm:px-5 md:px-6 sm:py-2.5 md:py-3 bg-primary text-primary-foreground rounded-xl sm:rounded-2xl text-sm sm:text-base font-bold shadow-lg shadow-primary/20 hover:scale-[1.02] active:scale-100 transition-all"
                >
                  <Plus className="w-4 h-4 sm:w-5 sm:h-5" />
                  Add New Item
                </button>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-3 sm:gap-4 md:gap-6">
                {menuItems.map((item) => (
                  <div key={item.id} className="bg-white dark:bg-neutral-900 rounded-2xl sm:rounded-3xl border border-border overflow-hidden shadow-sm group relative">
                    <div className="aspect-video w-full overflow-hidden bg-neutral-100 dark:bg-neutral-800 relative">
                      <img src={item.imageUrl} alt={item.name} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
                      <div className="absolute top-2 sm:top-3 left-2 sm:left-3 px-1.5 py-0.5 sm:px-2 sm:py-1 bg-black/50 backdrop-blur-md rounded-md sm:rounded-lg text-[9px] sm:text-[10px] font-bold text-white uppercase tracking-wider">
                        {item.category}
                      </div>
                      <div className="absolute top-2 sm:top-3 right-2 sm:right-3 flex gap-1.5 sm:gap-2">
                        <button
                          onClick={() => handleEdit(item)}
                          className="p-1.5 sm:p-2 bg-primary/10 hover:bg-primary/20 text-primary rounded-lg sm:rounded-xl backdrop-blur-md border border-primary/20 transition-all opacity-100 sm:opacity-0 sm:group-hover:opacity-100"
                          title="Edit Item"
                        >
                          <Pencil className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                        </button>
                        <button
                          onClick={() => removeMenuItem(item.id)}
                          className="p-1.5 sm:p-2 bg-red-500/10 hover:bg-red-500/20 text-red-600 rounded-lg sm:rounded-xl backdrop-blur-md border border-red-500/20 transition-all opacity-100 sm:opacity-0 sm:group-hover:opacity-100"
                          title="Remove Item"
                        >
                          <Trash2 className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                        </button>
                      </div>
                    </div>
                    <div className="p-3 sm:p-4 md:p-5">
                      <div className="flex justify-between items-start mb-1.5 sm:mb-2">
                        <h3 className="font-bold text-base sm:text-lg line-clamp-1">{item.name}</h3>
                        <span className="text-primary font-bold text-sm sm:text-base whitespace-nowrap ml-2">${item.price}</span>
                      </div>
                      <p className="text-xs sm:text-sm text-muted-foreground line-clamp-2 mb-3 sm:mb-4 h-8 sm:h-10">{item.description}</p>
                      <div className="flex flex-wrap items-center gap-1.5 sm:gap-2">
                        {item.tags?.map(tag => (
                          <span key={tag} className="text-[9px] sm:text-[10px] font-bold px-1.5 sm:px-2 py-0.5 bg-neutral-100 dark:bg-neutral-800 rounded-full">{tag}</span>
                        ))}
                        {item.servings !== undefined && (
                          <span className={`text-[9px] sm:text-[10px] font-bold px-1.5 sm:px-2 py-0.5 rounded-full ${item.servings === 0 ? 'bg-red-100 text-red-600' : 'bg-primary/10 text-primary'}`}>
                            {item.servings} servings
                          </span>
                        )}
                        {item.expiresAt && (
                          <span className={`text-[9px] sm:text-[10px] font-bold px-1.5 sm:px-2 py-0.5 rounded-full ${new Date(item.expiresAt) < new Date() ? 'bg-neutral-200 text-neutral-500 line-through' : 'bg-amber-100 text-amber-700 animate-pulse'}`}>
                            {new Date(item.expiresAt) < new Date() ? 'Expired' : `Ends ${new Date(item.expiresAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}`}
                          </span>
                        )}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      <AnimatePresence>
        {isAddingAddForm && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-2 sm:p-4 bg-neutral-950/60 backdrop-blur-sm">
            <AddMenuItemForm 
              onClose={handleCloseForm} 
              initialData={editingItem || undefined} 
              isEdit={!!editingItem} 
            />
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}

function OrderColumn({
  title,
  status,
  orders,
}: {
  title: string;
 status: string;
  orders: Order[];
}) {
  return (
    <div className="flex flex-col h-auto md:h-[calc(100vh-10rem)]">
      <div className="flex items-center justify-between mb-3 sm:mb-4 md:mb-6">
        <h2 className="text-base sm:text-lg font-bold flex items-center gap-2">
          {title}
          <span className="px-2 py-0.5 sm:px-2.5 rounded-full bg-black/5 dark:bg-white/10 text-xs font-semibold">
            {orders.length}
          </span>
        </h2>
      </div>

      <div className="flex-1 md:overflow-y-auto md:pr-4 space-y-3 sm:space-y-4 pb-4 sm:pb-6 md:pb-8 no-scrollbar">
        <AnimatePresence>
          {orders.length === 0 ? (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="h-24 sm:h-28 md:h-32 border-2 border-dashed border-border rounded-xl sm:rounded-2xl flex items-center justify-center text-muted-foreground font-medium text-xs sm:text-sm"
            >
              No {status.toLowerCase()} orders
            </motion.div>
          ) : (
            orders.map((order) => <OrderCard key={order.id} order={order} />)
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}

