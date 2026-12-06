import { useQuery } from "@tanstack/react-query";
import { fetchJson } from "../../utils/fetchJson";

const FILE_URL = "/childrenParkProducts.json";
const DEFAULT_SIZE_DATA = [1, 1, 1, 1];

function formatItem(item) {
  const subUrls = item["sub-urls"]?.length ? item["sub-urls"] : [item.url];
  const sizeData = item["size-data"]?.length
    ? item["size-data"]
    : DEFAULT_SIZE_DATA;

  return {
    name: item.name,
    url: item.url,
    subUrls,
    sizeData,
    listData: item["list-data"] || [],
    isWood: Boolean(item.isWood),
  };
}

export function useChildrenParkProducts() {
  const { data: products, isPending, error } = useQuery({
    queryKey: ["childrenParkProducts"],
    queryFn: async () => {
      try {
        const data = await fetchJson(FILE_URL);
        const productData = data?.products || {};

        return Object.keys(productData).map((category) => ({
          category,
          items: productData[category].map(formatItem),
        }));
      } catch (cause) {
        throw new Error("Error fetching or parsing JSON file", { cause });
      }
    },
  });

  return { products, isLoading: isPending, error };
}
