import { useQuery } from "@tanstack/react-query";
import { fetchJson } from "../../utils/fetchJson";

const FILE_URL = "/works.json";

export function useWorks() {
  const { data: works, isPending, error } = useQuery({
    queryKey: ["works"],
    queryFn: async () => {
      try {
        const data = await fetchJson(FILE_URL);
        const workData = data?.works || {};

        return Object.keys(workData).map((category) => ({
          category,
          items: workData[category].map((item) => ({
            name: item.name,
            url: item.url,
          })),
        }));
      } catch (cause) {
        throw new Error("Error fetching or parsing JSON file", { cause });
      }
    },
  });

  return { works, isLoading: isPending, error };
}
