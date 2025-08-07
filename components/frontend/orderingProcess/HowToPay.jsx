export default function HowToPay() {
  return (
    <div>
      <h2 className="text-2xl font-bold mb-4">How to Pay for your order</h2>

      <ul className="space-y-4 text-gray-500 list-disc list-inside dark:text-gray-400">
        <li>
          <span className="font-bold">VODACOM: M PESA</span>
          <ol className="ps-5 mt-2 space-y-1 list-decimal list-inside">
            <li>*150*00#</li>
            <li>4,Lipa kwa M-Pesa</li>
            <li>1,Lipa kwa simu</li>
            <li>Ingiza lipa namba</li>
            <li>1,M-Pesa</li>
            <li>Weka lipa namba: 36 71 59 40</li>
            <li>Weka Kiasi. eg: 20,000</li>
            <li>Ingiza namba ya siri: ****</li>
            <li>1,Thibitisha LIPA RAYMOND JESTONE MAKUKA</li>
          </ol>
        </li>
        <li>
          <span className="font-bold"> FOR OTHER MOBILE OPERATORS: </span>
          <ol className="ps-5 mt-2 space-y-1 list-decimal list-inside">
            <li>
              <b>lipa namba : </b> 36 71 59 40
            </li>
            <li>
              {" "}
              <b> jina </b> LIPA RAYMOND JESTONE MAKUKA
            </li>
          </ol>

          <div className="mt-4 ml-4">
            <span className="font-bold"> AFTER PAYMENT: </span>
            <ol className="ps-5 mt-2 space-y-1 list-decimal list-inside">
              <p>
                Your payment will be confirmed from 1 to 15 minutes, please
                check the status of your order continuously through your orders
                page.If order status is 'approved', your payments are received
              </p>
            </ol>
          </div>
        </li>
      </ul>
    </div>
  );
}
