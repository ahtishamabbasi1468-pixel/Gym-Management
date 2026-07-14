import { useState } from 'react';
import DashboardSidebar from '../../components/DashboardSidebar';
import { useAuth } from '../../hooks/useAuth';
import { useToast } from '../../components/NotificationToast';
import {
  User, Phone, Ruler, Weight, Target,
  Briefcase, Award, FileText, Image, Calendar,
  Edit2, Save, X, Dumbbell
} from 'lucide-react';

export default function Profile() {
  const { currentUser, updateProfile } = useAuth();
  const { addToast } = useToast();
  const [isEditing, setIsEditing] = useState(false);

  const isTrainer = currentUser?.role === 'trainer';

  const [form, setForm] = useState({
    image: currentUser?.image || '',
    age: currentUser?.age || '',
    height: currentUser?.height || '',
    weight: currentUser?.weight || '',
    goal: currentUser?.goal || '',
    phone: currentUser?.phone || '',
    experience: currentUser?.experience || '',
    specialization: Array.isArray(currentUser?.specialization)
      ? currentUser.specialization.join(', ')
      : currentUser?.specialization || '',
    bio: currentUser?.bio || '',
    certifications: Array.isArray(currentUser?.certifications)
      ? currentUser.certifications.join(', ')
      : currentUser?.certifications || '',
    membership: currentUser?.membership || 'Basic',
  });

  const handleChange = (field, value) => {
    setForm((prev) => ({ ...prev, [field]: value }));
  };

  const handleSave = () => {
    const updates = {
      image: form.image,
      age: form.age ? Number(form.age) : undefined,
      height: form.height ? Number(form.height) : undefined,
      weight: form.weight ? Number(form.weight) : undefined,
      goal: form.goal,
      phone: form.phone,
      experience: form.experience,
      specialization: form.specialization
        .split(',')
        .map((s) => s.trim())
        .filter(Boolean),
      bio: form.bio,
      certifications: form.certifications
        .split(',')
        .map((s) => s.trim())
        .filter(Boolean),
      membership: form.membership,
    };

    // Remove undefined values
    Object.keys(updates).forEach((key) => {
      if (updates[key] === undefined) delete updates[key];
    });

    updateProfile(updates);
    addToast('Profile updated successfully!', 'success');
    setIsEditing(false);
  };

  const handleCancel = () => {
    setForm({
      image: currentUser?.image || '',
      age: currentUser?.age || '',
      height: currentUser?.height || '',
      weight: currentUser?.weight || '',
      goal: currentUser?.goal || '',
      phone: currentUser?.phone || '',
      experience: currentUser?.experience || '',
      specialization: Array.isArray(currentUser?.specialization)
        ? currentUser.specialization.join(', ')
        : currentUser?.specialization || '',
      bio: currentUser?.bio || '',
      certifications: Array.isArray(currentUser?.certifications)
        ? currentUser.certifications.join(', ')
        : currentUser?.certifications || '',
      membership: currentUser?.membership || 'Basic',
    });
    setIsEditing(false);
  };

  const avatarUrl = currentUser?.image || 'https://images.unsplash.com/photo-1633332755192-727a05c4013d?w=200&h=200&fit=crop';

  const InfoRow = ({ icon, label, value, color = 'text-[#ff6b35]' }) => {
    const IconComp = icon;
    return (
      <div className="flex items-center gap-4 py-3 border-b border-[#2a2a2a]/50 last:border-0">
        <div className={`w-10 h-10 rounded-lg bg-[#1a1a1a] flex items-center justify-center ${color}`}>
          {IconComp && <IconComp className="w-5 h-5" />}
        </div>
        <div className="flex-1">
          <div className="text-[#a0a0a0] text-xs uppercase tracking-wider">{label}</div>
          <div className="text-white font-medium">{value || <span className="text-[#555]">Not set</span>}</div>
        </div>
      </div>
    );
  };

  const InputField = ({ label, field, type = 'text', placeholder, icon }) => {
    const IconComp = icon;
    return (
      <div>
        <label className="text-[#a0a0a0] text-xs uppercase tracking-wider block mb-2 flex items-center gap-2">
          {IconComp && <IconComp className="w-3.5 h-3.5 text-[#ff6b35]" />}
          {label}
        </label>
        <input
          type={type}
          value={form[field]}
          onChange={(e) => handleChange(field, e.target.value)}
          placeholder={placeholder}
          className="input-gym w-full"
        />
      </div>
    );
  };

  const TextAreaField = ({ label, field, placeholder, rows = 3 }) => (
    <div>
      <label className="text-[#a0a0a0] text-xs uppercase tracking-wider block mb-2">{label}</label>
      <textarea
        value={form[field]}
        onChange={(e) => handleChange(field, e.target.value)}
        placeholder={placeholder}
        rows={rows}
        className="input-gym w-full resize-none"
      />
    </div>
  );

  return (
    <div className="flex min-h-screen bg-[#0a0a0a]">
      <DashboardSidebar />
      <main className="flex-1 p-8">
        <div className="flex items-center justify-between mb-8">
          <h1 className="text-3xl font-black uppercase">
            My <span className="text-gradient">Profile</span>
          </h1>
          {!isEditing ? (
            <button
              onClick={() => setIsEditing(true)}
              className="btn-primary flex items-center gap-2"
            >
              <Edit2 className="w-4 h-4" /> Edit Profile
            </button>
          ) : (
            <div className="flex gap-3">
              <button onClick={handleCancel} className="btn-secondary flex items-center gap-2">
                <X className="w-4 h-4" /> Cancel
              </button>
              <button onClick={handleSave} className="btn-primary flex items-center gap-2">
                <Save className="w-4 h-4" /> Save
              </button>
            </div>
          )}
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Left Card - Avatar & Basic Info */}
          <div className="card-gym text-center">
            <div className="relative inline-block mb-4">
              <img
                src={avatarUrl}
                alt={currentUser?.name}
                className="w-28 h-28 rounded-full mx-auto object-cover border-3 border-[#ff6b35]"
              />
              <div className="absolute -bottom-1 -right-1 w-8 h-8 rounded-full bg-[#ff6b35] flex items-center justify-center text-white text-xs font-bold uppercase">
                {currentUser?.role === 'trainer' ? 'TR' : 'US'}
              </div>
            </div>
            <h2 className="text-xl font-bold text-white">{currentUser?.name}</h2>
            <p className="text-[#a0a0a0] text-sm">{currentUser?.email}</p>
            <div className="mt-4 inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-[#1a1a1a] border border-[#2a2a2a]">
              <Dumbbell className="w-3.5 h-3.5 text-[#ff6b35]" />
              <span className="text-[#a0a0a0] text-xs uppercase">
                {currentUser?.membership || 'Basic'} Member
              </span>
            </div>
            <div className="mt-4 text-[#555] text-xs">
              Joined: {currentUser?.joinDate || 'N/A'}
            </div>
          </div>

          {/* Right Card - Details */}
          <div className="lg:col-span-2">
            {!isEditing ? (
              <div className="card-gym">
                <h3 className="text-lg font-bold text-white uppercase mb-6 flex items-center gap-2">
                  <User className="w-5 h-5 text-[#ff6b35]" /> Profile Details
                </h3>
                <div className="grid sm:grid-cols-2 gap-x-6">
                  <InfoRow icon={Phone} label="Phone" value={currentUser?.phone} />
                  <InfoRow icon={Calendar} label="Age" value={currentUser?.age ? `${currentUser.age} years` : ''} />
                  <InfoRow icon={Ruler} label="Height" value={currentUser?.height ? `${currentUser.height} cm` : ''} />
                  <InfoRow icon={Weight} label="Weight" value={currentUser?.weight ? `${currentUser.weight} kg` : ''} />
                  <InfoRow icon={Target} label="Goal" value={currentUser?.goal} />

                  {isTrainer && (
                    <>
                      <InfoRow icon={Briefcase} label="Experience" value={currentUser?.experience} />
                      <InfoRow icon={Award} label="Specializations" value={Array.isArray(currentUser?.specialization) ? currentUser.specialization.join(', ') : currentUser?.specialization} />
                      <InfoRow icon={FileText} label="Bio" value={currentUser?.bio} />
                      <InfoRow icon={Award} label="Certifications" value={Array.isArray(currentUser?.certifications) ? currentUser.certifications.join(', ') : currentUser?.certifications} />
                    </>
                  )}
                </div>

                {currentUser?.bio && !isTrainer && (
                  <div className="mt-6 pt-6 border-t border-[#2a2a2a]">
                    <div className="text-[#a0a0a0] text-xs uppercase mb-2">Bio</div>
                    <p className="text-white text-sm leading-relaxed">{currentUser.bio}</p>
                  </div>
                )}
              </div>
            ) : (
              <div className="card-gym space-y-5">
                <h3 className="text-lg font-bold text-white uppercase mb-2 flex items-center gap-2">
                  <Edit2 className="w-5 h-5 text-[#ff6b35]" /> Edit Profile
                </h3>

                <InputField
                  label="Profile Image URL"
                  field="image"
                  placeholder="https://images.unsplash.com/..."
                  icon={Image}
                />

                <div className="grid sm:grid-cols-2 gap-4">
                  <InputField label="Phone" field="phone" placeholder="+92 300 1234567" icon={Phone} />
                  <InputField label="Age (years)" field="age" type="number" placeholder="25" icon={Calendar} />
                </div>

                <div className="grid sm:grid-cols-2 gap-4">
                  <InputField label="Height (cm)" field="height" type="number" placeholder="180" icon={Ruler} />
                  <InputField label="Weight (kg)" field="weight" type="number" placeholder="75" icon={Weight} />
                </div>

                <InputField label="Fitness Goal" field="goal" placeholder="Build Muscle & Lose Fat" icon={Target} />

                {isTrainer && (
                  <>
                    <InputField
                      label="Experience"
                      field="experience"
                      placeholder="e.g. 5+ Years"
                      icon={Briefcase}
                    />
                    <InputField
                      label="Specializations (comma separated)"
                      field="specialization"
                      placeholder="Bodybuilding, Strength Training, Yoga"
                      icon={Award}
                    />
                    <TextAreaField
                      label="Bio"
                      field="bio"
                      placeholder="Tell us about yourself..."
                      rows={4}
                    />
                    <InputField
                      label="Certifications (comma separated)"
                      field="certifications"
                      placeholder="NASM-CPT, IFBB Pro, CrossFit L3"
                      icon={Award}
                    />
                  </>
                )}

                {!isTrainer && (
                  <TextAreaField
                    label="Bio"
                    field="bio"
                    placeholder="Tell us about your fitness journey..."
                    rows={3}
                  />
                )}
              </div>
            )}
          </div>
        </div>
      </main>
    </div>
  );
}

