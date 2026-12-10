import PolicyLayout from '../components/PolicyLayout';

function ShippingPolicy() {
  return (
    <PolicyLayout title="Shipping & Delivery Policy">
      <section className="policy-section">
        <h2>1.1 Introduction</h2>
        <p>
          Joy Africana Luxury is a fashion and clothing business registered in
          Nigeria. We serve customers in Nigeria and internationally. All orders
          are dispatched from Nigeria. Customers can choose to have their
          purchases delivered directly to their doorstep or place orders online
          and collect them from our physical shop. We aim to deliver orders
          within the estimated delivery periods stated in this policy.
        </p>
      </section>

      <section className="policy-section">
        <h2>1.2 Order Processing</h2>
        <p>
          Orders are processed after successful payment has been received and
          confirmed. Processing may take longer during weekends, public
          holidays, promotional periods or periods of high order volume.
        </p>
      </section>

      <section className="policy-section">
        <h2>1.3 Delivery Timeframes</h2>
        <p>
          <strong>Within Nigeria:</strong> Abuja: Within 24 hours. Other
          Nigerian states: 3–5 working days.
        </p>
        <p style={{ marginTop: '8px' }}>
          <strong>International Delivery:</strong> International destinations:
          5–12 working days. International orders are dispatched from Nigeria.
          Delivery estimates may vary depending on the destination, courier
          service, customs clearance and other circumstances outside our
          control. These timeframes are estimates and are not guaranteed
          delivery appointments.
        </p>
      </section>

      <section className="policy-section">
        <h2>1.4 Delivery and Shop Collection Options</h2>
        <p>
          <strong>A. Doorstep Delivery:</strong> Customers can choose to have
          their orders delivered directly to their preferred delivery address.
          Doorstep delivery is available for domestic and international orders,
          subject to the delivery destinations and shipping arrangements
          available at checkout. Customers are responsible for providing
          accurate delivery information to ensure successful delivery.
        </p>
        <p style={{ marginTop: '10px' }}>
          <strong>B. Online Order and Shop Collection:</strong> Customers can
          also place orders directly through our website and choose to collect
          their purchases from our physical shop at{' '}
          <strong>
            Joy Africana Luxury, Mercigold Plaza, opposite Jedo Housing Estate,
            Lugbe, Airport Road, Abuja, Nigeria
          </strong>
          . Customers selecting this option will receive relevant collection
          information and instructions after their orders have been confirmed
          and are ready for collection. Customers should provide their order
          confirmation or other required order details when collecting their
          purchases. Shop collection is subject to confirmation that the order
          is ready and the shop’s collection arrangements.
        </p>
      </section>

      <section className="policy-section">
        <h2>1.5 Shipping Fees</h2>
        <p>
          Shipping fees may vary depending on delivery destination, package
          weight and dimensions, courier or delivery service, and international
          shipping requirements. Applicable shipping charges will be
          communicated or displayed before payment is completed. Any applicable
          charges for shop collection will be communicated to customers before
          they complete their orders.
        </p>
      </section>

      <section className="policy-section">
        <h2>1.6 Order Tracking</h2>
        <p>
          Customers receiving doorstep delivery will receive a tracking number
          for their orders. Tracking information can be used to monitor delivery
          progress through the relevant courier’s tracking service.
        </p>
      </section>

      <section className="policy-section">
        <h2>1.7 Customs Duties and Import Taxes</h2>
        <p>
          International orders may be subject to customs duties, import taxes
          and other charges imposed by the destination country. Unless otherwise
          agreed or required by applicable law, these charges are the customer’s
          responsibility.
        </p>
      </section>

      <section className="policy-section">
        <h2>1.8 Delivery Information</h2>
        <p>
          Customers are responsible for providing accurate delivery details,
          including their full name, telephone number, delivery address and any
          other information required to complete delivery. Joy Africana Luxury
          cannot be responsible for delivery problems resulting from incorrect or
          incomplete information supplied by the customer, subject to applicable
          law.
        </p>
      </section>

      <section className="policy-section">
        <h2>1.9 Delayed, Lost or Damaged Deliveries</h2>
        <p>
          If an order is delayed, appears to be lost or arrives damaged,
          customers should contact us with their order number and relevant
          evidence. We will investigate the matter with the relevant courier and
          work towards an appropriate resolution in accordance with applicable
          consumer protection laws.
        </p>
      </section>

      <section className="policy-section">
        <h2>1.10 Contact</h2>
        <div className="policy-callout">
          <p>
            <strong>Business:</strong> Joy Africana Luxury
          </p>
          <p>
            <strong>Contact:</strong> @joyafricanaluxury
          </p>
          <p>
            <strong>WhatsApp:</strong> +234 811 903 8735
          </p>
          <p>
            <strong>Shop Address:</strong> Mercigold Plaza, opposite Jedo Housing
            Estate, Lugbe, Airport Road, Abuja, Nigeria
          </p>
        </div>
      </section>
    </PolicyLayout>
  );
}

export default ShippingPolicy;
