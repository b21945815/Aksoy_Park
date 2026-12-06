import { useQuery } from "@tanstack/react-query";
import { fetchJson } from "../../utils/fetchJson";

const FILE_URL = "/examples.json";

export function useExamples() {
  const { data: examples, isPending, error } = useQuery({
    queryKey: ["examples"],
    queryFn: async () => {
      try {
        const data = await fetchJson(FILE_URL);
        const imageData = data?.examples?.example || [];

        return imageData.map((item) => ({
          name: item.name,
          url: item.url,
        }));
      } catch (cause) {
        throw new Error("Error fetching or parsing JSON file", { cause });
      }
    },
  });

  return { examples, isLoading: isPending, error };
}
