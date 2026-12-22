describe("Privacy policy", () => {
    beforeEach(() => {
        cy.visit("/");
    });

    it("should open and close", () => {
        cy.get('[data-cy="title-privacy-policy"]').should("not.exist");

        // The component hydrates once it is visible; Astro then removes the "ssr" attribute.
        cy.get('[data-cy="open-privacy-policy"]').scrollIntoView();
        cy.get('[data-cy="open-privacy-policy"]')
            .closest("astro-island")
            .should("not.have.attr", "ssr");

        // open modal
        cy.get('[data-cy="open-privacy-policy"]').click();
        cy.get('[data-cy="title-privacy-policy"]').should("be.visible");

        // close modal
        cy.get('[data-cy="close-privacy-policy"]').click();
        cy.get('[data-cy="title-privacy-policy"]').should("not.exist");
        cy.get('[data-cy="close-privacy-policy"]').should("not.exist");
    });
});
