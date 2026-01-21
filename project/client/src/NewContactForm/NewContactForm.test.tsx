import React from "react"
import { render, screen, fireEvent } from "@testing-library/react"
import { describe, it, expect, vi } from "vitest"

// Mock MUI components before importing your component
vi.mock("@mui/material", () => ({
  Button: (props: any) => <button {...props} />,
  TextField: (props: any) => <input {...props} />,
}))

import NewContactForm from "./NewContactForm"

describe("NewContactForm", () => {
  it("renders name and email input fields", () => {
    render(<NewContactForm />);

    const nameInput = screen.getByTestId("nameField");
    const emailInput = screen.getByTestId("emailField");

    expect(nameInput).to.exist;
    expect(emailInput).to.exist;
  })

  it("renders submit button", () => {
    render(<NewContactForm />)
    const button = screen.getByRole("button", { name: /add contact/i })
    expect(button).not.toBeNull()
  })
})