import { readContacts } from '../utils/readContacts.js';
import { writeContacts } from '../utils/writeContacts.js';


export const removeLastContact = async () => {
    const prevContacts = await readContacts();
    const updatedContacts = prevContacts.slice(0, prevContacts.length - 1);
    await writeContacts(updatedContacts);
 };

removeLastContact();
