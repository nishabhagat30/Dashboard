export const companies = [
  { id: 1, name: 'Viso Test', industry: 'Technology' },
  { id: 2, name: 'TechCorp', industry: 'Software' },
]

export const users = [
  { id: 1, name: 'Test', email: 'test@meetops.com', phone: '9826547923', password: 'test123', role: 'Admin', company: 'meetops', companyId: 1 },
  { id: 2, name: 'Rahul Sharma', email: 'rahul@meetops.com', phone: '9876543210', password: 'rahul123', role: 'Manager', company: 'meetops', companyId: 1 },
  { id: 3, name: 'Priya Patel', email: 'priya@techcorp.com', phone: '9823456789', password: 'priya123', role: 'Admin', company: 'TechCorp', companyId: 2 },
]

export const events = [
  { id: 1, name: 'TechFest 2024', date: '2024-01-15', location: 'Mumbai', companyId: 1 },
  { id: 2, name: 'StartupX Summit', date: '2024-02-10', location: 'Bangalore', companyId: 1 },
  { id: 3, name: 'DevSummit', date: '2024-03-05', location: 'Delhi', companyId: 1 },
  { id: 4, name: 'AI Expo', date: '2024-04-18', location: 'Hyderabad', companyId: 1 },
  { id: 5, name: 'HackFest', date: '2024-05-22', location: 'Pune', companyId: 1 },
  { id: 6, name: 'CloudCon', date: '2024-06-10', location: 'Chennai', companyId: 2 },
]

export const persons = [
  { id: 1, name: 'Amit Verma', companyId: 1 },
  { id: 2, name: 'Sneha Rao', companyId: 1 },
  { id: 3, name: 'Karan Mehta', companyId: 1 },
  { id: 4, name: 'Divya Singh', companyId: 2 },
]

export const leads = [
  { id: 1, eventId: 1, personId: 1, name: 'Rohit Kumar', phone: '9811111111', email: 'rohit@gmail.com', company: 'DataMinds', location: 'Mumbai', leadStatus: 'Hot', status: 'Interested', hasCard: true, hasAudio: true, hasVideo: false, hasBrochure: true, date: '2024-01-15' },
  { id: 2, eventId: 1, personId: 2, name: 'Meera Iyer', phone: '9822222222', email: 'meera@gmail.com', company: 'GreenTech', location: 'Mumbai', leadStatus: 'Warm', status: 'Follow Up', hasCard: true, hasAudio: false, hasVideo: true, hasBrochure: false, date: '2024-01-15' },
  { id: 3, eventId: 2, personId: 1, name: 'Vikram Joshi', phone: '9833333333', email: 'vikram@gmail.com', company: 'CyberShield', location: 'Bangalore', leadStatus: 'Cold', status: 'Not Interested', hasCard: false, hasAudio: true, hasVideo: false, hasBrochure: true, date: '2024-02-10' },
  { id: 4, eventId: 2, personId: 3, name: 'Anjali Nair', phone: '9844444444', email: 'anjali@gmail.com', company: 'FinTech Pro', location: 'Bangalore', leadStatus: 'Hot', status: 'Converted', hasCard: true, hasAudio: true, hasVideo: true, hasBrochure: true, date: '2024-02-10' },
  { id: 5, eventId: 3, personId: 2, name: 'Suresh Babu', phone: '9855555555', email: 'suresh@gmail.com', company: 'CloudBase', location: 'Delhi', leadStatus: 'Warm', status: 'Follow Up', hasCard: true, hasAudio: false, hasVideo: false, hasBrochure: false, date: '2024-03-05' },
  { id: 6, eventId: 3, personId: 1, name: 'Pooja Sharma', phone: '9866666666', email: 'pooja@gmail.com', company: 'AI Ventures', location: 'Delhi', leadStatus: 'Hot', status: 'Interested', hasCard: true, hasAudio: true, hasVideo: true, hasBrochure: false, date: '2024-03-05' },
  { id: 7, eventId: 4, personId: 3, name: 'Nikhil Das', phone: '9877777777', email: 'nikhil@gmail.com', company: 'TechStart', location: 'Hyderabad', leadStatus: 'Cold', status: 'Not Interested', hasCard: false, hasAudio: false, hasVideo: false, hasBrochure: true, date: '2024-04-18' },
  { id: 8, eventId: 5, personId: 2, name: 'Riya Kapoor', phone: '9888888888', email: 'riya@gmail.com', company: 'DevSolutions', location: 'Pune', leadStatus: 'Warm', status: 'Follow Up', hasCard: true, hasAudio: false, hasVideo: true, hasBrochure: false, date: '2024-05-22' },
]

