import { useState, useEffect, useRef } from 'react';
import { motion } from 'motion/react';
import { collection, query, orderBy, onSnapshot, Timestamp, updateDoc, doc, deleteDoc } from 'firebase/firestore';
import { db } from '../lib/firebase';
import { Calendar, Car, Clock, Phone, Mail, User, ShieldCheck, ChevronDown, Trash2, MapPin } from 'lucide-react';
import { Link } from 'react-router-dom';
import toast from 'react-hot-toast';
import { useAuth } from '../context/AuthContext';

interface Booking {
  id: string;
  createdAt: Timestamp;
  completedAt?: Timestamp;
  statusUpdatedAt?: Timestamp | null;
  autoDeleteAt?: Timestamp | null;
  status?: string;
  userId?: string | null;
  location?: string;
  customer: {
    name: string;
    phone: string;
    email: string;
  };
  vehicle: {
    brand: string;
    model: string;
    year: string;
    fuel: string;
    transmission: string;
  };
  services: {
    id: string;
    name: string;
    price: number;
    quantity: number;
  }[];
  totalPrice: number;
}

const statuses = ['New Request', 'Confirmed', 'Working', 'Completed', 'Cancelled'];

export default function Admin() {
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedBooking, setSelectedBooking] = useState<Booking | null>(null);
  const { user } = useAuth();
  
  const [deleteConfirmBookingId, setDeleteConfirmBookingId] = useState<string | null>(null);
  const [isDeleting, setIsDeleting] = useState(false);
  const [loadingStatus, setLoadingStatus] = useState<string | null>(null);
  const [isStatusDropdownOpen, setIsStatusDropdownOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsStatusDropdownOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  useEffect(() => {
    const q = query(collection(db, 'bookings'), orderBy('createdAt', 'desc'));
    const unsubscribe = onSnapshot(q, (querySnapshot) => {
      const fetchedBookings: Booking[] = [];
      const now = new Date().getTime();
      querySnapshot.forEach((document) => {
        const data = document.data() as Booking;
        
        // Auto-delete completed/cancelled bookings
        if ((data.status === 'Completed' || data.status === 'Cancelled') && data.autoDeleteAt) {
          const deleteTime = data.autoDeleteAt.toMillis();
          if (now >= deleteTime) {
            deleteDoc(doc(db, 'bookings', document.id)).catch(console.error);
            return; // Skip adding to state
          }
        }
        
        // Legacy fallback
        if (data.status === 'Completed' && data.completedAt && !data.autoDeleteAt) {
          const completedTime = data.completedAt.toMillis();
          if (now - completedTime > 7 * 24 * 60 * 60 * 1000) {
            deleteDoc(doc(db, 'bookings', document.id)).catch(console.error);
            return; // Skip adding to state
          }
        }
        
        fetchedBookings.push({ id: document.id, ...data } as Booking);
      });
      setBookings(fetchedBookings);
      setLoading(false);
    }, (error) => {
      console.error('Error fetching bookings:', error);
      setLoading(false);
    });

    return () => unsubscribe();
  }, []);

  const getDaysRemaining = (autoDeleteAt?: Timestamp | null) => {
    if (!autoDeleteAt) return null;
    const now = new Date().getTime();
    const deleteTime = autoDeleteAt.toMillis();
    const diff = deleteTime - now;
    if (diff <= 0) return 0;
    return Math.ceil(diff / (1000 * 60 * 60 * 24));
  };

  const handleStatusChange = async (bookingId: string, newStatus: string) => {
    setLoadingStatus(bookingId);
    try {
      const bookingRef = doc(db, 'bookings', bookingId);
      const updateData: any = { status: newStatus };
      if (newStatus === 'Completed') {
        updateData.completedAt = Timestamp.now();
      }
      
      if (newStatus === 'Completed' || newStatus === 'Cancelled') {
        const now = new Date();
        const deleteDate = new Date(now.getTime() + 7 * 24 * 60 * 60 * 1000);
        updateData.statusUpdatedAt = Timestamp.fromDate(now);
        updateData.autoDeleteAt = Timestamp.fromDate(deleteDate);
      } else {
        updateData.statusUpdatedAt = null;
        updateData.autoDeleteAt = null;
      }

      await updateDoc(bookingRef, updateData);
      toast.success("Booking status updated successfully.");
      
      if (selectedBooking && selectedBooking.id === bookingId) {
        setSelectedBooking({ ...selectedBooking, status: newStatus, ...updateData });
      }
    } catch (error) {
      console.error("Error updating status:", error);
      toast.error("Failed to update status.");
    } finally {
      setLoadingStatus(null);
    }
  };

  const handleDeleteBooking = (bookingId: string) => {
    setDeleteConfirmBookingId(bookingId);
  };

  const confirmDelete = async () => {
    if (!deleteConfirmBookingId) return;
    setIsDeleting(true);
    try {
      await deleteDoc(doc(db, 'bookings', deleteConfirmBookingId));
      toast.success("Booking deleted successfully");
      if (selectedBooking?.id === deleteConfirmBookingId) {
        setSelectedBooking(null);
      }
    } catch (error) {
      console.error("Error deleting booking:", error);
      toast.error("Failed to delete booking");
    } finally {
      setIsDeleting(false);
      setDeleteConfirmBookingId(null);
    }
  };

  const getStatusColor = (status?: string) => {
    switch (status) {
      case 'Confirmed': return 'bg-blue-100 text-blue-800 border-blue-200';
      case 'Working': return 'bg-orange-100 text-orange-800 border-orange-200';
      case 'Completed': return 'bg-green-100 text-green-800 border-green-200';
      case 'Cancelled': return 'bg-red-100 text-red-800 border-red-200';
      default: return 'bg-yellow-100 text-yellow-800 border-yellow-200'; // New Request
    }
  };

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
  
  const newBookings = bookings.filter(b => b.status === undefined || b.status === 'New Request');
  const otherBookings = bookings.filter(b => b.status !== undefined && b.status !== 'New Request');

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col pt-24 pb-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 w-full flex-grow">
        <div className="flex flex-col md:flex-row md:items-center justify-between mb-8 gap-4">
          <div>
            <h1 className="text-3xl font-black text-gray-900 tracking-tight flex items-center">
              Admin Dashboard
              <ShieldCheck className="w-6 h-6 ml-3 text-yellow-500" />
            </h1>
            <p className="text-gray-500 font-medium tracking-wide">Manage Automen India Booking Requests</p>
          </div>
          <div className="flex flex-col sm:flex-row items-center gap-4">
            <Link to="/admin/blogs" className="px-5 py-2.5 bg-yellow-500 text-black font-bold rounded-xl shadow-sm hover:bg-yellow-400 transition-colors">
              Manage Blogs
            </Link>
            <Link to="/admin/services" className="px-5 py-2.5 bg-yellow-500 text-black font-bold rounded-xl shadow-sm hover:bg-yellow-400 transition-colors">
              Global Services
            </Link>
            <Link to="/admin/service-pricing" className="px-5 py-2.5 bg-yellow-500 text-black font-bold rounded-xl shadow-sm hover:bg-yellow-400 transition-colors">
              Service Pricing
            </Link>
            <div className="bg-white px-4 py-2 rounded-xl shadow-sm border border-gray-100 flex items-center">
              <span className="w-2 h-2 rounded-full bg-green-500 mr-2"></span>
              <span className="text-sm font-semibold text-gray-700">Logged in as {user?.email}</span>
            </div>
          </div>
        </div>

        {loading ? (
          <div className="flex justify-center items-center py-20">
            <div className="animate-spin rounded-full h-10 w-10 border-b-2 border-yellow-500"></div>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Booking List */}
            <div className={`lg:col-span-1 ${selectedBooking ? 'hidden lg:block' : 'block'}`}>
              <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden sticky top-28 flex flex-col h-[calc(100vh-140px)]">
                <div className="p-5 border-b border-gray-100 bg-gray-50/50 shrink-0">
                  <h3 className="font-bold text-gray-900 flex items-center">
                    <Calendar className="w-5 h-5 mr-2 text-yellow-500" />
                    All Requests ({bookings.length})
                  </h3>
                </div>
                <div className="overflow-y-auto w-full h-full no-scrollbar flex-grow">
                  {bookings.length === 0 ? (
                    <div className="p-8 text-center text-gray-500">
                      No bookings found.
                    </div>
                  ) : (
                    <div className="divide-y divide-gray-100">
                      {/* New Bookings Section */}
                      {newBookings.length > 0 && (
                        <div>
                          <div className="px-5 py-3 bg-yellow-50/30 text-xs font-bold text-yellow-700 uppercase tracking-widest border-b border-gray-100 sticky top-0 z-10">
                            New Services
                          </div>
                          {newBookings.map((booking) => (
                            <button
                              key={booking.id}
                              onClick={() => setSelectedBooking(booking)}
                              className={`w-full text-left p-5 transition-colors hover:bg-gray-50 focus:outline-none ${selectedBooking?.id === booking.id ? 'bg-yellow-50/50 border-l-4 border-yellow-500' : 'border-l-4 border-transparent'}`}
                            >
                              <div className="flex justify-between items-start mb-2">
                                <span className="font-bold text-gray-900 line-clamp-1">{booking.customer.name}</span>
                                <span className="text-xs font-bold text-yellow-600 bg-yellow-100 px-2 py-0.5 rounded-full whitespace-nowrap ml-2">
                                  ₹{booking.totalPrice.toLocaleString()}
                                </span>
                              </div>
                              <div className="text-sm text-gray-600 font-medium mb-1 line-clamp-1 flex items-center justify-between">
                                <span>{booking.vehicle.brand} {booking.vehicle.model}</span>
                                <span className={`text-[10px] font-bold px-2 py-0.5 rounded border ${getStatusColor(booking.status)}`}>
                                  {booking.status || 'New Request'}
                                </span>
                              </div>
                              <div className="text-xs text-gray-400 font-medium flex items-center">
                                <Clock className="w-3.5 h-3.5 mr-1" />
                                {formatDate(booking.createdAt)}
                              </div>
                            </button>
                          ))}
                        </div>
                      )}
                      
                      {/* Active & Past Bookings Section */}
                      {otherBookings.length > 0 && (
                        <div>
                          <div className="px-5 py-3 bg-gray-100 text-xs font-bold text-gray-600 uppercase tracking-widest border-b border-t border-gray-100 sticky top-0 z-10 w-full">
                            Active & Past Services
                          </div>
                          {otherBookings.map((booking) => (
                            <button
                              key={booking.id}
                              onClick={() => setSelectedBooking(booking)}
                              className={`w-full text-left p-5 transition-colors hover:bg-gray-50 focus:outline-none ${selectedBooking?.id === booking.id ? 'bg-yellow-50/50 border-l-4 border-yellow-500' : 'border-l-4 border-transparent'}`}
                            >
                              <div className="flex justify-between items-start mb-2">
                                <span className="font-bold text-gray-900 line-clamp-1">{booking.customer.name}</span>
                                <span className="text-xs font-bold text-yellow-600 bg-yellow-100 px-2 py-0.5 rounded-full whitespace-nowrap ml-2">
                                  ₹{booking.totalPrice.toLocaleString()}
                                </span>
                              </div>
                              <div className="text-sm text-gray-600 font-medium mb-1 line-clamp-1 flex items-center justify-between">
                                <span>{booking.vehicle.brand} {booking.vehicle.model}</span>
                                <span className={`text-[10px] font-bold px-2 py-0.5 rounded border ${getStatusColor(booking.status)}`}>
                                  {booking.status || 'New Request'}
                                </span>
                              </div>
                              <div className="text-xs text-gray-400 font-medium flex flex-col gap-2 mt-2">
                                <div className="flex items-center">
                                  <Clock className="w-3.5 h-3.5 mr-1" />
                                  {formatDate(booking.createdAt)}
                                </div>
                                {(booking.status === 'Completed' || booking.status === 'Cancelled') && booking.autoDeleteAt && (
                                  <div className={`text-[10px] font-bold px-2 py-1 rounded w-fit flex items-center ${booking.status === 'Completed' ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}`}>
                                    {getDaysRemaining(booking.autoDeleteAt) === 0 ? '⏳ Deleting Soon' : `⏳ Auto Delete In: ${getDaysRemaining(booking.autoDeleteAt)} Days`}
                                  </div>
                                )}
                              </div>
                            </button>
                          ))}
                        </div>
                      )}
                    </div>
                  )}
                </div>
              </div>
            </div>

            {/* Booking Details */}
            <div className={`lg:col-span-2 ${selectedBooking ? 'block' : 'hidden lg:block'}`}>
              {selectedBooking ? (
                <motion.div
                  key={selectedBooking.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="bg-white rounded-2xl shadow-[0_8px_30px_rgb(0,0,0,0.04)] border border-gray-100 overflow-hidden"
                >
                  {/* Top Actions (Mobile) */}
                  <div className="lg:hidden p-4 border-b border-gray-100 flex items-center">
                    <button 
                      onClick={() => setSelectedBooking(null)}
                      className="text-sm font-bold text-gray-500 hover:text-gray-900 flex items-center"
                    >
                      <svg className="w-4 h-4 mr-1 rotate-180" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                      </svg>
                      Back to List
                    </button>
                  </div>

                  <div className="p-6 md:p-8 border-b border-gray-100 bg-gray-50/30">
                    <div className="flex flex-col md:flex-row md:items-start justify-between gap-4">
                      <div>
                        <h2 className="text-2xl font-black text-gray-900 mb-1 flex items-center">
                          Booking #{selectedBooking.id.slice(0, 8)}...
                        </h2>
                        <div className="text-sm text-gray-500 font-medium flex items-center mt-2">
                          <Clock className="w-4 h-4 mr-1" />
                          {formatDate(selectedBooking.createdAt)}
                        </div>
                        {(selectedBooking.status === 'Completed' || selectedBooking.status === 'Cancelled') && selectedBooking.autoDeleteAt && (
                          <div className="mt-4 space-y-1.5">
                            <div className="text-xs font-bold text-gray-500">
                              Status Updated: {selectedBooking.statusUpdatedAt ? formatDate(selectedBooking.statusUpdatedAt) : 'N/A'}
                            </div>
                            <div className="text-xs font-bold text-gray-500">
                              🗑 Auto Delete Date: {formatDate(selectedBooking.autoDeleteAt)}
                            </div>
                            <div className={`mt-2 text-xs font-bold px-3 py-1.5 rounded-full w-fit inline-flex items-center ${selectedBooking.status === 'Completed' ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'}`}>
                              {getDaysRemaining(selectedBooking.autoDeleteAt) === 0 ? '⏳ Deleting Soon' : `⏳ Auto Delete In: ${getDaysRemaining(selectedBooking.autoDeleteAt)} Days`}
                            </div>
                          </div>
                        )}
                      </div>
                      <div className="flex flex-col gap-2 items-end">
                        <div className="text-right flex flex-col items-end">
                          <span className="text-2xl font-black text-yellow-500">₹{selectedBooking.totalPrice.toLocaleString()}</span>
                          <div className="flex items-center mt-1 gap-2">
                            <span className="text-sm font-bold text-gray-900">Status Update</span>
                            <button
                              onClick={() => handleDeleteBooking(selectedBooking.id)}
                              className="text-red-500 hover:text-red-700 bg-red-50 hover:bg-red-100 p-1.5 rounded-lg transition-colors ml-2"
                              title="Delete Service Request"
                            >
                              <Trash2 className="w-4 h-4" />
                            </button>
                          </div>
                        </div>
                        <div className="relative" ref={dropdownRef}>
                          <button 
                            onClick={() => setIsStatusDropdownOpen(!isStatusDropdownOpen)}
                            className={`appearance-none font-bold text-sm border rounded-lg pl-4 pr-10 py-2.5 focus:outline-none focus:ring-2 focus:ring-yellow-500 cursor-pointer flex items-center justify-between w-40 ${getStatusColor(selectedBooking.status)}`}
                            disabled={loadingStatus === selectedBooking.id}
                          >
                            {loadingStatus === selectedBooking.id ? 'Updating...' : (selectedBooking.status || 'New Request')}
                            <ChevronDown className="w-4 h-4 ml-2 opacity-50 pointer-events-none absolute right-3" />
                          </button>
                          
                          {isStatusDropdownOpen && (
                            <div className="absolute top-full mt-2 right-0 w-48 bg-white border border-gray-100 rounded-xl shadow-xl z-50 overflow-hidden animate-in fade-in slide-in-from-top-2 duration-200">
                              {statuses.map(status => (
                                <button
                                  key={status}
                                  onClick={() => {
                                    handleStatusChange(selectedBooking.id, status);
                                    setIsStatusDropdownOpen(false);
                                  }}
                                  disabled={loadingStatus === selectedBooking.id}
                                  className={`w-full text-left px-4 py-2.5 text-sm font-bold transition-colors ${
                                    (selectedBooking.status || 'New Request') === status 
                                      ? 'bg-yellow-50 text-yellow-700' 
                                      : 'text-gray-700 hover:bg-gray-50'
                                  }`}
                                >
                                  {status}
                                </button>
                              ))}
                            </div>
                          )}
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="p-6 md:p-8">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
                      {/* Customer Info */}
                      <div className="bg-gray-50 rounded-xl p-6 border border-gray-100">
                        <h3 className="font-bold text-gray-900 mb-4 flex items-center">
                          <User className="w-5 h-5 mr-2 text-yellow-500" />
                          Customer Details
                        </h3>
                        <div className="space-y-4 text-sm">
                          <div>
                            <span className="text-gray-500 font-medium block mb-1">Full Name</span>
                            <span className="font-bold text-gray-900 text-base">{selectedBooking.customer.name}</span>
                          </div>
                          <div>
                            <span className="text-gray-500 font-medium block mb-1 flex items-center">
                              <Phone className="w-3.5 h-3.5 mr-1" /> Phone
                            </span>
                            <span className="font-bold text-gray-900 text-base">+91 {selectedBooking.customer.phone}</span>
                          </div>
                          {selectedBooking.customer.email && (
                            <div>
                              <span className="text-gray-500 font-medium block mb-1 flex items-center">
                                <Mail className="w-3.5 h-3.5 mr-1" /> Email
                              </span>
                              <span className="font-bold text-gray-900 text-base">{selectedBooking.customer.email}</span>
                            </div>
                          )}
                          {selectedBooking.location && (
                            <div className="bg-yellow-50 p-3 rounded-lg border border-yellow-100">
                              <span className="text-yellow-700 font-bold block mb-1 flex items-center">
                                <MapPin className="w-3.5 h-3.5 mr-1" /> Location
                              </span>
                              <span className="font-bold text-gray-900 text-base">{selectedBooking.location}</span>
                            </div>
                          )}
                        </div>
                      </div>

                      {/* Vehicle Info */}
                      <div className="bg-gray-50 rounded-xl p-6 border border-gray-100">
                        <h3 className="font-bold text-gray-900 mb-4 flex items-center">
                          <Car className="w-5 h-5 mr-2 text-yellow-500" />
                          Vehicle Details
                        </h3>
                        <div className="space-y-4 text-sm">
                          <div>
                            <span className="text-gray-500 font-medium block mb-1">Brand & Model</span>
                            <span className="font-bold text-gray-900 text-base">{selectedBooking.vehicle.brand} {selectedBooking.vehicle.model}</span>
                          </div>
                          <div className="grid grid-cols-2 gap-4">
                            <div>
                              <span className="text-gray-500 font-medium block mb-1">Year</span>
                              <span className="font-bold text-gray-900">{selectedBooking.vehicle.year}</span>
                            </div>
                            <div>
                              <span className="text-gray-500 font-medium block mb-1">Fuel</span>
                              <span className="font-bold text-gray-900">{selectedBooking.vehicle.fuel}</span>
                            </div>
                            <div className="col-span-2">
                              <span className="text-gray-500 font-medium block mb-1">Transmission</span>
                              <span className="font-bold text-gray-900">{selectedBooking.vehicle.transmission}</span>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Services Selected */}
                    <div>
                      <h3 className="font-bold text-gray-900 mb-4 flex items-center">
                        <ShieldCheck className="w-5 h-5 mr-2 text-yellow-500" />
                        Selected Services
                      </h3>
                      <div className="border border-gray-100 rounded-xl overflow-hidden focus:outline-none">
                        <table className="w-full text-left border-collapse">
                          <thead>
                            <tr className="bg-gray-50 border-b border-gray-100">
                              <th className="p-4 font-semibold text-gray-600 text-xs uppercase tracking-wider">Service</th>
                              <th className="p-4 font-semibold text-gray-600 text-xs uppercase tracking-wider text-center">Qty</th>
                              <th className="p-4 font-semibold text-gray-600 text-xs uppercase tracking-wider text-right">Price</th>
                            </tr>
                          </thead>
                          <tbody className="divide-y divide-gray-100">
                            {selectedBooking.services.map((svc) => (
                              <tr key={svc.id} className="hover:bg-gray-50/50 transition-colors">
                                <td className="p-4 font-semibold text-gray-900 text-sm">{svc.name}</td>
                                <td className="p-4 font-semibold text-gray-900 text-sm text-center">{svc.quantity}</td>
                                <td className="p-4 font-bold text-gray-900 text-sm text-right">₹{svc.price.toLocaleString()}</td>
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                    </div>
                  </div>
                </motion.div>
              ) : (
                <div className="h-full bg-white rounded-2xl border border-gray-100 flex flex-col items-center justify-center p-12 text-center min-h-[400px]">
                  <ShieldCheck className="w-16 h-16 text-gray-200 mb-4" />
                  <p className="text-gray-500 font-medium">Select a booking from the list to view details</p>
                </div>
              )}
            </div>
          </div>
        )}
      </div>

      {/* Delete Confirmation Modal */}
      {deleteConfirmBookingId && (
        <div className="fixed inset-0 bg-black/50 z-[9999] flex items-center justify-center p-4 backdrop-blur-sm animate-in fade-in">
          <div className="bg-white rounded-2xl p-6 w-full max-w-sm shadow-xl animate-in zoom-in-95 duration-200">
            <h3 className="text-xl font-black text-gray-900 mb-2">Delete Booking?</h3>
            <p className="text-gray-600 text-sm mb-6">Are you sure you want to delete this booking? This action cannot be undone.</p>
            <div className="flex gap-3 justify-end">
              <button
                onClick={() => setDeleteConfirmBookingId(null)}
                disabled={isDeleting}
                className="px-4 py-2.5 text-sm font-bold text-gray-600 bg-gray-100 hover:bg-gray-200 rounded-xl transition-colors disabled:opacity-50"
              >
                Cancel
              </button>
              <button
                onClick={confirmDelete}
                disabled={isDeleting}
                className="px-4 py-2.5 text-sm font-bold text-white bg-red-500 hover:bg-red-600 rounded-xl transition-colors disabled:opacity-50 flex items-center"
              >
                {isDeleting ? 'Deleting...' : 'Confirm Delete'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
