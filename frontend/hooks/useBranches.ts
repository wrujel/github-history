import { useState } from "react";
import getBranches from "../services/getBranches";
import { toast } from "react-hot-toast";

const useBranches = (onError: (error: Error) => void) => {
  const [branch, setBranch] = useState("");
  const [branches, setBranches] = useState([]);
  const [loadBranch, setLoadBranch] = useState(false);

  const getRepoBranches = async (
    user: string,
    repo: string,
  ): Promise<string> => {
    // Get branches from services
    try {
      setLoadBranch(true);
      const response = await getBranches({ user, repo });

      if (!response) {
        toast.error("No branches found");
        setBranches([]);
        setBranch("");
        return "";
      }
      setBranches(response);
      setBranch(response[0]);
      return response[0];
    } catch (error: any) {
      onError(error);
      setBranches([]);
      setBranch("");
      return "";
    } finally {
      setLoadBranch(false);
    }
  };

  return {
    getRepoBranches,
    branches,
    setBranches,
    branch,
    setBranch,
    loadBranch,
    setLoadBranch,
  };
};

export default useBranches;
