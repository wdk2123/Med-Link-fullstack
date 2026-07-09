'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { adminAPI } from '@/lib/api';
import { useAuth } from '@/lib/auth-store';
import { LogOut, AlertCircle, Check, CheckCircle } from 'lucide-react';

interface Pharmacy {
  _id: string;
  pharmacyName: string;
  licenseNumber: string;
  location: string;
  isVerified: boolean;
}

export default function AdminDashboard() {
  const [pharmacies, setPharmacies] = useState<Pharmacy[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [verifying, setVerifying] = useState<string | null>(null);
  const router = useRouter();
  const { logout, username } = useAuth();

  useEffect(() => {
    loadPharmacies();
  }, []);

  const loadPharmacies = async () => {
    try {
      setLoading(true);
      const response = await adminAPI.getUnverifiedPharmacies();
      setPharmacies(response.data || []);
    } catch (err: any) {
      setError('Failed to load pharmacies');
    } finally {
      setLoading(false);
    }
  };

  const handleVerify = async (pharmacyId: string, pharmacyName: string) => {
    setVerifying(pharmacyId);
    setError('');
    setSuccess('');

    try {
      await adminAPI.verifyPharmacy(pharmacyId);
      setSuccess(`${pharmacyName} has been verified successfully!`);
      loadPharmacies();
    } catch (err: any) {
      setError(err.response?.data?.message || 'Failed to verify pharmacy');
    } finally {
      setVerifying(null);
    }
  };

  const handleLogout = () => {
    logout();
    router.push('/');
  };

  const unverifiedCount = pharmacies.filter((p) => !p.isVerified).length;
  const verifiedCount = pharmacies.filter((p) => p.isVerified).length;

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
              <p className="text-xs text-gray-500">Admin Dashboard</p>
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
      <div className="max-w-7xl mx-auto px-4 py-8">
        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
          <Card className="border-0 shadow-md bg-white rounded-xl overflow-hidden">
            <div className="p-6">
              <p className="text-gray-600 text-sm font-medium mb-3">Pending Verification</p>
              <p className="text-5xl font-bold text-blue-600">{unverifiedCount}</p>
            </div>
          </Card>
          <Card className="border-0 shadow-md bg-white rounded-xl overflow-hidden">
            <div className="p-6">
              <p className="text-gray-600 text-sm font-medium mb-3">Verified Pharmacies</p>
              <p className="text-5xl font-bold text-green-600">{verifiedCount}</p>
            </div>
          </Card>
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

        {/* Pharmacies Management */}
        <h2 className="text-3xl font-bold text-gray-900 mb-6">Pharmacy Verification</h2>

        {loading ? (
          <div className="flex items-center justify-center py-12">
            <div className="text-center">
              <div className="w-12 h-12 border-4 border-blue-200 border-t-blue-600 rounded-full animate-spin mx-auto mb-4"></div>
              <p className="text-gray-600 font-medium">Loading pharmacies...</p>
            </div>
          </div>
        ) : pharmacies.length === 0 ? (
          <Card className="border-0 shadow-md bg-white rounded-xl overflow-hidden">
            <div className="p-8 text-center">
              <CheckCircle size={48} className="text-green-600 mx-auto mb-4" />
              <p className="text-gray-900 text-lg font-semibold mb-2">All Set!</p>
              <p className="text-gray-600">All pharmacies have been verified.</p>
            </div>
          </Card>
        ) : (
          <div className="space-y-4">
            {pharmacies.map((pharmacy) => (
              <Card
                key={pharmacy._id}
                className={`border-0 shadow-md bg-white rounded-xl overflow-hidden transition-all hover:shadow-lg ${
                  pharmacy.isVerified ? 'opacity-70' : ''
                }`}
              >
                <div className="p-6">
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex-1">
                      <h3 className="text-xl font-bold text-gray-900 mb-4">{pharmacy.pharmacyName}</h3>
                      <div className="space-y-3">
                        <div className="flex items-center gap-3">
                          <span className="text-gray-600 text-sm font-medium w-32">License:</span>
                          <span className="font-mono text-gray-900">{pharmacy.licenseNumber}</span>
                        </div>
                        <div className="flex items-center gap-3">
                          <span className="text-gray-600 text-sm font-medium w-32">Location:</span>
                          <span className="text-gray-900 font-medium">{pharmacy.location}</span>
                        </div>
                        <div className="flex items-center gap-3">
                          <span className="text-gray-600 text-sm font-medium w-32">Status:</span>
                          <span
                            className={`px-4 py-2 rounded-full text-sm font-semibold border ${
                              pharmacy.isVerified
                                ? 'bg-green-100 text-green-700 border-green-200'
                                : 'bg-yellow-100 text-yellow-700 border-yellow-200'
                            }`}
                          >
                            {pharmacy.isVerified ? 'Verified' : 'Pending'}
                          </span>
                        </div>
                      </div>
                    </div>

                    {!pharmacy.isVerified && (
                      <Button
                        onClick={() => handleVerify(pharmacy._id, pharmacy.pharmacyName)}
                        disabled={verifying === pharmacy._id}
                        className="bg-green-600 hover:bg-green-700 text-white font-semibold flex items-center gap-2 px-6 py-2 rounded-lg ml-4 flex-shrink-0"
                      >
                        <CheckCircle size={16} />
                        {verifying === pharmacy._id ? 'Verifying...' : 'Verify'}
                      </Button>
                    )}
                  </div>
                </div>
              </Card>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
