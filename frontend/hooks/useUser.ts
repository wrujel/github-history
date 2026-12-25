import { useRef, useState } from "react";
import toast from "react-hot-toast";
import getUser from "../services/getUsers";

const useUser = (onError: (error: Error) => void) => {
  const [user, setUser] = useState("");
  const [loadUser, setLoadUser] = useState(false);
  const previousUser = useRef(user);

  // Validate user. A name still being typed is not too short yet, so that says
  // nothing until the user asks for the search.
  const validateUser = (user: string, { typing = false } = {}) => {
    if (typing && user.length < 3) return false;

    if (user === "") {
      toast.error("Please enter a username");
      return false;
    }

    if (user.match(/[^a-zA-Z0-9-]/)) {
      toast.error("Please enter only letters, numbers and hyphens");
      return false;
    }

    return true;
  };

  const getUserData = async (user: string): Promise<boolean> => {
    // Get repos from services
    try {
      setLoadUser(true);
      previousUser.current = user;
      const response = await getUser({ user });

      // Not the name: many users leave it empty
      if (!response.html_url) {
        toast.error("No user found");
        return false;
      }
      return true;
    } catch (error: any) {
      onError(error);
      return false;
    } finally {
      setLoadUser(false);
    }
  };

  return { user, setUser, validateUser, getUserData, loadUser };
};

export default useUser;
