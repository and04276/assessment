import { useState } from "react";
import { Contact } from "./Contact";
import { Button, TextField, Select,  MenuItem} from "@mui/material";
import "./NewContactForm.css";

export default function NewContactForm() {
  const BASE_URL = "http://localhost:3001";

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  
  const [phone, setPhone] = useState("");
  const [state, setState] = useState("");
  const [company, setCompany] = useState("");

  const states = [
    'Alabama', 'Alaska', 'Arizona', 'Arkansas', 'California', 'Colorado', 'Connecticut',
    'Delaware', 'Florida', 'Georgia', 'Hawaii', 'Idaho', 'Illinois', 'Indiana', 'Iowa',
    'Kansas', 'Kentucky', 'Louisiana', 'Maine', 'Maryland', 'Massachusetts', 'Michigan',
    'Minnesota', 'Mississippi', 'Missouri', 'Montana', 'Nebraska', 'Nevada', 'New Hampshire',
    'New Jersey', 'New Mexico', 'New York', 'North Carolina', 'North Dakota', 'Ohio',
    'Oklahoma', 'Oregon', 'Pennsylvania', 'Rhode Island', 'South Carolina', 'South Dakota',
    'Tennessee', 'Texas', 'Utah', 'Vermont', 'Virginia', 'Washington', 'West Virginia',
    'Wisconsin', 'Wyoming'
  ]

  async function saveContactData(contact: Contact) {
    const response = await fetch(`${BASE_URL}/contacts`, {
      method: "post",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(contact),
    });
  }


  return (
    <>
      <form onSubmit={async (event) => {
        event.preventDefault();

        console.info(event.target);
        const contact: Contact = {
          name: name,
          email: email,
          phone: phone,
          state: state,
          company: company
        };
        await saveContactData(contact);
      }}>
        <section>
          <TextField data-testid="nameField" variant="filled" id="name-text-field" name="name" label="Name" value={name} onChange={(evt) => {
            setName(evt.target.value);
          }} />
        </section>
        <section>
          <TextField  data-testid="emailField" variant="filled" id="email-text-field" name="email" label="Email" value={email} onChange={(evt) => {
            setEmail(evt.target.value);
          }} />
        </section>
        <section>
          <TextField data-testid="phoneField" variant="filled" id="phone-text-field" name="phone" label="Phone number" value={phone} onChange={(evt) => {
            setPhone(evt.target.value);
          }} />
        </section>
        <section>
          <Select data-testid="stateField" value={state} variant="filled" id="state-text-field" name="state" label="State" value={state} onChange={(evt) => {
            setState(evt.target.value);
          }} >
            {states.map((s) => (
            <MenuItem key={s} value={s}>
                {s}
              </MenuItem>
              ))}
        </Select>
        </section>
        <section>
          <TextField data-testid="companyField" variant="filled" id="company-text-field" name="company" label="Company" value={company} onChange={(evt) => {
            setCompany(evt.target.value);
          }} />
        </section>


        <Button variant="contained" type="submit">Add Contact</Button>
      </form>
    </>
  );
}
