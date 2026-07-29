import path from "path";
import dotenv from "dotenv";
import axios, { AxiosInstance, AxiosResponse } from "axios";

dotenv.config({ path: path.resolve(__dirname, "../../.env") });

const API_KEY = process.env.REQRES_API_KEY;

if (!API_KEY) {
  throw new Error("REQRES_API_KEY is not set in the environment");
}

export class ReqresClient {
  private client: AxiosInstance;

  constructor() {
    this.client = axios.create({
      baseURL: "https://reqres.in/api",
      timeout: 5000,
      validateStatus: (status) => status >= 200 && status < 500,
      headers: {
        "Content-Type": "application/json",
        "x-api-key": API_KEY
      }
    });
  }

  async getUsers(): Promise<AxiosResponse> {
  return this.client.get("/users");
}

  async getUser(userId: string): Promise<AxiosResponse> {
    return this.client.get(`/users/${userId}`);
  }

  async createUser(name: string, job: string): Promise<AxiosResponse> {
    return this.client.post("/users", { name, job });
  }

  async updateUser(userId: string, name: string, job: string): Promise<AxiosResponse> {
    return this.client.put(`/users/${userId}`, { name, job });
  }

  async deleteUser(userId: string): Promise<AxiosResponse> {
    return this.client.delete(`/users/${userId}`);
  }
}
