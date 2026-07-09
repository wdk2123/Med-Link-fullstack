'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card } from '@/components/ui/card';
import { medicineAPI, reservationAPI, pharmacyAPI } from '@/lib/api';
import { useAuth } from '@/lib/auth-store';
import { Plus, LogOut, AlertCircle, Check, Edit2, Trash2 } from 'lucide-react';

interface Medicine {
  _id: string;
  name: string;
  price: number;
  quantity: number;
  expiryDate: string;
}

interface Reservation {
  _id: string;
  patientName: string;
  patientPhone: string;
  medicineId: string;
  reservationCode: string;
  medicine?: { name: string };
}

export default function PharmacistDashboard() {
  const [tab, setTab] = useState<'medicines' | 'reservations' | 'add-medicine' | 'pharmacy'>('medicines');
  const [medicines, setMedicines] = useState<Medicine[]>([]);
  const [reservations, setReservations] = useState<Reservation[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const router = useRouter();
  const { logout, username } = useAuth();

  // Form states for adding medicine
  const [medicineName, setMedicineName] = useState('');
  const [price, setPrice] = useState('');
  const [quantity, setQuantity] = useState('');
  const [expiryDate, setExpiryDate] = useState('');
  const [addingMedicine, setAddingMedicine] = useState(false);

  // Form states for pharmacy
  const [pharmacyName, setPharmacyName] = useState('');
  const [licenseNumber, setLicenseNumber] = useState('');
  const [location, setLocation] = useState('');
  const [addingPharmacy, setAddingPharmacy] = useState(false);

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    try {
      setLoading(true);
      const [med, res] = await Promise.all([
        medicineAPI.getAll(),
        reservationAPI.getReceived(),
      ]);
      setMedicines(med.data || []);
      setReservations(res.data || []);
    } catch (err: any) {
      setError('Failed to load data');
    } finally {
      setLoading(false);
    }
  };

  const handleAddMedicine = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setSuccess('');
    setAddingMedicine(true);

    try {
      await medicineAPI.add({
        name: medicineName,
        price: parseFloat(price),
        quantity: parseInt(quantity),
        expiryDate,
      });
      setSuccess('Medicine added successfully!');
      setMedicineName('');
      setPrice('');
      setQuantity('');
      setExpiryDate('');
      setTab('medicines');
      loadData();
    } catch (err: any) {
      setError(err.response?.data?.message || 'Failed to add medicine');
    } finally {
      setAddingMedicine(false);
    }
  };

  const handleDeleteMedicine = async (id: string) => {
    if (confirm('Are you sure you want to delete this medicine?')) {
      try {
        await medicineAPI.delete(id);
        setSuccess('Medicine deleted successfully!');
        loadData();
      } catch (err: any) {
        setError('Failed to delete medicine');
      }
    }
  };

  const handleAddPharmacy = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setSuccess('');
    setAddingPharmacy(true);

    try {
      await pharmacyAPI.create({
        pharmacyName,
        licenseNumber,
        location,
      });
      setSuccess('Pharmacy created successfully! Waiting for admin approval.');
      setPharmacyName('');
      setLicenseNumber('');
      setLocation('');
      setTab('medicines');
    } catch (err: any) {
      setError(err.response?.data?.message || 'Failed to create pharmacy');
    } finally {
      setAddingPharmacy(false);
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
              <p className="text-xs text-gray-500">Pharmacist Dashboard</p>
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

      {/* Tabs */}
      <div className="bg-white border-b border-gray-200 sticky top-0">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex gap-4 overflow-x-auto">
            {['medicines', 'reservations', 'pharmacy', 'add-medicine'].map((t) => (
              <button
                key={t}
                onClick={() => setTab(t as any)}
                className={`px-4 py-4 font-medium border-b-2 transition-colors whitespace-nowrap ${
                  tab === t
                    ? 'border-blue-600 text-blue-600'
                    : 'border-transparent text-gray-600 hover:text-gray-900'
                }`}
              >
                {t === 'medicines' && 'My Medicines'}
                {t === 'reservations' && 'Reservations'}
                {t === 'pharmacy' && 'My Pharmacy'}
                {t === 'add-medicine' && 'Add Medicine'}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 py-8">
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

        {/* Medicines Tab */}
        {tab === 'medicines' && (
          <div>
            <h2 className="text-3xl font-bold text-gray-900 mb-6">My Medicines</h2>
            {loading ? (
              <div className="flex items-center justify-center py-12">
                <div className="text-center">
                  <div className="w-12 h-12 border-4 border-blue-200 border-t-blue-600 rounded-full animate-spin mx-auto mb-4"></div>
                  <p className="text-gray-600 font-medium">Loading medicines...</p>
                </div>
              </div>
            ) : medicines.length === 0 ? (
              <div className="flex items-center justify-center py-12">
                <div className="text-center">
                  <p className="text-gray-600 font-medium">No medicines added yet.</p>
                  <p className="text-gray-500 text-sm mt-1">Click "Add Medicine" to get started</p>
                </div>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {medicines.map((med) => (
                  <Card key={med._id} className="border-0 shadow-md hover:shadow-lg transition-all bg-white rounded-xl overflow-hidden">
                    <div className="p-6">
                      <h3 className="text-lg font-bold text-gray-900 mb-4">{med.name}</h3>
                      <div className="space-y-3 mb-6">
                        <div className="flex justify-between items-center pb-3 border-b border-gray-200">
                          <span className="text-gray-600 font-medium">Price</span>
                          <span className="font-bold text-blue-600 text-lg">{med.price.toFixed(2)} birr</span>
                        </div>
                        <div className="flex justify-between items-center pb-3 border-b border-gray-200">
                          <span className="text-gray-600 font-medium">Stock</span>
                          <span className="font-bold text-green-600 text-lg">{med.quantity} units</span>
                        </div>
                        <div className="flex justify-between items-center">
                          <span className="text-gray-600 font-medium">Expiry</span>
                          <span className="text-gray-900 font-medium">{new Date(med.expiryDate).toLocaleDateString()}</span>
                        </div>
                      </div>
                      <div className="flex gap-2">
                        <Button className="flex-1 flex items-center justify-center gap-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg">
                          <Edit2 size={16} />
                          Edit
                        </Button>
                        <Button
                          onClick={() => handleDeleteMedicine(med._id)}
                          className="flex-1 flex items-center justify-center gap-2 bg-red-500 hover:bg-red-600 text-white rounded-lg"
                        >
                          <Trash2 size={16} />
                          Delete
                        </Button>
                      </div>
                    </div>
                  </Card>
                ))}
              </div>
            )}
          </div>
        )}

        {/* Reservations Tab */}
        {tab === 'reservations' && (
          <div>
            <h2 className="text-3xl font-bold text-gray-900 mb-6">Received Reservations</h2>
            {loading ? (
              <div className="flex items-center justify-center py-12">
                <div className="w-12 h-12 border-4 border-blue-200 border-t-blue-600 rounded-full animate-spin"></div>
              </div>
            ) : reservations.length === 0 ? (
              <div className="text-center py-12">
                <p className="text-gray-600 font-medium">No reservations yet.</p>
              </div>
            ) : (
              <div className="space-y-4">
                {reservations.map((res) => (
                  <Card key={res._id} className="border-0 shadow-md bg-white rounded-xl overflow-hidden hover:shadow-lg transition-all">
                    <div className="p-6">
                      <div className="flex items-center justify-between mb-4">
                        <h3 className="text-lg font-bold text-gray-900">{res.medicine?.name || 'Medicine'}</h3>
                        <span className="px-4 py-2 bg-green-100 text-green-700 rounded-full text-sm font-semibold border border-green-200">
                          {res.reservationCode}
                        </span>
                      </div>
                      <div className="grid grid-cols-2 gap-4">
                        <div>
                          <p className="text-gray-600 text-sm font-medium">Patient Name</p>
                          <p className="font-semibold text-gray-900 mt-1">{res.patientName}</p>
                        </div>
                        <div>
                          <p className="text-gray-600 text-sm font-medium">Phone</p>
                          <p className="font-semibold text-gray-900 mt-1">{res.patientPhone}</p>
                        </div>
                      </div>
                    </div>
                  </Card>
                ))}
              </div>
            )}
          </div>
        )}

        {/* Add Medicine Tab */}
        {tab === 'add-medicine' && (
          <div>
            <h2 className="text-3xl font-bold text-gray-900 mb-6">Add New Medicine</h2>
            <Card className="border-0 shadow-md bg-white rounded-xl max-w-md overflow-hidden">
              <div className="p-8">
                <form onSubmit={handleAddMedicine} className="space-y-5">
                  <div>
                    <label className="block text-sm font-semibold text-gray-900 mb-3">
                      Medicine Name
                    </label>
                    <Input
                      type="text"
                      placeholder="e.g., Amoxicillin"
                      value={medicineName}
                      onChange={(e) => setMedicineName(e.target.value)}
                      disabled={addingMedicine}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white text-gray-900 placeholder-gray-400"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-semibold text-gray-900 mb-3">
                      Price (Birr)
                    </label>
                    <Input
                      type="number"
                      placeholder="0.00"
                      value={price}
                      onChange={(e) => setPrice(e.target.value)}
                      disabled={addingMedicine}
                      step="0.01"
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white text-gray-900 placeholder-gray-400"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-semibold text-gray-900 mb-3">
                      Quantity
                    </label>
                    <Input
                      type="number"
                      placeholder="0"
                      value={quantity}
                      onChange={(e) => setQuantity(e.target.value)}
                      disabled={addingMedicine}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white text-gray-900 placeholder-gray-400"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-semibold text-gray-900 mb-3">
                      Expiry Date
                    </label>
                    <Input
                      type="date"
                      value={expiryDate}
                      onChange={(e) => setExpiryDate(e.target.value)}
                      disabled={addingMedicine}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white text-gray-900"
                    />
                  </div>

                  <Button
                    type="submit"
                    disabled={addingMedicine || !medicineName || !price || !quantity || !expiryDate}
                    className="w-full bg-green-600 hover:bg-green-700 text-white font-semibold py-3 rounded-lg flex items-center justify-center gap-2 mt-6 disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    <Plus size={16} />
                    {addingMedicine ? 'Adding...' : 'Add Medicine'}
                  </Button>
                </form>
              </div>
            </Card>
          </div>
        )}

        {/* Pharmacy Tab */}
        {tab === 'pharmacy' && (
          <div>
            <h2 className="text-3xl font-bold text-gray-900 mb-6">My Pharmacy</h2>
            <Card className="border-0 shadow-md bg-white rounded-xl max-w-md overflow-hidden">
              <div className="p-8">
                <form onSubmit={handleAddPharmacy} className="space-y-5">
                  <div>
                    <label className="block text-sm font-semibold text-gray-900 mb-3">
                      Pharmacy Name
                    </label>
                    <Input
                      type="text"
                      placeholder="e.g., Addis Healing Pharmacy"
                      value={pharmacyName}
                      onChange={(e) => setPharmacyName(e.target.value)}
                      disabled={addingPharmacy}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white text-gray-900 placeholder-gray-400"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-semibold text-gray-900 mb-3">
                      License Number
                    </label>
                    <Input
                      type="text"
                      placeholder="e.g., ETH-PH-9988"
                      value={licenseNumber}
                      onChange={(e) => setLicenseNumber(e.target.value)}
                      disabled={addingPharmacy}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white text-gray-900 placeholder-gray-400"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-semibold text-gray-900 mb-3">
                      Location (Sub-city)
                    </label>
                    <Input
                      type="text"
                      placeholder="e.g., Bole, Kirkos, Arada"
                      value={location}
                      onChange={(e) => setLocation(e.target.value)}
                      disabled={addingPharmacy}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white text-gray-900 placeholder-gray-400"
                    />
                  </div>

                  <Button
                    type="submit"
                    disabled={addingPharmacy || !pharmacyName || !licenseNumber || !location}
                    className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 rounded-lg mt-6 disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    {addingPharmacy ? 'Creating...' : 'Register Pharmacy'}
                  </Button>
                </form>
              </div>
            </Card>
          </div>
        )}
      </div>
    </div>
  );
}
