import instance from "@/lib/axios/instance";
import { useQuery } from "@tanstack/react-query";

interface Profile {
  id: number;
  email: string;
  name: string;
}

const useProfile = () => {
  const { data: dataProfile } = useQuery({
    queryKey: ["profile"],
    queryFn: async (): Promise<Profile> => {
      const res = await instance.get("/auth/me");
      console.log(res.data);
      return res.data;
    },
    staleTime: 1000 * 60 * 5,
  });

  return { dataProfile };
};

export default useProfile;
