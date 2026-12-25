import { toast } from "react-hot-toast";
import { serverUrl, fetchMode, perPage, reposUrl } from "../utils/constants";
import { RateLimitError, fetchGithub } from "./github";

interface IParams {
  user: string;
  repo: string;
}

/**
 * Function that fetch branches data from server
 * @param user github username
 * @param repo github repository
 * @returns an array with the branches of a repository, 100 at most
 */
export default async function getBranches(params: IParams) {
  try {
    const { user, repo } = params;
    let branches = [];

    if (fetchMode === "client") {
      branches = await fetchGithub(
        `${reposUrl}/${user}/${repo}/branches?${perPage}`,
        (data) => data.map((x: any) => x.name),
      );
    } else {
      const response = await fetch(`${serverUrl}/api/branches`, {
        method: "POST",
        body: JSON.stringify({ user: user, repo: repo }),
        headers: { "Content-Type": "application/json" },
      });
      const json = await response.json();
      branches = json?.branches;
    }

    return branches;
  } catch (error: any) {
    if (error instanceof RateLimitError) throw error;
    toast.error("No branches found");
    return [];
  }
}
