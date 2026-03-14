import { useGetProfileQuery } from "@/store/Api/UserApi/UserApi";
import { User } from "@/types/Auth/Auth";

export const useGetUser = () => {
  const { data, isLoading, isError } = useGetProfileQuery({});
  const user = data?.data as User | undefined;
  const currentRoute =
    user?.role && user.role
      ? user.role === "SUPERADMIN"
        ? "/admin"
        : `/${user.role}`
      : "/login";
  return {
    loading: isLoading,
    error: isError,
    name: user?.name || "",
    role: user?.role || "",
    profileImage: user?.profileImage || "",
    email: user?.email || "",
    id: user?.id || "",
    status: user?.status || "",
    currentRoute,
    verification2FA: user?.verification2FA || false,
  };
};
