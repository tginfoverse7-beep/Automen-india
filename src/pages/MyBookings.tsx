import { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { collection, query, where, orderBy, onSnapshot, Timestamp } from 'firebase/firestore';
import { db } from '../lib/firebase';
import { Calendar, Car, Clock, ShieldCheck, ClipboardList, CheckCircle } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { Link } from 'react-router-dom';
import toast from 'react-hot-toast';

interface Booking {
  id: string;
  createdAt: Timestamp;
  status: string;
  vehicle: {
    brand: string;
    model: string;
    year: string;
  };
  services: {
    id: string;
    name: string;
    price: number;
    quantity: number;
  }[];
  totalPrice: number;
}

const statusOrder = ['New Request', 'Confirmed', 'Working', 'Completed'];

export default function MyBookings() {
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [loading, setLoading] = useState(true);
  const { user } = useAuth();

  useEffect(() => {
    if (!user) {
      setLoading(false);
      return;
    }

    const q = query(
      collection(db, 'bookings'),
      where('userId', '==', user.uid),
      orderBy('createdAt', 'desc')
    );

    let isInitialLoad = true;

    const unsubscribe = onSnapshot(q, (querySnapshot) => {
      const fetchedBookings: Booking[] = [];
      querySnapshot.forEach((doc) => {
        fetchedBookings.push({ id: doc.id, ...doc.data() } as Booking);
      });
      setBookings(fetchedBookings);
      
      if (!isInitialLoad) {
        querySnapshot.docChanges().forEach((change) => {
          if (change.type === 'modified') {
            const data = change.doc.data();
            let msg = `Your booking status changed to ${data.status}`;
            if (data.status === 'Confirmed') msg = 'Your booking has been confirmed.';
            if (data.status === 'Working') msg = 'Your vehicle service is currently in progress.';
            if (data.status === 'Completed') msg = 'Your vehicle service has been completed.';
            if (data.status === 'Cancelled') msg = 'Your booking has been cancelled.';
            
            toast.success(msg, { icon: '🔔' });
          }
        });
      }
      
      isInitialLoad = false;
      setLoading(false);
    }, (error) => {
      console.error('Error fetching bookings:', error);
      setLoading(false);
    });

    return () => unsubscribe();
  }, [user]);

  const formatDate = (timestamp: Timestamp) => {
    if (!timestamp) return 'N/A';
    const date = timestamp.toDate();
    return new Intl.DateTimeFormat('en-IN', {
      day: 'numeric',
      month: 'short',
      year: 'numeric',
      hour: 'numeric',
      minute: '2-digit',
      hour12: true
    }).format(date);
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'Confirmed': return 'bg-blue-100 text-blue-800 border-blue-200';
      case 'Working': return 'bg-orange-100 text-orange-800 border-orange-200';
      case 'Completed': return 'bg-green-100 text-green-800 border-green-200';
      case 'Cancelled': return 'bg-red-100 text-red-800 border-red-200';
      default: return 'bg-yellow-100 text-yellow-800 border-yellow-200'; // New Request
    }
  };

  if (!user) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center p-4">
        <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100 text-center max-w-md w-full">
          <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <ClipboardList className="w-8 h-8 text-gray-400" />
          </div>
          <h2 className="text-2xl font-black text-gray-900 mb-2">Track Your Bookings</h2>
          <p className="text-gray-500 mb-6">Please log in to view and track your service requests.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col pt-24 pb-12">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 w-full">
        <div className="mb-8">
          <h1 className="text-3xl font-black text-gray-900 tracking-tight flex items-center">
            My Bookings
            <ClipboardList className="w-6 h-6 ml-3 text-yellow-500" />
          </h1>
          <p className="text-gray-500 font-medium tracking-wide mt-1">Track the status of your service requests</p>
        </div>

        {loading ? (
          <div className="flex justify-center items-center py-20">
            <div className="animate-spin rounded-full h-10 w-10 border-b-2 border-yellow-500"></div>
          </div>
        ) : bookings.length === 0 ? (
          <div className="bg-white p-12 rounded-2xl shadow-sm border border-gray-100 text-center">
            <div className="w-20 h-20 bg-gray-50 rounded-full flex items-center justify-center mx-auto mb-6">
              <Car className="w-10 h-10 text-gray-400" />
            </div>
            <h2 className="text-2xl font-bold text-gray-900 mb-3">No bookings yet</h2>
            <p className="text-gray-500 mb-8 max-w-md mx-auto">You haven't made any service bookings yet. Book a service to get started.</p>
            <Link 
              to="/book"
              className="inline-flex bg-yellow-500 text-black px-8 py-3 rounded-lg font-bold hover:bg-yellow-400 transition-colors shadow-sm"
            >
              Book a Service
            </Link>
          </div>
        ) : (
          <div className="space-y-6">
            {bookings.map((booking) => (
              <motion.div
                key={booking.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden"
              >
                <div className="p-6 md:p-8">
                  <div className="flex flex-col md:flex-row justify-between md:items-center gap-4 mb-6 pb-6 border-b border-gray-100">
                    <div>
                      <div className="flex items-center gap-3 mb-1">
                        <h3 className="text-xl font-black text-gray-900">
                          {booking.vehicle.brand} {booking.vehicle.model}
                        </h3>
                        <span className={`text-xs font-bold px-3 py-1 rounded-full border ${getStatusColor(booking.status)}`}>
                          {booking.status || 'New Request'}
                        </span>
                      </div>
                      <div className="text-sm text-gray-500 font-medium flex items-center">
                        <Clock className="w-4 h-4 mr-1.5" />
                        {formatDate(booking.createdAt)}
                      </div>
                    </div>
                    <div className="text-left md:text-right">
                      <span className="block text-sm text-gray-500 font-medium mb-1">Estimated Total</span>
                      <span className="text-2xl font-black text-yellow-500">₹{booking.totalPrice.toLocaleString()}</span>
                    </div>
                  </div>

                  {booking.status !== 'Cancelled' && (
                    <div className="mb-8">
                      <h4 className="text-sm font-bold text-gray-900 mb-4 tracking-wide uppercase">Service Progress</h4>
                      <div className="relative">
                        <div className="overflow-hidden h-2 mb-4 text-xs flex rounded bg-gray-100">
                          <div 
                            style={{ width: `${Math.max(5, (statusOrder.indexOf(booking.status || 'New Request') + 1) * 25)}%` }} 
                            className="shadow-none flex flex-col text-center whitespace-nowrap text-white justify-center bg-green-500 transition-all duration-500"
                          ></div>
                        </div>
                        <div className="flex justify-between items-center text-xs sm:text-sm font-medium">
                          {statusOrder.map((status, index) => {
                            const currentStatus = booking.status || 'New Request';
                            const isCompleted = statusOrder.indexOf(currentStatus) >= index;
                            const isCurrent = currentStatus === status;
                            return (
                              <div key={status} className={`flex flex-col items-center ${isCompleted ? 'text-green-600' : 'text-gray-400'}`}>
                                <div className={`w-6 h-6 sm:w-8 sm:h-8 rounded-full flex items-center justify-center mb-2 border-2 ${isCurrent ? 'border-green-500 bg-green-50 shadow-[0_0_0_4px_rgba(34,197,94,0.1)]' : isCompleted ? 'bg-green-500 border-green-500 text-white' : 'bg-white border-gray-200'}`}>
                                  {isCompleted && !isCurrent ? (
                                    <CheckCircle className="w-3 h-3 sm:w-4 sm:h-4" />
                                  ) : isCurrent ? (
                                    <div className="w-2 h-2 sm:w-3 sm:h-3 rounded-full bg-green-500 animate-pulse"></div>
                                  ) : (
                                    <div className="w-2 h-2 sm:w-3 sm:h-3 rounded-full bg-gray-200"></div>
                                  )}
                                </div>
                                <span className={`text-[10px] sm:text-xs text-center ${isCurrent ? 'font-bold' : ''}`}>{status}</span>
                              </div>
                            );
                          })}
                        </div>
                      </div>
                    </div>
                  )}

                  <div className="bg-gray-50 rounded-xl p-5 border border-gray-100">
                    <h4 className="font-bold text-gray-900 mb-3 flex items-center text-sm">
                      <ShieldCheck className="w-4 h-4 mr-2 text-yellow-500" />
                      Selected Services
                    </h4>
                    <ul className="space-y-2">
                      {booking.services.map((svc) => (
                        <li key={svc.id} className="flex justify-between font-semibold text-gray-800 text-sm">
                          <span>{svc.name} x{svc.quantity}</span>
                          <span className="text-gray-900">₹{(svc.price * svc.quantity).toLocaleString()}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
