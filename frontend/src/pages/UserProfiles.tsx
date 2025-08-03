// src/pages/UserProfiles.tsx
import PageBreadcrumb from "../components/common/PageBreadCrumb";
import PageMeta from "../components/common/PageMeta";
import UserProfileContainer from "../components/UserProfile/UserProfileContainer";
import { useMemo } from "react";

function parseJwt(token: string) {
  if (!token) return null;
  try {
    const base64Url = token.split('.')[1];
    const base64 = base64Url.replace(/-/g, '+').replace(/_/g, '/');
    const jsonPayload = decodeURIComponent(
      atob(base64)
        .split('')
        .map(c => '%' + ('00' + c.charCodeAt(0).toString(16)).slice(-2))
        .join('')
    );
    const payload = JSON.parse(jsonPayload);
    // S'assure que le payload contient bien firstName et lastName
    return {
      email: payload.email,
      firstName: payload.firstName || "",
      lastName: payload.lastName || "",
      role: payload.role,
    };
  } catch {
    return null;
  }
}

export default function UserProfiles() {
  // Get token from localStorage and decode user info
  const userInfo = useMemo(() => {
    const token = localStorage.getItem("token");
    return parseJwt(token || "");
  }, []);

  return (
    <>
      <PageMeta
        title="User Profile"
        description="User profile information and settings"
      />
      <PageBreadcrumb pageTitle="Profile" />
      <div className="rounded-2xl border border-gray-200 bg-white p-5 dark:border-gray-800 dark:bg-white/[0.03] lg:p-6">
        <h3 className="mb-5 text-lg font-semibold text-gray-800 dark:text-white/90 lg:mb-7">
          My Profile
        </h3>
        <UserProfileContainer user={userInfo} />
      </div>
    </>
  );
}