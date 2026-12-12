const createOrder=promise(cart);

createOrder(cart, function (orderId) {
  makePayment(orderId, function (paymentInfo) {
    shipOrder(paymentInfo, function (trackingInfo) {
      showTracking(trackingInfo, function () {
        console.log("Order complete");
      });
    });
  });
});

createOrder(cart)
  .then(function (orderId) {
    return makePayment(orderId);
  })
  .then(function (paymentInfo) {
    return shipOrder(paymentInfo);
  })
  .then(function (trackingInfo) {
    console.log(trackingInfo);
  })
  .catch(function (error) {
    console.error("The order failed:", error);
  });
