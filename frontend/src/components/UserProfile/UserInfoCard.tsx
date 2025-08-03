// src/components/UserProfile/UserInfoCard.tsx
interface UserInfoCardProps {
  user: {
    email: string;
    role: string;
    isActive: boolean;
    verified: boolean;
  };
}

export default function UserInfoCard({ user }: UserInfoCardProps) {
  return (
    <div className="p-5 border border-gray-200 rounded-2xl dark:border-gray-800 lg:p-6">
      <div className="flex flex-col gap-6">
        <h4 className="text-lg font-semibold text-gray-800 dark:text-white/90">
          Account Details
        </h4>
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          <div>
            <p className="text-sm text-gray-500 dark:text-gray-400">Email</p>
            <p className="mt-1 text-gray-800 dark:text-white/90">{user.email}</p>
          </div>
          <div>
            <p className="text-sm text-gray-500 dark:text-gray-400">Role</p>
            <p className="mt-1 capitalize text-gray-800 dark:text-white/90">
              {user.role}
            </p>
          </div>
          <div>
            <p className="text-sm text-gray-500 dark:text-gray-400">Status</p>
            <p className="mt-1">
              {user.isActive ? (
                <span className="text-green-500">Active</span>
              ) : (
                <span className="text-red-500">Inactive</span>
              )}
            </p>
          </div>
          <div>
            <p className="text-sm text-gray-500 dark:text-gray-400">Verified</p>
            <p className="mt-1">
              {user.verified ? (
                <span className="text-green-500">Verified</span>
              ) : (
                <span className="text-red-500">Not Verified</span>
              )}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}