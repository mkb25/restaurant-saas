import { Clock, Users, Calendar, CheckCircle2, CircleDashed, ChefHat } from 'lucide-react';
import { useStore } from '../../store/useStore';
import type { Order, OrderStatus } from '../../store/useStore';
import { cn } from '../../lib/utils';
import { motion } from 'framer-motion';

const statusConfig = {
  Pending: {
    icon: CircleDashed,
    color: 'text-amber-500',
    bg: 'bg-amber-50 dark:bg-amber-500/10',
    border: 'border-amber-200 dark:border-amber-500/20',
  },
  Confirmed: {
    icon: ChefHat,
    color: 'text-blue-500',
    bg: 'bg-blue-50 dark:bg-blue-500/10',
    border: 'border-blue-200 dark:border-blue-500/20',
  },
  Completed: {
    icon: CheckCircle2,
    color: 'text-emerald-500',
    bg: 'bg-emerald-50 dark:bg-emerald-500/10',
    border: 'border-emerald-200 dark:border-emerald-500/20',
  },
};

export function OrderCard({ order }: { order: Order }) {
  const updateOrderStatus = useStore((state) => state.updateOrderStatus);
  const StatusIcon = statusConfig[order.status].icon;

  const handleStatusChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    updateOrderStatus(order.id, e.target.value as OrderStatus);
  };

  return (
    <motion.div
      layout
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      className={cn(
        'p-6 rounded-2xl border shadow-sm transition-all',
        statusConfig[order.status].bg,
        statusConfig[order.status].border
      )}
    >
      <div className="flex justify-between items-start mb-6">
        <div>
          <div className="flex items-center gap-3 mb-1">
            <span className="text-xl font-bold">Order #{order.id}</span>
            <div className={cn("flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold bg-white/60 dark:bg-black/20", statusConfig[order.status].color)}>
              <StatusIcon className="w-3.5 h-3.5" />
              {order.status}
            </div>
          </div>
          <span className="text-sm text-muted-foreground font-medium">
            {new Date(order.createdAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
          </span>
        </div>

        <select
          value={order.status}
          onChange={handleStatusChange}
          className="px-3 py-1.5 rounded-lg border border-border bg-white dark:bg-neutral-900 text-sm font-medium focus:ring-2 focus:ring-primary outline-none shadow-sm cursor-pointer"
        >
          <option value="Pending">Pending</option>
          <option value="Confirmed">Confirmed</option>
          <option value="Completed">Completed</option>
        </select>
      </div>

      {order.reservation && (
        <div className="flex flex-wrap gap-4 mb-6 p-4 bg-white/50 dark:bg-black/20 rounded-xl border border-black/5 dark:border-white/5">
          <div className="w-full font-semibold text-foreground mb-1 flex items-center gap-2">
            <span className="w-8 h-8 rounded-full bg-primary/10 text-primary flex items-center justify-center text-sm">
              {order.reservation.name.charAt(0).toUpperCase() || 'G'}
            </span>
            {order.reservation.name || 'Guest'}
          </div>
          <div className="flex items-center gap-1.5 text-sm text-muted-foreground font-medium">
            <Calendar className="w-4 h-4" />
            {order.reservation.date}
          </div>
          <div className="flex items-center gap-1.5 text-sm text-muted-foreground font-medium">
            <Clock className="w-4 h-4" />
            {order.reservation.time}
          </div>
          <div className="flex items-center gap-1.5 text-sm text-muted-foreground font-medium">
            <Users className="w-4 h-4" />
            {order.reservation.guests} Guests
          </div>
        </div>
      )}

      <div className="space-y-3 mb-6">
        <h4 className="text-sm font-bold text-foreground uppercase tracking-wider">Order Items</h4>
        <div className="space-y-2">
          {order.items.map((item) => (
            <div key={item.id} className="flex justify-between items-center text-sm px-2 py-1">
              <span className="flex items-center gap-2 font-medium">
                <span className="w-6 h-6 rounded bg-black/5 dark:bg-white/10 flex items-center justify-center text-xs text-muted-foreground">
                  {item.quantity}x
                </span>
                {item.name}
              </span>
              <span className="text-muted-foreground font-medium">${(item.price * item.quantity).toFixed(2)}</span>
            </div>
          ))}
        </div>
      </div>

      <div className="pt-4 border-t border-black/5 dark:border-white/10 flex justify-between items-center">
        <span className="text-sm font-semibold text-muted-foreground uppercase tracking-wider">Total Amount</span>
        <span className="text-xl font-bold text-foreground">${order.total.toFixed(2)}</span>
      </div>
    </motion.div>
  );
}
