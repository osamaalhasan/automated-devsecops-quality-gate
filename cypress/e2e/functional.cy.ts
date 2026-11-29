describe("Juice Shop - functional smoke test", () => {
  it("loads the homepage", () => {
    cy.visit("/");
    cy.get("#homeButton").should("be.visible");
  });
});
