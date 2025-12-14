import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import MyComponent from "./MyComponent";

describe("MyComponent TDD demo", () => {
  test("renders component", () => {
    render(<MyComponent />);
    expect(screen.getByText("Register Form")).toBeInTheDocument();
  });

  test("updates state when input changes", async () => {
    const user = userEvent.setup();
    render(<MyComponent />);

    const input = screen.getByLabelText("register-input");
    await user.type(input, "myValue");

    expect(screen.getByLabelText("input-value"))
      .toHaveTextContent("myValue");
  });

  test("matches snapshot", () => {
    const { asFragment } = render(<MyComponent />);
    expect(asFragment()).toMatchSnapshot();
  });
});