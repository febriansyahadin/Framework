import { render, screen } from "@testing-library/react";
import AppShell from "../../../components/layouts/appshell";

// ✅ Mock router
jest.mock("next/router", () => ({
  useRouter() {
    return {
      pathname: "/",
    };
  },
}));

// ✅ Mock Navbar (biar tidak error)
jest.mock("components/layouts/navbar", () => {
  return function MockNavbar() {
    return <div data-testid="navbar">Navbar</div>;
  };
});

describe("AppShell", () => {
  it("renders navbar and children correctly", () => {
    const page = render(
      <AppShell>
        <div data-testid="content">Content</div>
      </AppShell>
    );

    // getByTestId ✔
    expect(screen.getByTestId("navbar")).toBeInTheDocument();
    expect(screen.getByTestId("content")).toBeInTheDocument();

    // toBe ✔
    expect(screen.getByTestId("content").textContent).toBe("Content");

    // snapshot ✔
    expect(page).toMatchSnapshot();
  });
});