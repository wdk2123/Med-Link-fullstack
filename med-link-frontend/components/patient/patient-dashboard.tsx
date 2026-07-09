'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card } from '@/components/ui/card';
import { medicineAPI, reservationAPI } from '@/lib/api';
import { useAuth } from '@/lib/auth-store';
import { Search, LogOut, ShoppingCart, Check, AlertCircle } from 'lucide-react';

interface Medicine {
  _id: string;
  name: string;
  price: number;
  quantity: number;
  expiryDate: string;
  pharmacy?: {
    pharmacyName: string;
    location: string;
  };
}

export default function PatientDashboard() {
  const [medicines, setMedicines] = useState<Medicine[]>([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [loading, setLoading] = useState(true);
  const [reserving, setReserving] = useState<string | null>(null);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const router = useRouter();
  const { logout, username } = useAuth();

  useEffect(() => {
    loadMedicines();
  }, []);

  const loadMedicines = async () => {
    try {
      setLoading(true);
      const response = await medicineAPI.getAll(searchTerm);
      setMedicines(response.data);
    } catch (err: any) {
      setError('Failed to load medicines');
    } finally {
      setLoading(false);
    }
  };

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    loadMedicines();
  };

  const handleReserve = async (medicineId: string, medicineName: string) => {
    setReserving(medicineId);
    setError('');
    setSuccess('');

    try {
      const response = await reservationAPI.create({
        patientName: username || 'Patient',
        patientPhone: '0911223344',
        medicineId,
      });
      setSuccess(`Reservation successful! Code: ${response.data.reservationCode}`);
      loadMedicines();
    } catch (err: any) {
      setError(err.response?.data?.message || 'Failed to reserve medicine');
    } finally {
      setReserving(null);
    }
  };

  const handleLogout = () => {
    logout();
    router.push('/');
  };

  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <div className="bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 py-5 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <img 
              src="/medlink-logo.png" 
              alt="Med-Link Logo" 
              width={40}
              height={40}
              className="rounded-lg"
            />
            <div>
              <h1 className="text-2xl font-bold text-gray-900">Med-Link</h1>
              <p className="text-xs text-gray-500">Patient Dashboard</p>
            </div>
          </div>
          <div className="flex items-center gap-6">
            <span className="text-gray-700">Welcome, <span className="font-semibold text-blue-600">{username}</span></span>
            <Button
              onClick={handleLogout}
              className="flex items-center gap-2 bg-red-500 hover:bg-red-600 text-white rounded-lg px-4 py-2"
            >
              <LogOut size={16} />
              Logout
            </Button>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 py-12">
        {/* Search Section */}
        <div className="mb-12">
          <h2 className="text-4xl font-bold text-gray-900 mb-2">Find Medicines</h2>
          <p className="text-gray-600 mb-6">Search and reserve medicines from nearby pharmacies</p>
          <form onSubmit={handleSearch} className="flex gap-3">
            <div className="flex-1 relative">
              <Search className="absolute left-4 top-4 text-gray-400" size={20} />
              <Input
                type="text"
                placeholder="Search medicines by name..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-12 pr-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white text-gray-900 placeholder-gray-400 w-full"
              />
            </div>
            <Button type="submit" className="bg-blue-600 hover:bg-blue-700 text-white font-semibold px-8 rounded-lg">
              Search
            </Button>
          </form>
        </div>

        {/* Messages */}
        {error && (
          <div className="flex items-center gap-3 p-4 bg-red-50 border border-red-200 rounded-xl mb-6">
            <AlertCircle size={20} className="text-red-600 flex-shrink-0" />
            <span className="text-red-700 font-medium">{error}</span>
          </div>
        )}

        {success && (
          <div className="flex items-center gap-3 p-4 bg-green-50 border border-green-200 rounded-xl mb-6">
            <Check size={20} className="text-green-600 flex-shrink-0" />
            <span className="text-green-700 font-medium">{success}</span>
          </div>
        )}

        {/* Medicines Grid */}
        {loading ? (
          <div className="flex items-center justify-center py-16">
            <div className="text-center">
              <div className="w-12 h-12 border-4 border-blue-200 border-t-blue-600 rounded-full animate-spin mx-auto mb-4"></div>
              <p className="text-gray-600 font-medium">Loading medicines...</p>
            </div>
          </div>
        ) : medicines.length === 0 ? (
          <div className="flex items-center justify-center py-16">
            <div className="text-center">
              <p className="text-gray-600 font-medium">No medicines found</p>
              <p className="text-gray-500 text-sm mt-1">Try searching with different keywords</p>
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {medicines.map((medicine) => (
              <Card key={medicine._id} className="border-0 shadow-md hover:shadow-xl transition-all duration-300 overflow-hidden bg-white rounded-xl">
                <div className="p-6">
                  <h3 className="text-lg font-bold text-gray-900 mb-4">{medicine.name}</h3>
                  
                  <div className="space-y-3 mb-6">
                    <div className="flex justify-between items-center pb-3 border-b border-gray-200">
                      <span className="text-gray-600 font-medium">Price</span>
                      <span className="font-bold text-blue-600 text-lg">{medicine.price.toFixed(2)} birr</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-gray-600 font-medium">Stock</span>
                      <span className={`font-bold text-lg ${medicine.quantity > 0 ? 'text-green-600' : 'text-red-600'}`}>
                        {medicine.quantity} {medicine.quantity === 1 ? 'unit' : 'units'}
                      </span>
                    </div>
                    <div className="flex justify-between items-center pt-3 border-t border-gray-200">
                      <span className="text-gray-600 font-medium">Expires</span>
                      <span className="text-gray-900 font-medium">{new Date(medicine.expiryDate).toLocaleDateString()}</span>
                    </div>
                  </div>

                  {medicine.pharmacy && (
                    <div className="bg-gradient-to-br from-blue-50 to-blue-100 p-4 rounded-lg mb-6 border border-blue-200">
                      <p className="font-bold text-gray-900">{medicine.pharmacy.pharmacyName}</p>
                      <p className="text-sm text-gray-600 mt-1">{medicine.pharmacy.location}</p>
                    </div>
                  )}

                  <Button
                    onClick={() => handleReserve(medicine._id, medicine.name)}
                    disabled={medicine.quantity === 0 || reserving === medicine._id}
                    className={`w-full text-white font-semibold py-3 px-4 rounded-lg flex items-center justify-center gap-2 transition-all ${
                      medicine.quantity === 0 || reserving === medicine._id
                        ? 'bg-gray-400 cursor-not-allowed'
                        : 'bg-green-600 hover:bg-green-700'
                    }`}
                  >
                    <ShoppingCart size={18} />
                    {reserving === medicine._id ? 'Reserving...' : 'Reserve Now'}
                  </Button>
                </div>
              </Card>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
