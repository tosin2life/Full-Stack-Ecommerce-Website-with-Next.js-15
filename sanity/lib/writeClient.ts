import { createClient } from "next-sanity";
import { apiVersion, dataset, projectId } from "../env";

// Client with write permissions for server-side operations
export const writeClient = createClient({
  projectId,
  dataset,
  apiVersion,
  useCdn: false, // Must be false for write operations
  token: process.env.SANITY_API_WRITE_TOKEN, // Add write token
});
