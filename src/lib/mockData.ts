// Mock data and types for Purvaj QC Tool

export type UserRole = 'vendor' | 'qc' | 'admin' | 'manager';

export interface User {
  id: string;
  username: string;
  name: string;
  role: UserRole;
  email: string;
  status: 'active' | 'inactive';
  createdAt: string;
}

export interface Source {
  id: string;
  name: string;
}

export interface Location {
  id: string;
  sourceId: string;
  name: string;
}

export interface RecordOwner {
  id: string;
  sourceId: string;
  locationId: string;
  name: string;
  type: 'Pandit' | 'Panda' | 'Custodian';
}

export interface VendorAllocation {
  id: string;
  sourceId: string;
  sourceName: string;
  locationId: string;
  locationName: string;
  recordOwnerId: string;
  recordOwnerName: string;
  vendorId: string;
  vendorName: string;
  status: 'active' | 'disabled';
  allocatedBy: string;
  allocatedAt: string;
  updatedAt: string;
}

export interface Batch {
  id: string;
  vendorId: string;
  vendorName: string;
  sourceId: string;
  sourceName: string;
  locationId: string;
  locationName: string;
  recordOwnerId: string;
  recordOwnerName: string;
  bahiName: string;
  recordType: 'Cover' | 'Record' | 'Index';
  uploadType: 'Partial' | 'Complete' | 'Re-upload';
  imageCount: number;
  uploadedCount: number;
  approvedCount: number;
  rejectedCount: number;
  status: 'uploading' | 'uploaded' | 'ready_for_qc' | 'qc_in_progress' | 'qc_completed';
  qcUserId?: string;
  qcUserName?: string;
  createdAt: string;
  uploadedAt?: string;
  qcCompletedAt?: string;
}

export interface UploadFile {
  id: string;
  name: string;
  size: number;
  status: 'waiting' | 'uploading' | 'paused' | 'completed' | 'failed';
  progress: number;
  uploadedChunks: number;
  totalChunks: number;
}

export interface QCImage {
  id: string;
  batchId: string;
  fileName: string;
  jpgUrl: string;
  status: 'pending' | 'approved' | 'rejected';
  remark?: string;
  orientationError?: boolean;
  reviewedAt?: string;
  reviewedBy?: string;
}

export interface AuditLog {
  id: string;
  action: string;
  entityType: string;
  entityId: string;
  userId: string;
  userName: string;
  details: string;
  timestamp: string;
}

// Mock Users
export const mockUsers: User[] = [
  { id: 'v1', username: 'vendor1', name: 'Ramesh Kumar', role: 'vendor', email: 'ramesh@vendor.com', status: 'active', createdAt: '2024-01-15' },
  { id: 'v2', username: 'vendor2', name: 'Suresh Patel', role: 'vendor', email: 'suresh@vendor.com', status: 'active', createdAt: '2024-01-20' },
  { id: 'v3', username: 'vendor3', name: 'Mahesh Singh', role: 'vendor', email: 'mahesh@vendor.com', status: 'inactive', createdAt: '2024-02-01' },
  { id: 'q1', username: 'qc1', name: 'Priya Sharma', role: 'qc', email: 'priya@qc.com', status: 'active', createdAt: '2024-01-10' },
  { id: 'q2', username: 'qc2', name: 'Anita Verma', role: 'qc', email: 'anita@qc.com', status: 'active', createdAt: '2024-01-12' },
  { id: 'a1', username: 'admin1', name: 'Vikram Rao', role: 'admin', email: 'vikram@admin.com', status: 'active', createdAt: '2024-01-01' },
  { id: 'm1', username: 'manager1', name: 'Sunita Devi', role: 'manager', email: 'sunita@manager.com', status: 'active', createdAt: '2024-01-01' },
];

// Mock Sources
export const mockSources: Source[] = [
  { id: 's1', name: 'Varanasi Temple Records' },
  { id: 's2', name: 'Haridwar Genealogy Archive' },
  { id: 's3', name: 'Prayagraj Historical Documents' },
  { id: 's4', name: 'Gaya Pind Daan Records' },
];

// Mock Locations
export const mockLocations: Location[] = [
  { id: 'l1', sourceId: 's1', name: 'Kashi Vishwanath' },
  { id: 'l2', sourceId: 's1', name: 'Dashashwamedh Ghat' },
  { id: 'l3', sourceId: 's2', name: 'Har Ki Pauri' },
  { id: 'l4', sourceId: 's2', name: 'Brahma Kund' },
  { id: 'l5', sourceId: 's3', name: 'Sangam Area' },
  { id: 'l6', sourceId: 's4', name: 'Vishnupad Temple' },
];

// Mock Record Owners
export const mockRecordOwners: RecordOwner[] = [
  { id: 'r1', sourceId: 's1', locationId: 'l1', name: 'Pt. Shivnarayan Mishra', type: 'Pandit' },
  { id: 'r2', sourceId: 's1', locationId: 'l1', name: 'Pt. Raghunath Dubey', type: 'Pandit' },
  { id: 'r3', sourceId: 's1', locationId: 'l2', name: 'Pd. Kedar Tiwari', type: 'Panda' },
  { id: 'r4', sourceId: 's2', locationId: 'l3', name: 'Pd. Brij Mohan', type: 'Panda' },
  { id: 'r5', sourceId: 's2', locationId: 'l4', name: 'Pt. Vishnu Sharma', type: 'Pandit' },
  { id: 'r6', sourceId: 's3', locationId: 'l5', name: 'Custodian Office Prayagraj', type: 'Custodian' },
  { id: 'r7', sourceId: 's4', locationId: 'l6', name: 'Pd. Ganga Prasad', type: 'Panda' },
];

// Mock Vendor Allocations
export const mockVendorAllocations: VendorAllocation[] = [
  {
    id: 'va1', sourceId: 's1', sourceName: 'Varanasi Temple Records',
    locationId: 'l1', locationName: 'Kashi Vishwanath',
    recordOwnerId: 'r1', recordOwnerName: 'Pt. Shivnarayan Mishra',
    vendorId: 'v1', vendorName: 'Ramesh Kumar',
    status: 'active', allocatedBy: 'Sunita Devi', allocatedAt: '2024-06-01', updatedAt: '2024-06-01'
  },
  {
    id: 'va2', sourceId: 's1', sourceName: 'Varanasi Temple Records',
    locationId: 'l1', locationName: 'Kashi Vishwanath',
    recordOwnerId: 'r2', recordOwnerName: 'Pt. Raghunath Dubey',
    vendorId: 'v1', vendorName: 'Ramesh Kumar',
    status: 'active', allocatedBy: 'Sunita Devi', allocatedAt: '2024-06-02', updatedAt: '2024-06-02'
  },
  {
    id: 'va3', sourceId: 's2', sourceName: 'Haridwar Genealogy Archive',
    locationId: 'l3', locationName: 'Har Ki Pauri',
    recordOwnerId: 'r4', recordOwnerName: 'Pd. Brij Mohan',
    vendorId: 'v2', vendorName: 'Suresh Patel',
    status: 'active', allocatedBy: 'Sunita Devi', allocatedAt: '2024-06-05', updatedAt: '2024-06-05'
  },
  {
    id: 'va4', sourceId: 's3', sourceName: 'Prayagraj Historical Documents',
    locationId: 'l5', locationName: 'Sangam Area',
    recordOwnerId: 'r6', recordOwnerName: 'Custodian Office Prayagraj',
    vendorId: 'v2', vendorName: 'Suresh Patel',
    status: 'disabled', allocatedBy: 'Sunita Devi', allocatedAt: '2024-05-15', updatedAt: '2024-06-10'
  },
];

// Mock Batches
export const mockBatches: Batch[] = [
  {
    id: 'B2024-001', vendorId: 'v1', vendorName: 'Ramesh Kumar',
    sourceId: 's1', sourceName: 'Varanasi Temple Records',
    locationId: 'l1', locationName: 'Kashi Vishwanath',
    recordOwnerId: 'r1', recordOwnerName: 'Pt. Shivnarayan Mishra',
    bahiName: 'Bahi Volume 45', recordType: 'Record', uploadType: 'Complete',
    imageCount: 1250, uploadedCount: 1250, approvedCount: 1200, rejectedCount: 50,
    status: 'qc_completed', qcUserId: 'q1', qcUserName: 'Priya Sharma',
    createdAt: '2024-06-15', uploadedAt: '2024-06-15', qcCompletedAt: '2024-06-18'
  },
  {
    id: 'B2024-002', vendorId: 'v1', vendorName: 'Ramesh Kumar',
    sourceId: 's1', sourceName: 'Varanasi Temple Records',
    locationId: 'l1', locationName: 'Kashi Vishwanath',
    recordOwnerId: 'r2', recordOwnerName: 'Pt. Raghunath Dubey',
    bahiName: 'Bahi Volume 12', recordType: 'Record', uploadType: 'Complete',
    imageCount: 890, uploadedCount: 890, approvedCount: 0, rejectedCount: 0,
    status: 'ready_for_qc',
    createdAt: '2024-06-20', uploadedAt: '2024-06-20'
  },
  {
    id: 'B2024-003', vendorId: 'v2', vendorName: 'Suresh Patel',
    sourceId: 's2', sourceName: 'Haridwar Genealogy Archive',
    locationId: 'l3', locationName: 'Har Ki Pauri',
    recordOwnerId: 'r4', recordOwnerName: 'Pd. Brij Mohan',
    bahiName: 'Family Register 1920-1950', recordType: 'Record', uploadType: 'Complete',
    imageCount: 2100, uploadedCount: 2100, approvedCount: 1500, rejectedCount: 100,
    status: 'qc_in_progress', qcUserId: 'q2', qcUserName: 'Anita Verma',
    createdAt: '2024-06-22', uploadedAt: '2024-06-23'
  },
  {
    id: 'B2024-004', vendorId: 'v1', vendorName: 'Ramesh Kumar',
    sourceId: 's1', sourceName: 'Varanasi Temple Records',
    locationId: 'l1', locationName: 'Kashi Vishwanath',
    recordOwnerId: 'r1', recordOwnerName: 'Pt. Shivnarayan Mishra',
    bahiName: 'Index Volume 1', recordType: 'Index', uploadType: 'Partial',
    imageCount: 450, uploadedCount: 320, approvedCount: 0, rejectedCount: 0,
    status: 'uploading',
    createdAt: '2024-06-25'
  },
];

// Current user (for auth mock)
export const getCurrentUser = (): User | null => {
  const stored = localStorage.getItem('currentUser');
  return stored ? JSON.parse(stored) : null;
};

export const setCurrentUser = (user: User | null) => {
  if (user) {
    localStorage.setItem('currentUser', JSON.stringify(user));
  } else {
    localStorage.removeItem('currentUser');
  }
};

export const loginUser = (username: string, password: string): User | null => {
  // Mock login - in production this would validate against backend
  const user = mockUsers.find(u => u.username === username && u.status === 'active');
  if (user) {
    setCurrentUser(user);
    return user;
  }
  return null;
};

export const logoutUser = () => {
  setCurrentUser(null);
};
