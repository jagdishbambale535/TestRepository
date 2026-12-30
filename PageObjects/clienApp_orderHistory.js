const { expect } = require('@playwright/test');

class OrderHistory {
    constructor(page) {
        this.page = page;
        this.orderRows = page.locator('tbody tr');
        this.orderSummaryId = page.locator('.col-text');
        this.billingEmail = page.locator('p.text').first();
        this.orderSummaryTitle = page.locator('.title');
    }

    async orderHistoryFindOrder(orderId, username, productName) {
        await this.orderRows.first().waitFor();

        let matchingRow;
        for (let i = 0; i < await this.orderRows.count(); i++) {
            const row = this.orderRows.nth(i);
            const rowOrderId = await row.locator('th').textContent();
            if (orderId.includes(rowOrderId.trim())) {
                matchingRow = row;
                break;
            }
        }

        expect(matchingRow, `Order ${orderId} should be present in order history`).toBeTruthy();
        await matchingRow.locator('button').first().click();

        const orderSummaryId = await this.orderSummaryId.textContent();
        expect(orderId.includes(orderSummaryId.trim())).toBeTruthy();

        const billingEmail = await this.billingEmail.textContent();
        expect(billingEmail).toContain(username);

        const orderSummaryTitle = await this.orderSummaryTitle.textContent();
        expect(orderSummaryTitle).toContain(productName);
    }
}

module.exports = { OrderHistory };