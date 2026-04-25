import { render, screen } from "@testing-library/react";
import TampilanProduk from "../../views/produk";

describe("ProductPage", () => {
  it("renders product list correctly", () => {
    const mockProducts = [
      {
        id: "1",
        name: "Laptop",
        price: 10000,
        image: "/test.png",
        category: "Elektronik",
      },
    ];

    const page = render(<TampilanProduk products={mockProducts} />);

    expect(screen.getByText("Daftar Produk")).toBeInTheDocument();
    expect(screen.getByText("Laptop")).toBeInTheDocument();
    expect(screen.getByText("Elektronik")).toBeInTheDocument();

    expect(screen.getByText("Laptop").textContent).toBe("Laptop");

    expect(page).toMatchSnapshot();
  });
});