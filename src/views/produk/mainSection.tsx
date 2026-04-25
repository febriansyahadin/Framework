const MainSection = () => {
  return (
    <section className="bg-gray-100 py-16">
      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8 px-6">
        
        <div className="bg-white p-6 rounded-xl shadow-md hover:shadow-lg transition">
          <h3 className="text-xl font-semibold mb-2">Produk 1</h3>
          <p className="text-gray-600">Deskripsi singkat produk 1</p>
        </div>

        <div className="bg-white p-6 rounded-xl shadow-md hover:shadow-lg transition">
          <h3 className="text-xl font-semibold mb-2">Produk 2</h3>
          <p className="text-gray-600">Deskripsi singkat produk 2</p>
        </div>

        <div className="bg-white p-6 rounded-xl shadow-md hover:shadow-lg transition">
          <h3 className="text-xl font-semibold mb-2">Produk 3</h3>
          <p className="text-gray-600">Deskripsi singkat produk 3</p>
        </div>

      </div>
    </section>
  );
};

export default MainSection;