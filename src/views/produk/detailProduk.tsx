import styles from "./produk.module.css";

interface DetailProdukProps {
  id?: string;
}

const DetailProduk = ({ id }: DetailProdukProps) => {
  return (
    <div className={styles.detailContainer}>
      <h1>Detail Produk</h1>
      <p>ID Produk: {id}</p>
    </div>
  );
};

export default DetailProduk;