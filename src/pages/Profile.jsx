import { useState } from 'react'
import { useAuth } from '../context/AuthContext'
import { useNavigate } from 'react-router-dom'
import { users as mockUsers } from '../data/mockData'

const TABS = ['My Profile', 'Team Members']

function InputField({ label, name, type = 'text', placeholder, isEditing, value, onChange }) {
  return (
    <div>
      <label className="block text-xs font-medium text-gray-500 mb-1.5">{label}</label>
      <input
        name={name}
        type={type}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        disabled={!isEditing}
        className={`w-full border rounded-xl px-4 py-2.5 text-sm transition-all focus:outline-none
          ${isEditing
            ? 'border-blue-300 focus:ring-2 focus:ring-blue-500 bg-white'
            : 'border-gray-100 bg-gray-50 text-gray-600 cursor-default'
          }`}
      />
    </div>
  )
}

export default function Profile() {
  const { user, updateUser, logout } = useAuth()
  const navigate = useNavigate()
  const [activeTab, setActiveTab] = useState('My Profile')
  const [isEditing, setIsEditing] = useState(false)
  const [saved, setSaved] = useState(false)
  const [showAddUser, setShowAddUser] = useState(false)
  const [teamMembers, setTeamMembers] = useState(
    mockUsers.filter(u => u.companyId === user?.companyId && u.id !== user?.id)
  )
  const [newUser, setNewUser] = useState({
    name: '', email: '', phone: '', role: '', password: ''
  })
  const [newUserErrors, setNewUserErrors] = useState({})
  const [form, setForm] = useState({
    name: user?.name || '',
    company: user?.company || '',
    email: user?.email || '',
    phone: user?.phone || '',
    role: user?.role || user?.designation || '',
  })

  const initials = user?.name?.split(' ').map(n => n[0]).join('').toUpperCase().slice(0, 2) || 'A'

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value })

  const handleSave = () => {
    updateUser(form)
    setIsEditing(false)
    setSaved(true)
    setTimeout(() => setSaved(false), 2500)
  }

  const handleCancel = () => {
    setForm({
      name: user?.name || '',
      company: user?.company || '',
      email: user?.email || '',
      phone: user?.phone || '',
      role: user?.role || user?.designation || '',
    })
    setIsEditing(false)
  }

  const handleLogout = () => {
    logout()
    navigate('/login')
  }

  const validateNewUser = () => {
    const e = {}
    if (!newUser.name.trim()) e.name = 'Required'
    if (!newUser.email.trim()) e.email = 'Required'
    if (!newUser.phone.trim()) e.phone = 'Required'
    if (!newUser.role.trim()) e.role = 'Required'
    if (!newUser.password.trim()) e.password = 'Required'
    setNewUserErrors(e)
    return Object.keys(e).length === 0
  }

  const handleAddUser = () => {
    if (!validateNewUser()) return
    const created = {
      id: Date.now(),
      ...newUser,
      companyId: user?.companyId,
      company: user?.company,
    }
    setTeamMembers([...teamMembers, created])
    setNewUser({ name: '', email: '', phone: '', role: '', password: '' })
    setNewUserErrors({})
    setShowAddUser(false)
  }

  const handleRemoveUser = (id) => {
    setTeamMembers(teamMembers.filter(u => u.id !== id))
  }

  return (
    <div className="max-w-3xl mx-auto">

      {/* Page Header */}
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-gray-800">Account Settings</h1>
        <p className="text-sm text-gray-400 mt-1">Manage your profile and team</p>
      </div>

      {/* Tabs */}
      <div className="flex gap-1 border-b border-gray-200 mb-6">
        {TABS.map(tab => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`px-5 py-3 text-sm font-medium border-b-2 transition-colors -mb-px ${
              activeTab === tab
                ? 'border-blue-600 text-blue-600'
                : 'border-transparent text-gray-500 hover:text-gray-700'
            }`}
          >
            {tab}
          </button>
        ))}
      </div>

      {/* ── MY PROFILE TAB ── */}
      {activeTab === 'My Profile' && (
        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">

          {/* Profile Header */}
          <div className="bg-gradient-to-r from-blue-600 to-blue-700 px-8 py-8">
            <div className="flex items-center gap-5">
              <div className="w-16 h-16 rounded-full bg-white bg-opacity-20 flex items-center justify-center text-white text-2xl font-bold border-2 border-white border-opacity-40">
                {initials}
              </div>
              <div>
                <h2 className="text-xl font-bold text-white">{user?.name}</h2>
                <p className="text-blue-200 text-sm">{user?.company}</p>
                <span className="inline-block mt-1.5 text-xs bg-white bg-opacity-20 text-white px-2.5 py-0.5 rounded-full border border-white border-opacity-20">
                  👑 Admin
                </span>
              </div>
            </div>
          </div>

          {/* Form */}
          <div className="px-8 py-6">

            {/* Success message */}
            {saved && (
              <div className="bg-green-50 border border-green-200 text-green-700 text-sm px-4 py-3 rounded-xl mb-5 flex items-center gap-2">
                ✅ Profile updated successfully!
              </div>
            )}

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-6">
              <InputField
                label="Full Name" name="name" placeholder="Your full name"
                isEditing={isEditing} value={form.name} onChange={handleChange}
              />
              <InputField
                label="Company Name" name="company" placeholder="Your company"
                isEditing={isEditing} value={form.company} onChange={handleChange}
              />
              <InputField
                label="Email Address" name="email" type="email" placeholder="you@company.com"
                isEditing={isEditing} value={form.email} onChange={handleChange}
              />
              <InputField
                label="Phone / Contact" name="phone" placeholder="98XXXXXXXX"
                isEditing={isEditing} value={form.phone} onChange={handleChange}
              />
              <InputField
                label="Role / Designation" name="role" placeholder="e.g. Manager, Director"
                isEditing={isEditing} value={form.role} onChange={handleChange}
              />
            </div>

            {/* Action Buttons */}
            <div className="flex items-center justify-between pt-4 border-t border-gray-100">
              <button
                onClick={handleLogout}
                className="flex items-center gap-2 text-sm text-red-500 hover:text-red-700 border border-red-200 hover:border-red-300 px-4 py-2 rounded-xl transition-colors hover:bg-red-50"
              >
                → Logout
              </button>

              <div className="flex gap-2">
                {isEditing ? (
                  <>
                    <button
                      onClick={handleCancel}
                      className="px-4 py-2 text-sm border border-gray-200 text-gray-500 rounded-xl hover:bg-gray-50 transition-colors"
                    >
                      Cancel
                    </button>
                    <button
                      onClick={handleSave}
                      className="px-5 py-2 text-sm bg-blue-600 hover:bg-blue-700 text-white rounded-xl transition-colors font-medium"
                    >
                      Save Changes
                    </button>
                  </>
                ) : (
                  <button
                    onClick={() => setIsEditing(true)}
                    className="px-5 py-2 text-sm bg-blue-600 hover:bg-blue-700 text-white rounded-xl transition-colors font-medium flex items-center gap-2"
                  >
                    ✏️ Edit Profile
                  </button>
                )}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ── TEAM MEMBERS TAB ── */}
      {activeTab === 'Team Members' && (
        <div>

          {/* Add User Button */}
          <div className="flex justify-end mb-4">
            <button
              onClick={() => setShowAddUser(!showAddUser)}
              className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white text-sm font-medium px-4 py-2.5 rounded-xl transition-colors"
            >
              + Add User
            </button>
          </div>

          {/* Add User Form */}
          {showAddUser && (
            <div className="bg-white rounded-2xl border border-blue-100 shadow-sm p-6 mb-5">
              <h3 className="text-base font-semibold text-gray-800 mb-4">Add New User</h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-4">
                {[
                  { label: 'Full Name', key: 'name', placeholder: 'John Doe' },
                  { label: 'Email', key: 'email', placeholder: 'john@company.com' },
                  { label: 'Phone', key: 'phone', placeholder: '98XXXXXXXX' },
                  { label: 'Role / Designation', key: 'role', placeholder: 'e.g. Sales Manager' },
                  { label: 'Password', key: 'password', placeholder: 'Min. 6 characters', type: 'password' },
                ].map(f => (
                  <div key={f.key}>
                    <label className="block text-xs font-medium text-gray-500 mb-1.5">{f.label}</label>
                    <input
                      type={f.type || 'text'}
                      value={newUser[f.key]}
                      onChange={e => {
                        setNewUser({ ...newUser, [f.key]: e.target.value })
                        setNewUserErrors({ ...newUserErrors, [f.key]: '' })
                      }}
                      placeholder={f.placeholder}
                      className={`w-full border rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 ${
                        newUserErrors[f.key] ? 'border-red-300' : 'border-gray-200'
                      }`}
                    />
                    {newUserErrors[f.key] && (
                      <p className="text-xs text-red-500 mt-1">{newUserErrors[f.key]}</p>
                    )}
                  </div>
                ))}
              </div>
              <div className="flex gap-2 justify-end">
                <button
                  onClick={() => { setShowAddUser(false); setNewUserErrors({}) }}
                  className="px-4 py-2 text-sm border border-gray-200 text-gray-500 rounded-xl hover:bg-gray-50"
                >
                  Cancel
                </button>
                <button
                  onClick={handleAddUser}
                  className="px-5 py-2 text-sm bg-blue-600 hover:bg-blue-700 text-white rounded-xl font-medium"
                >
                  Add User
                </button>
              </div>
            </div>
          )}

          {/* Team List */}
          <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
            {teamMembers.length === 0 ? (
              <div className="text-center py-14">
                <p className="text-4xl mb-3">👥</p>
                <p className="text-gray-500 font-medium">No team members yet</p>
                <p className="text-gray-400 text-sm mt-1">Click "Add User" to invite your first team member</p>
              </div>
            ) : (
              <table className="w-full text-sm">
                <thead className="bg-gray-50 border-b border-gray-100">
                  <tr>
                    {['Member', 'Email', 'Phone', 'Role', 'Action'].map(h => (
                      <th key={h} className="text-left px-5 py-3 text-xs text-gray-500 font-medium">{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {teamMembers.map((member, i) => {
                    const memberInitials = member.name?.split(' ').map(n => n[0]).join('').toUpperCase().slice(0, 2) || '?'
                    return (
                      <tr
                        key={member.id}
                        className={`border-b border-gray-50 last:border-0 ${i % 2 === 0 ? 'bg-white' : 'bg-gray-50/50'}`}
                      >
                        <td className="px-5 py-3.5">
                          <div className="flex items-center gap-3">
                            <div className="w-8 h-8 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center text-xs font-bold shrink-0">
                              {memberInitials}
                            </div>
                            <span className="font-medium text-gray-800">{member.name}</span>
                          </div>
                        </td>
                        <td className="px-5 py-3.5 text-gray-500">{member.email}</td>
                        <td className="px-5 py-3.5 text-gray-500">{member.phone || '—'}</td>
                        <td className="px-5 py-3.5">
                          <span className="text-xs px-2.5 py-1 bg-blue-50 text-blue-600 rounded-full border border-blue-100">
                            {member.role}
                          </span>
                        </td>
                        <td className="px-5 py-3.5">
                          <button
                            onClick={() => handleRemoveUser(member.id)}
                            className="text-xs text-red-500 hover:text-red-700 border border-red-100 hover:border-red-300 px-3 py-1 rounded-lg hover:bg-red-50 transition-colors"
                          >
                            Remove
                          </button>
                        </td>
                      </tr>
                    )
                  })}
                </tbody>
              </table>
            )}
          </div>
        </div>
      )}
    </div>
  )
}