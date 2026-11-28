document.addEventListener("DOMContentLoaded", () => {
    const checkoutPanel = document.querySelector("#checkout-panel");

    // Stop here on pages that don't have the checkout.
    if (!checkoutPanel) return;

    const quantity = document.querySelector("#quantity");
    const delivery = document.querySelector("#delivery-method");
    const addressFields = document.querySelector("#address-fields");
    const result = document.querySelector("#checkout-result");
    const placeOrder = document.querySelector("#place-order");

    const updateSummary = () => {
        const count = Math.min(10, Math.max(1, Number(quantity.value) || 1));
        const deliveryFee = delivery.value === "local" ? 80 : 0;

        document.querySelector("#quantity-label").textContent = count;
        document.querySelector("#items-total").textContent = `R${count * 350}`;
        document.querySelector("#delivery-total").textContent =
            deliveryFee === 0 ? "Free" : `R${deliveryFee}`;
        document.querySelector("#delivery-label").textContent =
            delivery.selectedOptions[0].text;
        document.querySelector("#order-total").textContent =
            `R${count * 350 + deliveryFee}`;

        const needsAddress = delivery.value === "local";
        addressFields.hidden = !needsAddress;

        addressFields.querySelectorAll("input").forEach((field) => {
            field.required = needsAddress;
        });
    };

    quantity.addEventListener("input", updateSummary);
    delivery.addEventListener("change", updateSummary);
    updateSummary();

    document.querySelector("#porosity").addEventListener("change", (event) => {
        const tips = {
            low: "Sample tip: try applying a small amount of product to damp hair.",
            medium: "Sample tip: keep a simple routine and adjust based on how your hair feels.",
            high: "Sample tip: try layering moisture and sealing it in with a suitable product."
        };

        document.querySelector("#porosity-tip").textContent =
            tips[event.target.value] ||
            "Choose a porosity type to see a sample care tip.";
    });

    placeOrder.addEventListener("click", () => {
        const requiredFields = Array.from(
            document.querySelectorAll(
                "#checkout-panel [required], #quantity[required]"
            )
        );

        const invalidField = requiredFields.find(
            (field) => !field.checkValidity()
        );

        if (invalidField) {
            invalidField.reportValidity();
            invalidField.focus();
            return;
        }

        const name = document.querySelector("#customer-name").value.trim();
        const payment = document.querySelector(
            'input[name="payment"]:checked'
        ).value;

        result.textContent =
            `Sample order complete, ${name}. Payment option: ${payment}. ` +
            "No order was sent and no payment was taken.";
        result.hidden = false;
        result.focus();
    });
});
