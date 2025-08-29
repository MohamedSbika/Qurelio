import { useState } from 'react';
import {
  User,
  Mail,
  UserCheck,
  Crown,
  Edit3,
  Shield,
  Calendar,
  MapPin,
} from 'lucide-react';

type UserType = {
  email?: string;
  firstName?: string;
  lastName?: string;
  role?: string;
  avatar?: string;
  joinDate?: string;
  isVerified?: boolean;
};

export default function UserProfileContainer({ user }: { user?: UserType }) {
  const [isEditing, setIsEditing] = useState(false);
  const [hoveredField, setHoveredField] = useState<string | null>(null);

  if (!user) {
    return (
      <div className="min-h-[400px] flex items-center justify-center">
        <div className="text-center p-8 bg-gradient-to-br from-red-50 to-pink-50 rounded-2xl border border-red-200 shadow-lg">
          <div className="w-16 h-16 mx-auto mb-4 bg-red-100 rounded-full flex items-center justify-center">
            <User className="w-8 h-8 text-red-500" />
          </div>
          <h3 className="text-lg font-semibold text-red-700 mb-2">
            Profil non trouvé
          </h3>
          <p className="text-red-600">
            Aucune information utilisateur disponible.
          </p>
        </div>
      </div>
    );
  }

  const getRoleColor = (role?: string) => {
    switch (role?.toLowerCase()) {
      case 'admin':
        return 'from-purple-500 to-indigo-600';
      case 'moderator':
        return 'from-blue-500 to-cyan-600';
      case 'premium':
        return 'from-yellow-500 to-orange-600';
      default:
        return 'from-gray-500 to-slate-600';
    }
  };

  const getRoleIcon = (role?: string) => {
    switch (role?.toLowerCase()) {
      case 'admin':
        return Crown;
      case 'quality manager':
        return Shield;
      default:
        return UserCheck;
    }
  };

  const fields = [
    {
      id: 'email',
      label: 'Email Address',
      value: user.email,
      icon: Mail,
      type: 'email',
    },
    {
      id: 'firstName',
      label: 'First Name',
      value: user.firstName,
      icon: User,
      type: 'text',
    },
    {
      id: 'lastName',
      label: 'Last Name',
      value: user.lastName,
      icon: User,
      type: 'text',
    },
  ];

  const RoleIcon = getRoleIcon(user.role);

  return (
    <div className="max-w-2xl mx-auto p-6">
      {/* Header avec avatar et actions */}
      <div className="relative mb-8">
        <div className="absolute inset-0 bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 rounded-3xl opacity-10 blur-xl"></div>
        <div className="relative bg-white/80 backdrop-blur-sm rounded-3xl p-8 shadow-xl border border-white/20">
          <div className="flex items-start justify-between mb-6">
            <div className="flex items-center space-x-6">
              {/* Avatar */}
              <div className="relative">
                <div className="w-20 h-20 bg-gradient-to-br from-blue-500 to-purple-600 rounded-2xl flex items-center justify-center shadow-lg">
                  {user.avatar ? (
                    <img
                      src={user.avatar}
                      alt="Avatar"
                      className="w-full h-full rounded-2xl object-cover"
                    />
                  ) : (
                    <span className="text-2xl font-bold text-white">
                      {(user.firstName?.[0] || '') + (user.lastName?.[0] || '')}
                    </span>
                  )}
                </div>
                {user.isVerified && (
                  <div className="absolute -top-1 -right-1 w-6 h-6 bg-green-500 rounded-full flex items-center justify-center shadow-lg">
                    <UserCheck className="w-3 h-3 text-white" />
                  </div>
                )}
              </div>

              {/* Nom et rôle */}
              <div>
                <h1 className="text-2xl font-bold text-gray-900 mb-2">
                  {user.firstName && user.lastName
                    ? `${user.firstName} ${user.lastName}`
                    : user.email?.split('@')[0] || 'Utilisateur'}
                </h1>
                {user.role && (
                  <div
                    className={`inline-flex items-center space-x-2 px-4 py-2 rounded-full bg-gradient-to-r ${getRoleColor(user.role)} text-white shadow-lg`}
                  >
                    <RoleIcon className="w-4 h-4" />
                    <span className="text-sm font-medium capitalize">
                      {user.role}
                    </span>
                  </div>
                )}
              </div>
            </div>

            {/* Bouton d'édition */}
            <button
              onClick={() => setIsEditing(!isEditing)}
              className={`p-3 rounded-xl transition-all duration-300 ${
                isEditing
                  ? 'bg-purple-500 text-white shadow-lg scale-110'
                  : 'bg-gray-100 text-gray-600 hover:bg-gray-200 hover:scale-105'
              }`}
            >
              <Edit3 className="w-5 h-5" />
            </button>
          </div>

          {/* Date d'inscription */}
          {user.joinDate && (
            <div className="flex items-center space-x-2 text-sm text-gray-600 mb-6">
              <Calendar className="w-4 h-4" />
              <span>Membre depuis {user.joinDate}</span>
            </div>
          )}
        </div>
      </div>

      {/* Champs d'information */}
      <div className="space-y-4">
        {fields.map((field) => {
          const IconComponent = field.icon;
          const isEmpty = !field.value || field.value === 'Non spécifiée';

          return (
            <div
              key={field.id}
              className={`group relative transition-all duration-300 ${
                hoveredField === field.id ? 'transform scale-[1.02]' : ''
              }`}
              onMouseEnter={() => setHoveredField(field.id)}
              onMouseLeave={() => setHoveredField(null)}
            >
              <div
                className={`relative bg-white rounded-2xl p-6 shadow-lg border-2 transition-all duration-300 ${
                  hoveredField === field.id
                    ? 'border-blue-300 shadow-xl'
                    : 'border-gray-100 hover:border-gray-200'
                }`}
              >
                {/* Gradient de fond animé */}
                <div
                  className={`absolute inset-0 bg-gradient-to-r from-blue-50 to-purple-50 rounded-2xl opacity-0 transition-opacity duration-300 ${
                    hoveredField === field.id ? 'opacity-100' : ''
                  }`}
                ></div>

                <div className="relative flex items-center space-x-4">
                  {/* Icône */}
                  <div
                    className={`p-3 rounded-xl transition-all duration-300 ${
                      hoveredField === field.id
                        ? 'bg-blue-500 shadow-lg scale-110'
                        : 'bg-gray-100 group-hover:bg-gray-200'
                    }`}
                  >
                    <IconComponent
                      className={`w-5 h-5 transition-colors duration-300 ${
                        hoveredField === field.id
                          ? 'text-white'
                          : 'text-gray-600'
                      }`}
                    />
                  </div>

                  {/* Contenu */}
                  <div className="flex-1 min-w-0">
                    <label className="block text-sm font-medium text-gray-500 mb-1">
                      {field.label}
                    </label>
                    <div
                      className={`text-lg font-semibold transition-colors duration-300 ${
                        isEmpty ? 'text-gray-400' : 'text-gray-900'
                      }`}
                    >
                      {field.value || '—'}
                    </div>
                  </div>

                  {/* Indicateur de statut */}
                  <div
                    className={`w-2 h-8 rounded-full transition-all duration-300 ${
                      isEmpty
                        ? 'bg-gray-200'
                        : hoveredField === field.id
                          ? 'bg-green-400'
                          : 'bg-green-300'
                    }`}
                  ></div>
                </div>

                {/* Effet de brillance */}
                <div
                  className={`absolute inset-0 bg-gradient-to-r from-transparent via-white to-transparent opacity-0 transform translate-x-[-100%] transition-all duration-700 ${
                    hoveredField === field.id
                      ? 'opacity-20 translate-x-[100%]'
                      : ''
                  }`}
                  style={{ clipPath: 'polygon(0 0, 20% 0, 40% 100%, 0% 100%)' }}
                ></div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Footer avec statistiques */}
      
    </div>
  );
}
