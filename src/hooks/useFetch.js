import { useEffect, useState } from "react";

function useFetch(url) {

  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {

    setLoading(true);
    setError("");

    fetch(url)
      .then((response) => {

        if (!response.ok) {
          throw new Error("Unable to fetch data");
        }

        return response.json();
      })
      .then((result) => {

        setData(result);
        setLoading(false);

      })
      .catch((error) => {

        setError(error.message);
        setLoading(false);

      });

  }, [url]);

  return {
    data,
    loading,
    error
  };
}

export default useFetch;