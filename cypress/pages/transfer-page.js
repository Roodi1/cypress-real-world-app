class TransferPage{
    selectorsList(){
        const selectors = {
            newTransferButton: "[data-test='nav-top-new-transaction']",
            contactList: ".MuiListItemAvatar-root",
            amountTransferField: "[data-test='transaction-create-amount-input']",
            noteTransferField: "[data-test='transaction-create-description-input']",
            sendMoneyButton: "[data-test='transaction-create-submit-payment']",
            userBalance: "[data-test='sidenav-user-balance']",
            successfullTransferCheck: "[data-test='alert-bar-success']",
            // using it as a placeholder since there's no fail message
            failTransferCheck: "[data-test='main']",
            //
            personalHistoryButton: "[data-test='nav-personal-tab']",
            transactionHistoryList: "[data-test='transaction-list']",
            emptyTransactionList: "[data-test='empty-list-header']",
        }
        return selectors
    }

    accessTransferPage() {
        cy.get(this.selectorsList().newTransferButton).click()
    }

    fillingTransferData(contactOrder, moneyAmount, noteTransfer) {
        cy.get(this.selectorsList().contactList).eq(contactOrder).click()
        cy.get(this.selectorsList().amountTransferField).type(moneyAmount)
        cy.get(this.selectorsList().noteTransferField).type(noteTransfer)
        
    }

    sendingMoney() {
        cy.get(this.selectorsList().sendMoneyButton).click()        
    }

    successfullTransactionCheck() {
        cy.get(this.selectorsList().successfullTransferCheck)
    }

    failTransactionCheck() {
        cy.get(this.selectorsList().failTransferCheck)
    }

    ownTransactionHistoryCheck() {
        cy.get(this.selectorsList().personalHistoryButton).click()
        cy.get(this.selectorsList().transactionHistoryList)
    }

    emptyOwnTransactionHistoryCheck() {
        cy.get(this.selectorsList().personalHistoryButton).click()
        cy.get(this.selectorsList().emptyTransactionList)
    }
}
export default TransferPage