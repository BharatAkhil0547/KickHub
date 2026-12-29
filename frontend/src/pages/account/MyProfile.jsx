
import React, { useState } from 'react'
import {useDispatch,useSelector} from 'react-redux'
import { updateProfileUser } from '../../features/auth/authSlice'
import { FiUser, FiMail, FiPhone, FiMapPin, FiEdit2, FiSave, FiX } from 'react-icons/fi'
import {toast} from 'sonner'
const MyProfile = () => {

  const user=JSON.parse(localStorage.getItem('user')||null)
  const dispatch=useDispatch()
  const [isEditing, setIsEditing] = useState(false)

  const [profile, setProfile] = useState({
    username: user?.username||'',
    email: user?.email||'',
    phone: user?.phone||'',
    dateOfBirth: user?.dateOfBirth
        ? new Date(user.dateOfBirth).toISOString().split('T')[0]
        : '',
    gender: user?.gender||'',
    address: user?.address||''
  })

  const handleChange = (e) => {
    setProfile({
      ...profile,
      [e.target.name]: e.target.value
    })
  }
  const handleCancel = () => {
    setProfile({
        username: user?.username || '',
        email: user?.email || '',
        phone: user?.phone || '',
        dateOfBirth: user?.dateOfBirth
        ? user.dateOfBirth.slice(0, 10):'',
        gender: user?.gender || '',
        address: user?.address || ''
    });

    setIsEditing(false);
};

  const handleSave =async() => {
    try{
      console.log(profile)
      await dispatch(updateProfileUser(profile)).unwrap()
      setIsEditing(false)
      toast.success("Profile updated Successful")
    }
    catch(err){
      toast.error(err||"update operation failed")
    }
    finally{

    }
  }

  const fields = [
    { label: 'Full Name', name: 'username', icon: FiUser },
    { label: 'Email Address', name: 'email', icon: FiMail },
    { label: 'Phone Number', name: 'phone', icon: FiPhone },
    { label: 'Date of Birth', name: 'dateOfBirth', type: 'date', icon: FiUser },
    { label: 'Gender', name: 'gender', icon: FiUser },
    { label: 'Address', name: 'address', icon: FiMapPin }
  ]

  return (
    <div>

      {/* Heading */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-[#191817]">
            My Profile
          </h1>
          <div className="mt-3 h-1 w-16 rounded-full bg-[#967052]" />
          <p className="mt-3 text-sm text-[#82776D]">
            Manage your personal information.
          </p>
        </div>

        {!isEditing && (
          <button
            onClick={() => setIsEditing(true)}
            className="flex items-center gap-2 rounded-lg bg-[#967052] px-5 py-3 text-white transition hover:bg-[#79563D]"
          >
            <FiEdit2 />
            Edit Profile
          </button>
        )}
      </div>

      {/* Profile Information */}
      <div className="mt-8 rounded-2xl border border-[#E5D9CD] bg-[#FAF7F2] p-5 sm:p-7">

        <h2 className="text-xl font-semibold text-[#191817]">
          Personal Information
        </h2>

        <p className="mt-1 text-sm text-[#82776D]">
          Your personal details and contact information.
        </p>

        <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2">

          {fields.map(({ label, name, type = 'text', icon: Icon }) => (

            <div key={name}>
              <label className="mb-2 block text-sm font-medium text-[#51473F]">
                {label}
              </label>

              <div className="flex items-center gap-3 rounded-xl border border-[#E5D9CD] bg-white px-4">

                <Icon className="shrink-0 text-[#967052]" />

                <input
                  type={type}
                  name={name}
                  value={profile[name]}
                  onChange={handleChange}
                  disabled={!isEditing}
                  className="w-full bg-transparent py-3 text-sm text-[#191817] outline-none disabled:cursor-default"
                />

              </div>
            </div>

          ))}

        </div>

        {/* Buttons */}
        {isEditing && (
          <div className="mt-8 flex flex-wrap justify-end gap-3">

            <button
              onClick={handleCancel}
              className="flex items-center gap-2 rounded-lg border border-[#D6C3B2] px-5 py-3 text-[#66594E] transition hover:bg-[#F0E7DC]"
            >
              <FiX />
              Cancel
            </button>

            <button
              onClick={handleSave}
              className="flex items-center gap-2 rounded-lg bg-[#967052] px-5 py-3 text-white transition hover:bg-[#79563D]"
            >
              <FiSave />
              Save Changes
            </button>

          </div>
        )}

      </div>

    </div>
  )
}

export default MyProfile
