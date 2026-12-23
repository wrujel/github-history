import { useCallback, useState } from "react";
import getCommits from "../services/getCommits";
import { toast } from "react-hot-toast";

const useCommits = (onError: (error: Error) => void) => {
  const [commits, setCommits] = useState([]);
  const [loadCommit, setLoadCommit] = useState(false);

  const getBranchCommits = useCallback(
    async (user: string, repo: string, branch: string) => {
      // Get commits from services
      try {
        setLoadCommit(true);
        const response = await getCommits({ user, repo, branch });
        if (!response) {
          toast.error("No commits found");
          setCommits([]);
          return;
        }
        setCommits(response);
      } catch (error: any) {
        onError(error);
        setCommits([]);
      } finally {
        setLoadCommit(false);
      }
    },
    [onError],
  );

  return { getBranchCommits, commits, setCommits, loadCommit, setLoadCommit };
};

export default useCommits;
