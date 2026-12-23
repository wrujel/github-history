import { useState } from "react";
import getRepos from "../services/getRepos";
import { toast } from "react-hot-toast";

const useRepos = (onError: (error: Error) => void) => {
  const [repo, setRepo] = useState("");
  const [repos, setRepos] = useState([]);
  const [loadRepo, setLoadRepo] = useState(false);

  const getUserRepos = async (user: string): Promise<string> => {
    // Get repos from services
    try {
      setLoadRepo(true);
      const response = await getRepos({ user });
      if (!response) {
        toast.error("No repositories found");
        setRepos([]);
        setRepo("");
        return "";
      }
      setRepos(response);
      setRepo(response[0]);
      return response[0];
    } catch (error: any) {
      onError(error);
      setRepos([]);
      setRepo("");
      return "";
    } finally {
      setLoadRepo(false);
    }
  };

  return {
    getUserRepos,
    repos,
    setRepos,
    repo,
    setRepo,
    loadRepo,
  };
};

export default useRepos;
