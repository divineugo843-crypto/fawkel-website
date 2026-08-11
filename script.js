function orderProduct(button, productName) {

    const card = button.closest(".product");

    const colour =
        card.querySelector(".colour").value;

    const length =
        card.querySelector(".length").value;


    const message =
        "Hello Fawkel Enterprise!\n\n" +

        "I would like to order:\n" +

        "Product: " +
        productName +

        "\nColour: " +
        colour +

        "\nLength: " +
        length;


    window.open(
        "https://wa.me/23288787460?text=" +
        encodeURIComponent(message),

        "_blank"
    );
}