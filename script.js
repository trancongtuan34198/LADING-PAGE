const form = document.querySelector("#consultForm");
const note = document.querySelector("#formNote");

form?.addEventListener("submit", (event) => {
  event.preventDefault();

  const formData = new FormData(form);
  const name = String(formData.get("name") || "").trim();
  const phone = String(formData.get("phone") || "").trim();

  if (!name || !phone) {
    note.textContent = "Vui lòng để lại tên và số điện thoại để Gili Linen tư vấn.";
    return;
  }

  note.textContent = "Cảm ơn bạn. Gili Linen đã ghi nhận thông tin tư vấn.";
  form.reset();
});
