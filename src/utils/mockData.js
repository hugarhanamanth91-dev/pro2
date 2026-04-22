export const ROLES = {
  ADMIN: 'admin',
  STAFF: 'staff',
  STUDENT: 'student'
};

export const COMPLAINT_STATUS = {
  PENDING: 'pending',
  IN_PROGRESS: 'progress',
  RESOLVED: 'resolved'
};

export const MOCK_USERS = {
  admin: { id: '1', role: ROLES.ADMIN, name: 'Principal Dr. Smith', email: 'admin@college.edu' },
  staff: { id: '2', role: ROLES.STAFF, name: 'Prof. Johnson', email: 'staff@college.edu' },
  student: { id: '3', role: ROLES.STUDENT, name: 'Jane Doe', email: 'jane@student.edu' }
};

export const MOCK_COMPLAINTS = [
  {
    id: 'C1',
    title: 'Broken Projector in Room 402',
    category: 'Infrastructure',
    description: 'The projector in Room 402 turns off every 10 minutes.',
    status: COMPLAINT_STATUS.PENDING,
    studentId: '3',
    studentName: 'Jane Doe',
    assignedTo: null,
    createdAt: '2024-04-20T10:00:00Z',
    updates: []
  },
  {
    id: 'C2',
    title: 'Library Wi-Fi Connectivity Issues',
    category: 'IT Services',
    description: 'Wi-Fi keeps dropping in the library reading room.',
    status: COMPLAINT_STATUS.IN_PROGRESS,
    studentId: '3',
    studentName: 'Jane Doe',
    assignedTo: '2',
    createdAt: '2024-04-18T14:30:00Z',
    updates: [
      { id: 'U1', author: 'Prof. Johnson', message: 'Investigating with the IT team.', date: '2024-04-19T09:00:00Z' }
    ]
  },
  {
    id: 'C3',
    title: 'Cafeteria Hygiene Concern',
    category: 'Catering',
    description: 'Found dust on the tables in the central cafeteria.',
    status: COMPLAINT_STATUS.RESOLVED,
    studentId: '3',
    studentName: 'Jane Doe',
    assignedTo: null,
    createdAt: '2024-04-15T12:00:00Z',
    updates: [
      { id: 'U2', author: 'Principal Dr. Smith', message: 'Cleaning scheduled. Resolved.', date: '2024-04-16T15:00:00Z' }
    ]
  }
];

export const CATEGORIES = ['Academics', 'Infrastructure', 'IT Services', 'Catering', 'Hostel', 'Other'];
