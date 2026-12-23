import { toast } from "react-hot-toast";
import { serverUrl, fetchMode, userUrl } from "../utils/constants";
import { RateLimitError, fetchGithub } from "./github";

interface IParams {
  user: string;
}

interface IUser {
  name: string;
  avatar_url: string;
  html_url: string;
}

/**
 * Function that fetch repositories data from server
 * @param user github username
 * @returns an array with all repositories of a user
 */
export default async function getUser(params: IParams): Promise<IUser> {
  let userData: IUser = { name: "", avatar_url: "", html_url: "" };
  try {
    const { user } = params;

    if (fetchMode === "client") {
      userData = await fetchGithub(`${userUrl}/${user}`, (data) => ({
        name: data.name,
        avatar_url: data.avatar_url,
        html_url: data.html_url,
      }));
    } else {
      const response = await fetch(`${serverUrl}/api/users`, {
        method: "POST",
        body: JSON.stringify({ user: user }),
        headers: { "Content-Type": "application/json" },
      });
      userData = await response.json();
    }

    return userData;
  } catch (error: any) {
    if (error instanceof RateLimitError) throw error;
    toast.error("No user found");
    return userData;
  }
}
