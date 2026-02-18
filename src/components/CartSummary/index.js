// Write your code here
import './index.css'

const CartSummary = props => {
  const {cartList} = props

  const getTotalAmount = () => {
    let total = 0
    cartList.forEach(item => {
      total += item.price * item.quantity
    })
    return total
  }

  const totalAmount = getTotalAmount()
  const totalItems = cartList.length

  return (
    <div className="cart-summary-container">
      <h1 className="order-total">
        Order Total: <span className="total-amount">Rs {totalAmount}/-</span>
      </h1>
      <p className="total-items">{totalItems} Items in cart</p>
      <button type="button" className="checkout-btn">
        Checkout
      </button>
    </div>
  )
}

export default CartSummary
