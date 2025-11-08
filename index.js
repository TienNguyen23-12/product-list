let nameInput = document.querySelector("#product-name");
let priceInput = document.querySelector("#product-price");
let addInput = document.querySelector("#add-btn");
let searchInput = document.querySelector("#search");
let searchButton = document.querySelector("#search-btn");
let list = document.querySelector("#product-list");
let openButton = document.querySelector("#open-product");
let closeButton = document.querySelector(".close");
let productTab = document.querySelector("#product-tab");

openButton.addEventListener("click", function (e) {
  productTab.style.display = "flex";
});

closeButton.addEventListener("click", function (e) {
  productTab.style.display = "none";
});

addInput.addEventListener("click", function (e) {
  if (nameInput.value.length == 0) {
    alert("Vui lòng nhập tên!");
    return;
  }

  if (priceInput.value <= 0) {
    alert("Vui lòng nhập giá!");
    return;
  }

  const li = document.createElement("li");
  li.innerHTML = `<span>Sản phẩm: ${nameInput.value} - ${priceInput.value}VND</span>
    <div>
        <button class="buy" style="background-color: green;">Mua</button>
        <button class="delete" style="background-color: red;">Xóa</button>
    </div>`;
  list.appendChild(li);
  nameInput.value = "";
  priceInput.value = "";
});

list.addEventListener("click", function (e) {
  if (e.target.classList.contains("buy")) {
    const li = e.target.closest("li");
    li.style.backgroundColor = "green";
    li.style.color = "white";
    e.target.remove();
  }

  if (e.target.classList.contains("delete")) {
    e.target.closest("li").remove();
  }
});

searchButton.addEventListener("click", function (e) {
  const keyword = searchInput.value.trim().toLowerCase();
  const items = document.querySelectorAll("#product-list li");

  items.forEach((item) => {
    const text = item.textContent.toLowerCase();

    const name = text.replace("sản phẩm:", "").split(" - ")[0].trim();
    if (name.includes(keyword)) {
      item.style.display = "flex";
    } else {
      item.style.display = "none";
    }
  });
});
