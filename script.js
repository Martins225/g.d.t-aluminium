// Replace this number with GDT UNIQUE ROOF AND DOORS' real WhatsApp number.
// Use international format without +, spaces or leading zero. Example: 2348012345678
const GDT_WHATSAPP = "234XXXXXXXXXX";

function whatsappUrl(product="", phone=GDT_WHATSAPP) {
  const msg = product
    ? `Hello GDT UNIQUE ROOF AND DOORS, I am interested in ${product}. Please send me the current price, available colours/designs and availability.`
    : `Hello GDT UNIQUE ROOF AND DOORS, I would like to make an enquiry about your roofing and doors.`;
  return `https://wa.me/${phone}?text=${encodeURIComponent(msg)}`;
}
document.querySelectorAll("[data-wa]").forEach(link => {
  const product = link.dataset.product || "";
  link.href = whatsappUrl(product, link.dataset.waNumber || GDT_WHATSAPP);
  link.target = "_blank";
  link.rel = "noopener";
});
const menuBtn=document.querySelector(".menu-btn"), nav=document.querySelector(".nav");
if(menuBtn&&nav) menuBtn.addEventListener("click",()=>nav.classList.toggle("open"));
