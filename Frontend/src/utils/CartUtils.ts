export const addDecimal = (num: any) => {
    return (Math.round(num * 100) / 100).toFixed(2)
}
export const UpdateCart = (state:any)=>{
    //   Calculate item price
            state.itemPrice = addDecimal( state.cartItems.reduce((acc: any, item: any) => acc + item.price * item.qty, 0));

            // Calculate shipping price
            state.shippingPrice = addDecimal(state.itemPrice > 100 ? 0 : 10);

            // Calculate Tax Price
            state.taxPrice = addDecimal(Number((0.15 * state.itemPrice)).toFixed(2));

            // calculate total price
            state.totalPrice = (
                Number(state.itemPrice) +
                Number(state.shippingPrice) +
                Number(state.taxPrice)
            ).toFixed(2);

          localStorage.setItem("cart", JSON.stringify(state))

          return state;
}