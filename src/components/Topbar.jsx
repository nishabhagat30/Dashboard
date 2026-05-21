// import { NavLink, useNavigate } from 'react-router-dom'
// import { useAuth } from '../context/AuthContext'
// import { useState } from 'react'

// const navLinks = [
//   { to: '/', label: 'Dashboard' },
//   { to: '/events', label: 'Events' },
//   { to: '/persons', label: 'Persons' },
//   { to: '/master', label: 'Master' },
// ]

// export default function TopBar() {
//   const { user, logout } = useAuth()
//   const navigate = useNavigate()
//   const [showProfile, setShowProfile] = useState(false)

//   const handleLogout = () => {
//     logout()
//     navigate('/login')
//   }

//   return (
//     <nav className="bg-white border-b border-gray-200 px-6 py-0 flex items-center justify-between sticky top-0 z-50">

//       {/* Brand */}
//       <div className="flex items-center gap-2 py-4">
//         <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center text-white font-bold text-sm">
//           M
//         </div>
//         <span className="font-bold text-gray-800 text-lg">MeetOps</span>
//       </div>

//       {/* Nav Links */}
//       <div className="flex items-center gap-1">
//         {navLinks.map(link => (
//           <NavLink
//             key={link.to}
//             to={link.to}
//             end={link.to === '/'}
//             className={({ isActive }) =>
//               `px-4 py-5 text-sm font-medium border-b-2 transition-colors ${
//                 isActive
//                   ? 'border-blue-600 text-blue-600'
//                   : 'border-transparent text-gray-500 hover:text-gray-800'
//               }`
//             }
//           >
//             {link.label}
//           </NavLink>
//         ))}
//       </div>

//       {/* Right — User */}
//       <div className="relative">
//         <button
//           onClick={() => setShowProfile(!showProfile)}
//           className="flex items-center gap-2 hover:opacity-80 transition-opacity py-4"
//         >
//           <div className="w-8 h-8 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center text-sm font-bold">
//             {user?.name?.charAt(0) || 'A'}
//           </div>
//           <div className="text-left">
//             <p className="text-sm font-medium text-gray-800">{user?.name || 'Admin'}</p>
//             <p className="text-xs text-gray-400">{user?.company || 'MeetOps'}</p>
//           </div>
//           <span className="text-gray-400 text-xs">▾</span>
//         </button>

//         {/* Dropdown */}

//         {showProfile && (
//           <>
//             <div className="fixed inset-0 z-40" onClick={() => setShowProfile(false)} />
//             <div className="absolute right-0 top-full mt-1 w-48 bg-white rounded-xl shadow-lg border border-gray-100 z-50 overflow-hidden">
//               <div className="px-4 py-3 border-b border-gray-100">
//                 <p className="text-sm font-medium text-gray-800">{user?.name || 'Admin'}</p>
//                 <p className="text-xs text-gray-400">{user?.email || ''}</p>
//               </div>
//               <button
//                 onClick={handleLogout}
//                 className="w-full text-left px-4 py-2.5 text-sm text-red-500 hover:bg-red-50 transition-colors"
//               >
//                 Logout
//               </button>
//             </div>
//           </>
//         )}
//       </div>

//     </nav>
//   )
// }

import { NavLink, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

const navLinks = [
  { to: '/', label: 'Dashboard' },
  { to: '/events', label: 'Events' },
  { to: '/persons', label: 'Persons' },
  { to: '/master', label: 'Master' },
]

export default function TopBar() {
  const { user } = useAuth()
  const navigate = useNavigate()

  const initials = user?.name?.split(' ').map(n => n[0]).join('').toUpperCase().slice(0, 2) || 'A'

  return (
    <nav className="bg-white border-b border-gray-200 px-6 py-0 flex items-center justify-between sticky top-0 z-50">

      {/* Brand */}
      <div className="flex items-center gap-2 py-4">
        <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center text-white font-bold text-sm">
          M
        </div>
        <span className="font-bold text-gray-800 text-lg">MeetOps</span>
      </div>

      {/* Nav Links */}
      <div className="flex items-center gap-1">
        {navLinks.map(link => (
          <NavLink
            key={link.to}
            to={link.to}
            end={link.to === '/'}
            className={({ isActive }) =>
              `px-4 py-5 text-sm font-medium border-b-2 transition-colors ${
                isActive
                  ? 'border-blue-600 text-blue-600'
                  : 'border-transparent text-gray-500 hover:text-gray-800'
              }`
            }
          >
            {link.label}
          </NavLink>
        ))}
      </div>

      {/* Right — Avatar → goes to profile page */}
      <button
        onClick={() => navigate('/profile')}
        className="flex items-center gap-2 hover:opacity-80 transition-opacity py-4"
      >
        <div className="w-8 h-8 rounded-full bg-gradient-to-br from-blue-400 to-blue-600 flex items-center justify-center text-white text-sm font-bold">
          {initials}
        </div>
        <div className="text-left">
          <p className="text-sm font-medium text-gray-800 leading-tight">{user?.name || 'Admin'}</p>
          <p className="text-xs text-gray-400 leading-tight">{user?.company || 'MeetOps'}</p>
        </div>
        <span className="text-gray-300 text-xs">▾</span>
      </button>

    </nav>
  )
}