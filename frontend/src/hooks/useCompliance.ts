import { useEffect, useState } from "react";
import { Params } from "../types/filter";

export const useCompliance = (
  fetcher: (params: Params) => Promise<any>,
  filters: Params,
) => {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const load = async () => {
      setLoading(true);

      try {
        const result = await fetcher(filters);
        setData(result);
      } catch (error) {
        console.error(error);
      }

      setLoading(false);
    };
    load();
  }, [fetcher, filters]);

  return { data, loading };
};
