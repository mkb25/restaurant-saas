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
      <header className="sticky top-0 z-40 bg-white/80 dark:bg-neutral-900/80 backdrop-blur-xl border-b border-border px-8 py-4 flex justify-between items-center shadow-sm">
        <div className="flex items-center gap-8">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-primary/10 rounded-xl text-primary">
              <LayoutDashboard className="w-6 h-6" />
            </div>
            <div>
              <h1 className="text-xl font-bold tracking-tight">Étoile Admin</h1>
              <p className="text-xs text-muted-foreground font-medium">
                Restaurant Operations
              </p>
            </div>
          </div>
          <nav className="hidden md:flex items-center gap-1 bg-neutral-100 dark:bg-neutral-800 p-1 rounded-xl">
            <button
              onClick={() => setActiveTab('orders')}
              className={`px-4 py-2 rounded-lg text-sm font-bold transition-all ${
                activeTab === 'orders'
                  ? 'bg-white dark:bg-neutral-700 shadow-sm text-primary'
                  : 'text-muted-foreground hover:text-foreground'
              }`}
            >
              Orders
            </button>
            <button
              onClick={() => setActiveTab('menu')}
              className={`px-4 py-2 rounded-lg text-sm font-bold transition-all ${
                activeTab === 'menu'
                  ? 'bg-white dark:bg-neutral-700 shadow-sm text-primary'
                  : 'text-muted-foreground hover:text-foreground'
              }`}
            >
              Menu
            </button>
          </nav>
        </div>
        <div className="flex items-center gap-3">
          <button
            onClick={onToggleDark}
            className="p-2.5 rounded-full bg-neutral-100 hover:bg-neutral-200 dark:bg-neutral-800 dark:hover:bg-neutral-700 transition-colors"
            title={isDark ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
          >
            {isDark ? <Sun className="w-5 h-5 text-amber-500" /> : <Moon className="w-5 h-5 text-neutral-600" />}
          </button>
          <button
            onClick={onLogout}
            className="flex items-center gap-2 px-4 py-2 text-sm font-semibold text-muted-foreground hover:text-foreground hover:bg-neutral-100 dark:hover:bg-neutral-800 rounded-lg transition-colors"
          >
            <LogOut className="w-4 h-4" />
            Exit Dashboard
          </button>
        </div>
      </header>

      <main className="p-8 max-w-[1600px] mx-auto">
        <AnimatePresence mode="wait">
          {activeTab === 'orders' ? (
            <motion.div
              key="orders"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="grid grid-cols-1 lg:grid-cols-3 gap-8"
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
              className="space-y-8"
            >
              <div className="flex justify-between items-center">
                <div>
                  <h2 className="text-3xl font-bold tracking-tight">Menu Management</h2>
                  <p className="text-muted-foreground">Manage your restaurant selections</p>
                </div>
                <button
                  onClick={() => setIsAddingAddForm(true)}
                  className="flex items-center gap-2 px-6 py-3 bg-primary text-primary-foreground rounded-2xl font-bold shadow-lg shadow-primary/20 hover:scale-[1.02] active:scale-100 transition-all"
                >
                  <Plus className="w-5 h-5" />
                  Add New Item
                </button>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                {menuItems.map((item) => (
                  <div key={item.id} className="bg-white dark:bg-neutral-900 rounded-3xl border border-border overflow-hidden shadow-sm group relative">
                    <div className="aspect-video w-full overflow-hidden bg-neutral-100 dark:bg-neutral-800 relative">
                      <img src={item.imageUrl} alt={item.name} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
                      <div className="absolute top-3 left-3 px-2 py-1 bg-black/50 backdrop-blur-md rounded-lg text-[10px] font-bold text-white uppercase tracking-wider">
                        {item.category}
                      </div>
                      <div className="absolute top-3 right-3 flex gap-2">
                        <button
                          onClick={() => handleEdit(item)}
                          className="p-2 bg-primary/10 hover:bg-primary/20 text-primary rounded-xl backdrop-blur-md border border-primary/20 transition-all opacity-0 group-hover:opacity-100"
                          title="Edit Item"
                        >
                          <Pencil className="w-4 h-4" />
                        </button>
                        <button
                          onClick={() => removeMenuItem(item.id)}
                          className="p-2 bg-red-500/10 hover:bg-red-500/20 text-red-600 rounded-xl backdrop-blur-md border border-red-500/20 transition-all opacity-0 group-hover:opacity-100"
                          title="Remove Item"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                    <div className="p-5">
                      <div className="flex justify-between items-start mb-2">
                        <h3 className="font-bold text-lg line-clamp-1">{item.name}</h3>
                        <span className="text-primary font-bold">${item.price.toFixed(2)}</span>
                      </div>
                      <p className="text-sm text-muted-foreground line-clamp-2 mb-4 h-10">{item.description}</p>
                      <div className="flex items-center justify-between">
                        <div className="flex gap-2">
                          {item.tags?.map(tag => (
                            <span key={tag} className="text-[10px] font-bold px-2 py-0.5 bg-neutral-100 dark:bg-neutral-800 rounded-full">{tag}</span>
                          ))}
                        </div>
                        {item.servings !== undefined && (
                          <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${item.servings === 0 ? 'bg-red-100 text-red-600' : 'bg-primary/10 text-primary'}`}>
                            {item.servings} servings left
                          </span>
                        )}
                        {item.expiresAt && (
                          <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${new Date(item.expiresAt) < new Date() ? 'bg-neutral-200 text-neutral-500 line-through' : 'bg-amber-100 text-amber-700 animate-pulse'}`}>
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
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-neutral-950/60 backdrop-blur-sm">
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
    <div className="flex flex-col h-[calc(100vh-10rem)]">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-lg font-bold flex items-center gap-2">
          {title}
          <span className="px-2.5 py-0.5 rounded-full bg-black/5 dark:bg-white/10 text-xs font-semibold">
            {orders.length}
          </span>
        </h2>
      </div>

      <div className="flex-1 overflow-y-auto pr-4 space-y-4 pb-8 no-scrollbar">
        <AnimatePresence>
          {orders.length === 0 ? (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="h-32 border-2 border-dashed border-border rounded-2xl flex items-center justify-center text-muted-foreground font-medium text-sm"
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

