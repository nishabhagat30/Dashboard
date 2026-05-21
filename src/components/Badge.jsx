const variants = {
  Hot: 'bg-red-100 text-red-600',
  Warm: 'bg-yellow-100 text-yellow-600',
  Cold: 'bg-blue-100 text-blue-600',
  Interested: 'bg-green-100 text-green-600',
  'Follow Up': 'bg-orange-100 text-orange-600',
  Converted: 'bg-purple-100 text-purple-600',
  'Not Interested': 'bg-gray-100 text-gray-500',
  Admin: 'bg-blue-100 text-blue-600',
  Manager: 'bg-indigo-100 text-indigo-600',
  User: 'bg-gray-100 text-gray-500',
}

export default function Badge({ label }) {
  return (
    <span className={`px-2 py-1 rounded-full text-xs font-medium ${variants[label] || 'bg-gray-100 text-gray-500'}`}>
      {label}
    </span>
  )
}