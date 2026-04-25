import { useRouter } from "next/router";
import {  useEffect, useState } from "react";
import useSWR from "swr";
import fetcher from "../../utlis/db/swr/fetcher";
import dynamic from "next/dynamic";
// const fetcher = (url: string) => fetch(url).then((res) => res.json());

const TampilanProduk = dynamic(
  () => import("../../views/produk"),
  {
    loading: () => <p>Loading...</p>,
  }
);

const kategori = () => {
  // const [isLogin, setIsLogin] = useState(false);
  // const { push } = useRouter();
  const { push } = useRouter();
  const [products, setProducts] = useState([]);
  // console.log("products:", products);
  // useEffect(() => {
  //   if (!isLogin) {
  //     push("/auth/login");
  //   }
  // },[]);


const { data, error, isLoading } = useSWR("/api/produk", fetcher);

  // useEffect(() => {
  //   fetch("/api/produk")
  //     .then((response) => response.json())
  //     .then((responsedata) => {
  //       setProducts(responsedata.data);
  //       // console.log("Data produk:", responsedata.data);
  //     })
  //     .catch((error) => {
  //       console.error("Error fetching produk:", error);
  //     });
  // }, []);

  return (
    <div>
      <TampilanProduk products={isLoading ? [] : data?.data} />
    </div>
  );
};

export default kategori;