describe("Navbar", () => {
    beforeEach(() => {
        cy.visit("/");
    });

    it("should exist", () => {
        cy.get("#navbar").should("exist");
    });

    it("should contain Home item", () => {
        cy.getBySel("navbar-home").should("exist").and("be.visible");
    });

    it("should toggle the menu on mobile", () => {
        cy.viewport("iphone-x");
        // Astro removes the "ssr" attribute once the component is hydrated.
        cy.get("#navbar").closest("astro-island").should("not.have.attr", "ssr");
        cy.getBySel("navbar-publications").should("not.be.visible");

        cy.get("#navbar button").click();
        cy.getBySel("navbar-publications").should("be.visible");
        // The open menu must not run off the right edge of the screen.
        cy.get("#navbar ul").should(($menu) => {
            const page = $menu[0].ownerDocument.documentElement;
            expect($menu[0].getBoundingClientRect().right).to.be.at.most(page.clientWidth);
        });

        cy.get("#navbar button").click();
        cy.getBySel("navbar-publications").should("not.be.visible");
    });
});
