// pages/produk/[id].tsx

import { useRouter } from "next/router";
import fetcher from "@/utlis/db/swr/fetcher";
import useSWR from "swr";
import DetailProduct from "../../views/DetailProduct";
import { ProductType } from "../../types/products.type";

const HalamanProduk = ({ product }: { product: ProductType }) => {
{/digunakan client-side rendering/}
//   // const { query } = useRouter();
//   // const { id } = query;
//   const { query } = useRouter();
//   const{data,error,isLoading} = useSWR(`/api/products/${query.produk}`,fetcher);

// console.log(data);

//   return (
//     <div>
//       <DetailProduct product ={isLoading ? [] : data.data} />
//       </div>
//   );
// };
return (
  <div>
    <DetailProduct product={product} />
  </div>
)
};
export default HalamanProduk;
//  fungsi getServerSideProps akan di pangglil setiap kali halaman ini diakses , dan akan mengambil data produk dari API sebelum merender halaman 
{/digunakan server-side rendering/}
export async function getServerSideProps({ params }: { params: { produk: string } }) {
  const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/produk/${params.produk}`);
  const respone = await res.json();
  //console.log("Data produk yang di ambil dari API:", respone);
  return {
    props: {
      product: respone.data, // pastikan untuk memberikan nilai default jika data tidak tersedia 
    },
  };
}
// {/digunakan static-site generation/}
// export async function getStaticPaths() {
//   const res = await fetch(`http://localhost:3000/api/produk`);
//   const respone = await res.json();

//   const paths = respone.data.map((produk: ProductType) => ({
//     params: { produk: produk.id }

//   }))
//   //console.log("Paths yang dihasilkan produk :", paths); //debugging: tampilan paths yang dihasilkan 
//   return {
//     paths,
//     fallback: false
//   }
// }
//   export async function getStaticProps({ params }: { params: { produk: string } }) {
//     const res = await fetch(`http://localhost:3000/api/produk/${params.produk}`);
//     // const respone = await res.json();
//     const respone: { data: ProductType } = await res.json();

//     //comsole.log("data produk yang diambil dari API :", respone);
//     return {
//       props: {
//         product: respone.data,
//       },
//     };
//   }
