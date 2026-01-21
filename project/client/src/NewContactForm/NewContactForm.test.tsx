import React from "react"
import { render, screen, fireEvent } from "@testing-library/react"
import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';

vi.mock("@mui/material", () => ({
  Button: (props: any) => <button {...props} />,
  TextField: (props: any) => <input {...props} />,
  Select: (props: any) => <select {...props}>{props.children}</select>,
  MenuItem: (props: any) => <option {...props}>{props.children}</option>
}))

import NewContactForm from "./NewContactForm"

const mockContact = { name: 'Alia', email: 'alia@example.com', phone: '555-456-7891', state: 'Illinois', company: 'Alia Inc' };

describe("NewContactForm", () => {

    beforeEach(() => {
        globalThis.fetch = vi.fn(() =>
          Promise.resolve({
            ok: true,
            json: () => Promise.resolve({}),
          })
        );
      });


  it("renders name and email input fields", () => {
    render(<NewContactForm />);

    const nameInput = screen.getByTestId("nameField");
    const emailInput = screen.getByTestId("emailField");
    const phoneInput = screen.getByTestId("phoneField");
    const stateInput = screen.getByTestId("stateField");
    const companyInput = screen.getByTestId("companyField");

    expect(nameInput).to.exist;
    expect(emailInput).to.exist;
    expect(phoneInput).to.exist;
    expect(stateInput).to.exist;
    expect(companyInput).to.exist;
  })

  it("renders submit button", () => {
    render(<NewContactForm />)
    const button = screen.getByRole("button", { name: /add contact/i })
    expect(button).not.toBeNull()
  })
  

  it('should call fetch with correct arguments', async () => {
    render(<NewContactForm />)
    fireEvent.change(screen.getByTestId("nameField"), {
        target: { value: 'Alia' },
      });
    fireEvent.change(screen.getByTestId("emailField"), {
        target: { value: 'alia@example.com' },
      });
    fireEvent.change(screen.getByTestId("phoneField"), {
        target: { value: '555-456-7891' },
      });
    fireEvent.change(screen.getByTestId("stateField"), {
        target: { value: 'Illinois' },
      });
    fireEvent.change(screen.getByTestId("companyField"), {
        target: { value: 'Alia Inc' },
      });

    const button = screen.getByRole("button", { name: /add contact/i })
    fireEvent.click(button);

    // Wait for the async fetch call
    await new Promise((r) => setTimeout(r, 0));

    expect(globalThis.fetch).toHaveBeenCalled();
    expect(globalThis.fetch).toHaveBeenCalledWith(
      'http://localhost:3001/contacts',
      {
        method: 'post',
        body: JSON.stringify(mockContact),
        headers: { 'Content-Type': 'application/json' }
      }
    );
  });


})