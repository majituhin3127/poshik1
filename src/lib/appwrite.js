// import { Client, Account, Storage, Databases } from "appwrite";

// const client = new Client();

// client
//   .setEndpoint(process.env.NEXT_PUBLIC_APPWRITE_ENDPOINT)
//   .setProject(process.env.NEXT_PUBLIC_APPWRITE_PROJECT_ID);

// export const account = new Account(client);
// export const bucket = new Storage(client);
// export const database = new Databases(client);



// export default client
import { Client, Account, Storage, Databases } from "appwrite";

const client = new Client();

client
  .setEndpoint(process.env.NEXT_PUBLIC_APPWRITE_ENDPOINT)
  .setProject(process.env.NEXT_PUBLIC_APPWRITE_PROJECT_ID);

export const account = new Account(client);
export const databases = new Databases(client);
export const bucket = new Storage(client);

export default client;
