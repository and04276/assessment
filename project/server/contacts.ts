import Handlebars from "handlebars";
import sqlite3 from "sqlite3";
import { db } from './db-setup';


const TEMPLATE = `
<h1>New Customer Added</h1>
<p>A new customer has registered for the app with the following contact information:</p>
<ul>
  <li>Name: {{name}}</li>
  <li>Email: {{email}}</li>
  <li>Phone: {{phone}}</li>
  <li>State: {{state}}</li>
  <li>Company: {{company}}</li>
</ul>
`;

export interface Contact {
  name: string;
  email: string;
  phone: string;
  state: string;
  company: string;
}

const contacts: Array<Contact> = [
  {
    name: "Alice",
    email: "alice@example.com",
    phone: "555-555-5555",
    state: 'Minnesota',
    company: 'Google'
  },
  {
    name: "Bob",
    email: "bob@example.com",
    phone: "555-555-5555",
    state: 'Minnesota',
    company: 'Google'
  },
];

export function getAllContacts(): Array<Contact> {
  return contacts;
}

export function addNewContact(contact: Contact): Contact {
  db.run(
    `INSERT INTO contacts (name,email,phone,state,company) VALUES (?,?,?,?,?)`,
    [contact.name, contact.email, contact.phone, contact.state, contact.company]
  );
  contacts.push(contact);
  notifyContactAdded(contact);
  return contact;
}

function notifyContactAdded(contact: Contact) {
  const template = Handlebars.compile(TEMPLATE);
  const emailMessage = template(contact);
  sendMail(emailMessage);
}

function sendMail(message: string) {
  // NOTE: pretend that this function actually sends an email to marketing
  console.info(`Sending Email to Marketing:\n${message}`);
}

