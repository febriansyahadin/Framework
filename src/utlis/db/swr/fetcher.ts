const fetcher = async (url: string) => {
  const res = await fetch(url);

  if (!res.ok) {
    throw new Error("Gagal fetch data");
  }

  return res.json();
};

export default fetcher;