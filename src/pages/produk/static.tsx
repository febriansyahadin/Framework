import TampilanProduk from "../../views/produk";
import { ProductType } from "../../types/products.type";

const HalamanProdukStatic = (props: { products: ProductType[] }) => {
    const { products } = props;
    return (
        <div>
            <h1 className="text-4xl font-bold">Halaman Produk Static</h1>
            <TampilanProduk products={products} />
        </div   >
    );
};

export default HalamanProdukStatic;

export async function getStaticProps() {
    const res = await fetch('http://127.0.0.1:3000/api/produk');
    //const response: ProductType[] = await res.json();
    const response: { data: ProductType[] } = await res.json();
    
    //comsole.log("Data produk yang diambil dari API:", response);
    return {
        props: {
            products: response.data, 
        },
        revalidate: 10, // revalidate data setiap 10 detik
    }
}