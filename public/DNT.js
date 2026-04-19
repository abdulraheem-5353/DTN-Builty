const API_URL = "https://dtn-builty.onrender.com/api";


/* ===============================
   SINGLE ROW INIT
================================ */
document.addEventListener("DOMContentLoaded", () => {
  const itemsBody = document.getElementById("itemsBody");

  if (itemsBody && itemsBody.children.length === 0) {
    const tr = document.createElement("tr");
    tr.innerHTML = `
      <td><input type="text" class="table-input"></td>
      <td><input type="text" class="table-input"></td>
      <td><input type="text" class="table-input"></td>
    `;
    itemsBody.appendChild(tr);
  }


});



// Auto-increment Builty Number
function initBuiltyNo() {
  const lastNo = localStorage.getItem('lastBuiltyNo');
  if (lastNo) {
    document.getElementById('builtyNo').value = parseInt(lastNo) + 1;
  } else {
    document.getElementById('builtyNo').value = 1;
  }
}

// Page load hote hi call karo
window.addEventListener('DOMContentLoaded', initBuiltyNo);

/* ===============================
   COLLECT DATA
================================ */
function collectFormData() {
  const tableData = [];

  document.querySelectorAll("#itemsBody tr").forEach((row) => {
    const inputs = row.querySelectorAll("input");

    if (inputs.length === 3) {
      tableData.push({
        rent: inputs[0].value || "",
        qty: inputs[1].value || "",
        desc: inputs[2].value || "",
      });
    }
  });

  return {
    sale_order_no: document.getElementById("saleOrderNo")?.value || "",
    builty_no: document.getElementById("builtyNo")?.value || "",
    cnic_no: document.getElementById("cnicNo")?.value || "",
    date: document.getElementById("tarikh")?.value || "",
    driver_mobile: document.getElementById("driverMobile")?.value || "",
    driver_name: document.getElementById("driverName")?.value || "",
    gaari_no: document.getElementById("gaariNo")?.value || "",
    sender: document.getElementById("sender")?.value || "",
    receiver: document.getElementById("receiver")?.value || "",
    table_data: tableData,
  };
}

/* ===============================
   SAVE BUILTY
================================ */
async function saveBuilty() {
  const data = collectFormData();

  if (!data.builty_no.trim()) {
    alert("⚠️ بلٹی نمبر ضرور بھریں!");
    return;
  }

  if (!data.date) {
    alert("⚠️ تاریخ ضرور بھریں!");
    return;
  }

  try {
    const res = await fetch(`${API_URL}/save-builty`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    });

    const result = await res.json();

    if (res.ok) {
      // LocalStorage update karo
      const builtyNo = document.getElementById('builtyNo').value;
      localStorage.setItem('lastBuiltyNo', builtyNo);

      // Builty ki image download karo
      const element = document.getElementById('builtyForm');
      html2canvas(element, {
        scale: 2,
        useCORS: true,
        allowTaint: true,
        backgroundColor: '#ffffff'
      }).then(canvas => {
        const link = document.createElement('a');
        link.download = `Builty-${builtyNo}.png`;
        link.href = canvas.toDataURL('image/png');
        link.click();
      });

      alert("✅ Builty Saved! Image bhi download ho rahi hai...");
      clearForm();
      loadAllBuiltys();
    } else {
      alert("❌ " + (result.error || "Save failed"));
    }
  } catch (err) {
    console.error("Save Error:", err);
    alert("❌ Server se connection nahi ho raha. Server chalu hai?");
  }
}
/* ===============================
   SEARCH BY DATE
================================ */
async function searchBuilty() {
  const date = document.getElementById("searchDate").value;

  if (!date) {
    alert("⚠️ تاریخ منتخب کریں");
    return;
  }

  try {
    const res = await fetch(`${API_URL}/search?date=${date}`);

    if (!res.ok) {
      const errData = await res.json();
      throw new Error(errData.error || "Search failed");
    }

    const data = await res.json();
    renderResults(data);

  } catch (err) {
    console.error("Search Error:", err);
    alert("❌ Search Error: " + err.message + "\n\nServer chalu hai?");
  }
}

/* ===============================
   LOAD ALL BUILTYS
================================ */
async function loadAllBuiltys() {
  try {
    const res = await fetch(`${API_URL}/all-builty`);

    if (!res.ok) {
      const errData = await res.json();
      throw new Error(errData.error || "Load failed");
    }

    const data = await res.json();
    renderResults(data);

  } catch (err) {
    console.error("Load Error:", err);
    const div = document.getElementById("result");
    div.innerHTML = `<p style="color:red; margin:15px;">❌ Data load nahi hua: ${err.message}<br>Server chalu hai?</p>`;
  }
}

/* ===============================
   DELETE BUILTY
================================ */
async function deleteBuilty(id) {
  if (!confirm("کیا آپ یہ بلٹی ڈیلیٹ کرنا چاہتے ہیں؟")) return;

  try {
    const res = await fetch(`${API_URL}/builty/${id}`, {
      method: "DELETE",
    });

    if (res.ok) {
      loadAllBuiltys();
    } else {
      alert("❌ Delete nahi hua");
    }
  } catch (err) {
    console.error("Delete Error:", err);
    alert("❌ Delete Error: Server se connection nahi");
  }
}

/* ===============================
   CLEAR FORM
================================ */
function clearForm() {
  // Builty number pehle save karo
  const currentNo = document.getElementById('builtyNo').value;

  // Sari input fields clear karo
  const inputs = document.querySelectorAll("#builtyForm input");
  inputs.forEach((input) => {
    input.value = "";
  });

  // Table body reset karo — sirf ek khali row rakho
  const itemsBody = document.getElementById("itemsBody");
  itemsBody.innerHTML = "";

  const tr = document.createElement("tr");
  tr.innerHTML = `
    <td><input type="text" class="table-input"></td>
    <td><input type="text" class="table-input"></td>
    <td><input type="text" class="table-input"></td>
  `;
  itemsBody.appendChild(tr);

  // Next builty number set karo
  const nextNo = parseInt(currentNo) || 0;
  document.getElementById('builtyNo').value = nextNo + 1;
  localStorage.setItem('lastBuiltyNo', nextNo);
}

/* ===============================
   RENDER RESULTS
================================ */
function renderResults(data) {
  const div = document.getElementById("result");
  div.innerHTML = "";

  div.style.display = "grid";
  div.style.gridTemplateColumns = "repeat(5, 1fr)";
  div.style.gap = "10px";
  div.style.padding = "10px";

  if (!data || data.length === 0) {
    div.innerHTML = "<p style='margin:15px;'>کوئی ریکارڈ نہیں ملا ❌</p>";
    return;
  }

  data.forEach((b) => {
    const card = document.createElement("div");
    card.style.border = "2px solid black";
    card.style.margin = "15px";
    card.style.padding = "15px";
    card.style.maxWidth = "780px";
    card.style.borderRadius = "6px";

    let tableHTML = "";

    if (b.table_data) {
      // Supabase JSONB already parsed hota hai, string ho to parse karo
      const table = typeof b.table_data === "string"
        ? JSON.parse(b.table_data)
        : b.table_data;

      if (Array.isArray(table) && table.length > 0) {
        tableHTML = `
          <table border="1" width="100%" style="border-collapse:collapse; margin-top:8px;">
            <tr style="background:#f0f0f0;">
              <th style="padding:6px;">Rent</th>
              <th style="padding:6px;">Qty</th>
              <th style="padding:6px;">Description</th>
            </tr>
            ${table.map(row => `
              <tr>
                <td style="padding:5px; text-align:center;">${row.rent || "-"}</td>
                <td style="padding:5px; text-align:center;">${row.qty || "-"}</td>
                <td style="padding:5px; text-align:center;">${row.desc || "-"}</td>
              </tr>
            `).join("")}
          </table>
        `;
      }
    }

    // Date format theek karo
    const dateDisplay = b.date ? b.date.split("T")[0] : "-";

    card.innerHTML = `
      <h2 style="color:#cc0000; margin-bottom:10px;">📄 Builty # ${b.builty_no || "-"}</h2>
      <p><b>📅 Date:</b> ${dateDisplay}</p>
      <p><b>🔢 Sale Order No:</b> ${b.sale_order_no || "-"}</p>
      <p><b>🪪 CNIC:</b> ${b.cnic_no || "-"}</p>
      <p><b>🚛 Gaari No:</b> ${b.gaari_no || "-"}</p>
      <p><b>👤 Driver:</b> ${b.driver_name || "-"}</p>
      <p><b>📱 Mobile:</b> ${b.driver_mobile || "-"}</p>
      <p><b>📦 Sender:</b> ${b.sender || "-"}</p>
      <p><b>📥 Receiver:</b> ${b.receiver || "-"}</p>
      <h4 style="margin-top:10px;">📋 Items Detail</h4>
      ${tableHTML || "<p>کوئی آئٹم نہیں</p>"}
      <br>
      <button 
        onclick="deleteBuilty('${b.id}')" 
        style="background:#cc0000; color:white; border:none; padding:8px 18px; border-radius:4px; cursor:pointer; font-size:14px;">
        🗑 Delete
      </button>
      <hr style="margin-top:12px;">
    `;

    div.appendChild(card);
  });
}