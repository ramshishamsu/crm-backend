import request from "supertest";
import app from "../server.js";

describe("Auth API Tests", () => {
  it("Should register a new user", async () => {
    const res = await request(app)
      .post("/api/auth/register")
      .send({
        username: "testuser",
        password: "123456"
      });

    expect(res.statusCode).toBe(201);
  });
});
