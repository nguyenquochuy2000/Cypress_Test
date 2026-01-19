class PhotoDetailPage {
    hoverUserAvatar() {
        cy.get('div[data-testid="photos-route"] img').first()
            .trigger("mouseenter");
    }

    viewProfile() {
        cy.contains("View profile").should('be.visible').click();
    }

    clickBookmark() {
        cy.contains('button', 'Bookmark')
            .should('be.visible')
            .click();
    }

    verifyBookmarked() {
        cy.get('button[aria-label="Remove Bookmark"]').should('exist');
    }

    removeBookmark() {
        cy.get('button[aria-label="Remove Bookmark"]').should('exist').click();
    }
}

export default PhotoDetailPage;
