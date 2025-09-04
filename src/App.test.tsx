import { render, screen, fireEvent, waitFor } from "@testing-library/react";
import App from "./App";
import { vi } from 'vitest';

test("renders learn react link", () => {

  // Arrange
  render(<App />);

  // Act
  const linkElement = screen.getByText(/Click on the Vite and React logos to learn more/i);

  // Assert
  expect(linkElement).toBeInTheDocument();
});

test("renders Vite logo", () => {

  // Arrange
  render(<App />);

  // Act
  const viteLogo = screen.getByAltText(/Vite logo/i);

  // Assert
  expect(viteLogo).toBeInTheDocument();
});

test("test counter button should be visible", () => {

  // Arrange
  render(<App />);

  // Act
  const counterElement = screen.getByRole("button", { name: /count is 0/i });

  // Assert
  expect(counterElement).toBeInTheDocument();
});

test("count increment", () => {

  // Arrange
  render(<App />);

  // Act
  const incrementButton = screen.getByRole("button", { name: /count is 0/i });
  fireEvent.click(incrementButton);
  const counterElement = screen.getByText(/count is 1/i);

  // Assert
  expect(counterElement).toBeInTheDocument();
});

test("continous clicking on button", () => {

  // Arrange
  render(<App />);
  let counter = 0;
  let nameOfTheButton = `count is ${counter}`;

  // Act
  for (let i = 0; i < 10; i++) {
    let incrementButton = screen.getByRole("button", { name: nameOfTheButton });
    fireEvent.click(incrementButton);
    counter++;
    nameOfTheButton = `count is ${counter}`;

    // Assert
    expect(incrementButton).toBeInTheDocument();
  }
});

test("mock the API data and check if it's there", async () => {

  // Arrange
  const mockData = {
    userId: 1000,
    id: 1010,
    title: "Aqib unit testing",
    completed: false
  };


  // Act
  global.fetch = vi.fn().mockResolvedValueOnce({
    ok: true,
    json: async () => mockData
  });


    render(<App />);

  // Assert
  expect(await screen.findByText(/1000/)).toBeInTheDocument();
  expect(await screen.findByText(/1010/)).toBeInTheDocument();
  expect(await screen.findByText(/Aqib unit testing/i)).toBeInTheDocument();
  expect(await screen.findByText(/false/i)).toBeInTheDocument();

});