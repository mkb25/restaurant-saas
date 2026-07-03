import { useState } from 'react';
import { motion } from 'framer-motion';
import { X, Minus, Plus, Calendar, Clock, Users, CheckCircle2 } from 'lucide-react';
import { useStore } from '../../store/useStore';
import type { ReservationDetails } from '../../store/useStore';

export function CartAndCheckout({ onClose, initialStep = 'cart' }: { onClose: () => void; initialStep?: 'cart' | 'reservation' }) {
  const { cart, removeFromCart, updateQuantity, placeOrder } = useStore();
  const [step, setStep] = useState<'cart' | 'reservation' | 'success'>(initialStep);
  const [reservation, setReservation] = useState<ReservationDetails>({
    date: '',
    time: '',
    guests: 2,
    name: '',
    contact: ''
  });

  const subtotal = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const tax = subtotal * 0.08;
  const total = subtotal + tax;

  const handleConfirmOrder = () => {
    placeOrder(reservation);
    setStep('success');
  };

  const animations = {
    initial: { opacity: 0, y: 50 },
    animate: { opacity: 1, y: 0 },
    exit: { opacity: 0, y: 50 },
    transition: { type: 'spring', damping: 25, stiffness: 200 } as const
  };

  if (step === 'success') {
    return (
      <div className="fixed inset-0 z-50 bg-background/80 backdrop-blur-sm flex items-end sm:items-center justify-center">
        <motion.div
          {...animations}
          className="w-full h-[90vh] sm:h-auto sm:max-w-md sm:rounded-3xl bg-card rounded-t-[2rem] p-8 shadow-2xl flex flex-col items-center justify-center text-center border border-border"
        >
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ type: 'spring', delay: 0.2 }}
            className="w-24 h-24 bg-primary/10 rounded-full flex items-center justify-center mb-6"
          >
            <CheckCircle2 className="w-12 h-12 text-primary" />
          </motion.div>
          <h2 className="text-3xl font-bold mb-4">Order Confirmed!</h2>
          <p className="text-muted-foreground mb-8">
            Your table is reserved and your culinary journey awaits. We look forward to hosting you at Étoile.
          </p>
          <button
            onClick={onClose}
            className="w-full py-4 rounded-xl bg-primary text-primary-foreground font-semibold active:scale-[0.98] transition-transform"
          >
            Return to Menu
          </button>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="fixed inset-0 z-50 bg-background/80 backdrop-blur-sm flex items-end sm:items-center justify-center">
      <motion.div
        {...animations}
        className="w-full h-[90vh] sm:h-[80vh] sm:max-w-md bg-card sm:rounded-3xl rounded-t-[2rem] shadow-2xl flex flex-col overflow-hidden border border-border"
      >
        <div className="flex items-center justify-between p-6 border-b border-border/50 bg-card/50 backdrop-blur-md z-10">
          <h2 className="text-2xl font-bold">
            {step === 'cart' ? 'Your Order' : 'Reservation'}
          </h2>
          <button
            onClick={onClose}
            className="p-2 rounded-full hover:bg-neutral-100 dark:hover:bg-neutral-800 transition-colors"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-6 space-y-6">
          {step === 'cart' ? (
            cart.length === 0 ? (
              <div className="h-full flex flex-col items-center justify-center text-muted-foreground space-y-4">
                <div className="w-20 h-20 bg-neutral-100 dark:bg-neutral-800 rounded-full flex items-center justify-center rotate-12">
                  <span className="text-4xl">🍽️</span>
                </div>
                <p className="text-lg">Your cart is empty</p>
              </div>
            ) : (
              <div className="space-y-4">
                {cart.map((item) => (
                  <motion.div
                    key={item.id}
                    layout
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.8 }}
                    className="flex gap-4 bg-white dark:bg-neutral-900 p-3 rounded-2xl border border-border shadow-sm"
                  >
                    <img
                      src={item.imageUrl}
                      alt={item.name}
                      className="w-20 h-20 object-cover rounded-xl"
                    />
                    <div className="flex-1 flex flex-col justify-between py-1">
                      <div>
                        <h4 className="font-semibold line-clamp-1">{item.name}</h4>
                        <p className="text-primary font-medium">${item.price.toFixed(2)}</p>
                      </div>
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-3 bg-neutral-100 dark:bg-neutral-800 rounded-lg p-1">
                          <button
                            onClick={() => updateQuantity(item.id, item.quantity - 1)}
                            className="p-1 rounded-md hover:bg-white dark:hover:bg-neutral-700 disabled:opacity-50"
                            disabled={item.quantity <= 1}
                          >
                            <Minus className="w-4 h-4" />
                          </button>
                          <span className="w-4 text-center text-sm font-medium">{item.quantity}</span>
                          <button
                            onClick={() => updateQuantity(item.id, item.quantity + 1)}
                            className="p-1 rounded-md hover:bg-white dark:hover:bg-neutral-700"
                          >
                            <Plus className="w-4 h-4" />
                          </button>
                        </div>
                        <button
                          onClick={() => removeFromCart(item.id)}
                          className="text-xs text-destructive hover:underline font-medium px-2"
                        >
                          Remove
                        </button>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            )
          ) : (
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              className="space-y-5"
            >
              <div className="space-y-2">
                <label className="text-sm font-semibold text-foreground">Name</label>
                <input
                  type="text"
                  placeholder="John Doe"
                  value={reservation.name}
                  onChange={(e) => setReservation({ ...reservation, name: e.target.value })}
                  className="w-full p-4 rounded-xl bg-neutral-50 dark:bg-neutral-900 border border-border focus:ring-2 focus:ring-primary focus:border-transparent outline-none transition-all"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <label className="text-sm font-semibold flex items-center gap-2">
                    <Calendar className="w-4 h-4" /> Date
                  </label>
                  <input
                    type="date"
                    value={reservation.date}
                    onChange={(e) => setReservation({ ...reservation, date: e.target.value })}
                    className="w-full p-4 rounded-xl bg-neutral-50 dark:bg-neutral-900 border border-border focus:ring-2 focus:ring-primary outline-none"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-semibold flex items-center gap-2">
                    <Clock className="w-4 h-4" /> Time
                  </label>
                  <input
                    type="time"
                    value={reservation.time}
                    onChange={(e) => setReservation({ ...reservation, time: e.target.value })}
                    className="w-full p-4 rounded-xl bg-neutral-50 dark:bg-neutral-900 border border-border focus:ring-2 focus:ring-primary outline-none"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-sm font-semibold flex items-center gap-2">
                  <Users className="w-4 h-4" /> Guests
                </label>
                <div className="flex items-center gap-4 bg-neutral-50 dark:bg-neutral-900 p-2 rounded-xl border border-border">
                  <button
                    onClick={() => setReservation({ ...reservation, guests: Math.max(1, reservation.guests - 1) })}
                    className="p-3 bg-white dark:bg-neutral-800 rounded-lg shadow-sm"
                  >
                    <Minus className="w-5 h-5" />
                  </button>
                  <span className="flex-1 text-center text-lg font-bold">{reservation.guests}</span>
                  <button
                    onClick={() => setReservation({ ...reservation, guests: reservation.guests + 1 })}
                    className="p-3 bg-white dark:bg-neutral-800 rounded-lg shadow-sm"
                  >
                    <Plus className="w-5 h-5" />
                  </button>
                </div>
              </div>
            </motion.div>
          )}
        </div>

        {(cart.length > 0 || step === 'reservation') && (
          <div className="p-6 bg-neutral-50 dark:bg-neutral-900 border-t border-border">
            {cart.length > 0 && (
              <div className="space-y-2 text-sm text-muted-foreground mb-4">
                <div className="flex justify-between">
                  <span>Subtotal</span>
                  <span className="text-foreground font-medium">${subtotal.toFixed(2)}</span>
                </div>
                <div className="flex justify-between">
                  <span>Tax (8%)</span>
                  <span className="text-foreground font-medium">${tax.toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-lg font-bold text-foreground mt-2 pt-2 border-t border-border">
                  <span>Total</span>
                  <span className="text-primary">${total.toFixed(2)}</span>
                </div>
              </div>
            )}

            {step === 'cart' ? (
              <button
                onClick={() => setStep('reservation')}
                className="w-full py-4 rounded-xl bg-primary text-primary-foreground font-semibold flex items-center justify-center gap-2 active:scale-[0.98] transition-transform shadow-lg shadow-primary/20"
              >
                Proceed to Reservation
              </button>
            ) : (
              <button
                onClick={handleConfirmOrder}
                disabled={!reservation.name || !reservation.date || !reservation.time}
                className="w-full py-4 rounded-xl bg-primary text-primary-foreground font-semibold flex items-center justify-center gap-2 active:scale-[0.98] transition-transform shadow-lg shadow-primary/20 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {cart.length > 0 ? 'Confirm Reservation & Order' : 'Confirm Reservation'}
              </button>
            )}
          </div>
        )}
      </motion.div>
    </div>
  );
}
