describe("Customer API Tests", () => {
  it("Should fetch all customers", async () => {
    const response = await fetch("/api/customers");
    expect(response.status).toBe(200);
  });
});
