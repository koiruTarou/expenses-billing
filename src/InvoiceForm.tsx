import { useState } from "react";

function InvoiceForm() {
  const [price, setPrice] = useState("");
  const [response, setResponse] = useState("");

  const handleSubmit = async (e: { preventDefault: () => void; }) => {
    e.preventDefault();

    try {
      // API Gatewayのエンドポイントを呼び出す
      const res = await fetch("https://your-api-gateway-endpoint/start", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ price: Number(price) })
      });

      // Lambda → Step Functionsから返ってきた結果を受け取る
      const data = await res.json();
      setResponse(data.message || "リクエスト送信完了");
    } catch (err) {
      console.error(err);
      setResponse("エラーが発生しました");
    }
  };

  return (
    <div style={{ padding: "20px", fontFamily: "sans-serif" }}>
      <h2>請求金額入力フォーム</h2>
      <form onSubmit={handleSubmit}>
        <label>
          請求金額（円）:
          <input
            type="number"
            value={price}
            onChange={(e) => setPrice(e.target.value)}
            style={{ marginLeft: "10px" }}
          />
        </label>
        <button type="submit" style={{ marginLeft: "10px" }}>
          送信
        </button>
      </form>

      {response && (
        <p style={{ marginTop: "20px", color: "blue" }}>
          サーバー応答: {response}
        </p>
      )}
    </div>
  );
}

export default InvoiceForm;