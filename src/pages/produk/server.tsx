import TampilanProduk from "@/views/produk";
import { ProductType } from "../../types/products.type";

type ProdukType = {
    id: string;
    name: string;
    price: number;
    image: string;
    category: string;
};

const HalamanProdukServer = (props: { products: ProdukType[] }) => {
    const { products } = props;
    return (
        <div>
            <h1 className="text-4xl font-bold">Halaman Produk Server</h1>
            <TampilanProduk products={products} />
        </div>
    );
};

export default HalamanProdukServer;

//fungsi getserverprops akan di panggil setiap kali halaman ini diakses, dan akan mengambil data produk dari API sebelum merender halaman.

export async function getServerSideProps() {
    const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/produk`);
    const respone = await res.json();
    //console.log("Data produk yang diambil dari API:", response);
    return {
        props: {
            products: respone.data, //pastikan untuk memberikan nilai default jika data tidak tersedia
        },
    };
}