
// HTML 요소 가져오기
const imageInput = document.getElementById("imageInput");
const uploadButton = document.getElementById("uploadButton");
const previewImage = document.getElementById("previewImage");
const uploadContent = document.getElementById("uploadContent");
const searchButton = document.getElementById("searchButton");
const productList = document.getElementById("productList");
const statusMessage = document.getElementById("statusMessage");

// 테스트용 상품 데이터
// 실제 쇼핑몰에서 가져온 상품이 아닌 연습용 데이터입니다.
const products = [
  {
    name: "베이직 오버핏 후드티",
    category: "hoodie",
    shop: "핏스토어",
    price: 19900,
    shipping: 3000,
    image: "https://placehold.co/400x300/e5e7eb/172b4d?text=Hoodie+A",
    url: ""
  },
  {
    name: "데일리 블랙 후드티",
    category: "hoodie",
    shop: "스타일샵",
    price: 22000,
    shipping: 0,
    image: "https://placehold.co/400x300/dbeafe/172b4d?text=Hoodie+B",
    url: ""
  },
  {
    name: "캐주얼 맨투맨",
    category: "sweatshirt",
    shop: "패션마켓",
    price: 15900,
    shipping: 3000,
    image: "https://placehold.co/400x300/f3e8ff/172b4d?text=Sweatshirt",
    url: ""
  },
  {
    name: "베이직 흰색 반팔티",
    category: "tshirt",
    shop: "데일리웨어",
    price: 9900,
    shipping: 2500,
    image: "https://placehold.co/400x300/fef3c7/172b4d?text=T-Shirt",
    url: ""
  }
];

// 사진 업로드 버튼
uploadButton.addEventListener("click", () => {
  imageInput.click();
});

// 사진을 선택했을 때
imageInput.addEventListener("change", () => {
  const file = imageInput.files[0];

  if (!file) return;

  // 이미지 파일인지 확인
  if (!file.type.startsWith("image/")) {
    statusMessage.textContent = "이미지 파일을 선택해 주세요.";
    imageInput.value = "";
    return;
  }

  // 파일 크기 확인 (5MB 제한)
  if (file.size > 5 * 1024 * 1024) {
    statusMessage.textContent = "이미지는 5MB 이하로 선택해 주세요.";
    imageInput.value = "";
    return;
  }

  // 선택한 사진을 화면에 표시
  const imageURL = URL.createObjectURL(file);

  previewImage.src = imageURL;
  previewImage.style.display = "block";
  uploadContent.style.display = "none";

  searchButton.disabled = false;
  statusMessage.textContent = "사진 업로드가 완료되었습니다!";
});

// 상품 검색 버튼
searchButton.addEventListener("click", () => {
  if (!imageInput.files[0]) {
    statusMessage.textContent = "먼저 사진을 업로드해 주세요.";
    return;
  }

  statusMessage.textContent = "상품을 검색하고 있습니다...";

  // 실제 AI 검색이 아닌 테스트 상품 데이터 검색
  setTimeout(() => {
    showProducts(products);
    statusMessage.textContent =
      "테스트 상품 검색이 완료되었습니다!";
    
    document.getElementById("results").scrollIntoView({
      behavior: "smooth"
    });
  }, 700);
});

// 검색 결과 표시
function showProducts(items) {
  // 배송비 포함 최종 가격이 저렴한 순서로 정렬
  const sortedProducts = [...items].sort((a, b) => {
    return (a.price + a.shipping) -
           (b.price + b.shipping);
  });

  productList.innerHTML = "";

  sortedProducts.forEach((product, index) => {
    const totalPrice = product.price + product.shipping;

    const card = document.createElement("article");
    card.className = "product-card";

    const image = document.createElement("img");
    image.src = product.image;
    image.alt = product.name;

    const name = document.createElement("h3");
    name.textContent = product.name;

    const shop = document.createElement("p");
    shop.className = "shop-name";
    shop.textContent = product.shop;

    const price = document.createElement("p");
    price.className = "price";
    price.textContent =
      product.price.toLocaleString("ko-KR") + "원";

    const shipping = document.createElement("p");
    shipping.className = "shipping";
    shipping.textContent =
      product.shipping === 0
        ? "배송비 무료"
        : "배송비 " +
          product.shipping.toLocaleString("ko-KR") + "원";

    const total = document.createElement("p");
    total.className = "total-price";
    total.textContent =
      "최종 금액: " +
      totalPrice.toLocaleString("ko-KR") + "원";

    const button = document.createElement("a");
    button.className = "buy-button";

    // 실제 구매 URL이 등록된 경우에만 링크 제공
    if (product.url) {
      button.href = product.url;
      button.target = "_blank";
      button.rel = "noopener noreferrer";
      button.textContent = "쇼핑몰 방문하기";
    } else {
      button.href = "#";
      button.textContent = "구매 링크 준비 중";
      button.addEventListener("click", (event) => {
        event.preventDefault();
        alert("현재 테스트용 상품이므로 실제 구매 링크는 없습니다.");
      });
    }

    // 가장 저렴한 상품 표시
    if (index === 0) {
      const badge = document.createElement("span");
      badge.textContent = "최저가";
      badge.style.color = "#16a34a";
      badge.style.fontWeight = "bold";
      card.appendChild(badge);
    }

    card.append(
      image,
      name,
      shop,
      price,
      shipping,
      total,
      button
    );

    productList.appendChild(card);
  });
}
