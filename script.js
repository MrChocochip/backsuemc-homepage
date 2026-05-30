// 모달 관련 변수
const modal = document.getElementById('modal');
const modalImg = document.getElementById('modal-img');
const caption = document.getElementById('caption');
const closeBtn = document.querySelector('.close');
const prevBtn = document.querySelector('.prev');
const nextBtn = document.querySelector('.next');

let currentIndex = 0;
let currentImages = [];
let draggedItem = null;

// 모달 업데이트
function updateModal(index) {
  modal.style.display = "block";
  modalImg.src = currentImages[index].querySelector('img').src;
  caption.innerHTML = currentImages[index].querySelector('img').alt;
  currentIndex = index;
}

// 갤러리 초기화 (이미지 클릭 이벤트 등록)
function initGallery() {
  const allImages = document.querySelectorAll('.img-wrapper img');
  allImages.forEach(img => {
    img.onclick = () => {
      const parentGallery = img.closest('.gallery');
      currentImages = parentGallery.querySelectorAll('.img-wrapper');
      currentIndex = Array.from(currentImages).findIndex(w => w.querySelector('img') === img);
      updateModal(currentIndex);
    };
  });
}

// 모달 닫기
closeBtn.onclick = () => modal.style.display = "none";

// 이전/다음 버튼
prevBtn.onclick = () => {
  currentIndex = (currentIndex - 1 + currentImages.length) % currentImages.length;
  updateModal(currentIndex);
};

nextBtn.onclick = () => {
  currentIndex = (currentIndex + 1) % currentImages.length;
  updateModal(currentIndex);
};

// 카테고리 전환
function showCategory(categoryId) {
  const categories = document.querySelectorAll('.category');
  categories.forEach(cat => cat.style.display = 'none');
  document.getElementById(categoryId).style.display = 'flex';
}

// 카테고리 추가
function addCategory() {
  const name = document.getElementById('newCategoryName').value.trim();
  if (!name) return alert("카테고리 이름을 입력하세요!");

  // 새로운 카테고리 div 생성
  const newDiv = document.createElement('div');
  newDiv.id = name;
  newDiv.className = 'gallery category';
  newDiv.style.display = 'none';
  newDiv.innerHTML = `
    <h3>${name}</h3>
    <button class="category-close" onclick="deleteCategory('${name}')">❌</button>
    <div class="images" ondragover="allowDrop(event)" ondrop="dropImage(event, '${name}')"></div>
    <input type="file" accept="image/*" onchange="addImage('${name}', this)">
  `;
  document.body.appendChild(newDiv);

  // 카테고리 버튼 추가
  const btnContainer = document.querySelector('.category-buttons');
  const newBtn = document.createElement('button');
  newBtn.textContent = name;
  newBtn.onclick = () => showCategory(name);
  btnContainer.appendChild(newBtn);

  document.getElementById('newCategoryName').value = "";
}

// 사진 추가
function addImage(categoryId, input) {
  const file = input.files[0];
  if (!file) return;

  const reader = new FileReader();
  reader.onload = function(e) {
    const imgWrapper = document.createElement('div');
    imgWrapper.className = "img-wrapper";
    imgWrapper.draggable = true;
    imgWrapper.ondragstart = dragImage;

    const img = document.createElement('img');
    img.src = e.target.result;
    img.alt = file.name;

    // 삭제 버튼
    const delBtn = document.createElement('button');
    delBtn.textContent = "❌";
    delBtn.className = "delete-btn";
    delBtn.onclick = () => imgWrapper.remove();

    imgWrapper.appendChild(img);
    imgWrapper.appendChild(delBtn);

    document.querySelector(`#${categoryId} .images`).appendChild(imgWrapper);

    // 새로 추가된 이미지에도 모달 기능 적용
    initGallery();
  };
  reader.readAsDataURL(file);
  input.value = "";
}

// 카테고리 삭제
function deleteCategory(categoryId) {
  if (!confirm(`${categoryId} 카테고리를 삭제하시겠습니까?`)) return;

  // 카테고리 div 삭제
  const categoryDiv = document.getElementById(categoryId);
  if (categoryDiv) categoryDiv.remove();

  // 버튼 삭제
  const btnContainer = document.querySelector('.category-buttons');
  const buttons = btnContainer.querySelectorAll('button');
  buttons.forEach(btn => {
    if (btn.textContent === categoryId) {
      btn.remove();
    }
  });
}

// 드래그 앤 드롭 기능
function dragImage(event) {
  draggedItem = event.target.parentElement; // img-wrapper
}

function allowDrop(event) {
  event.preventDefault();
}

function dropImage(event, categoryId) {
  event.preventDefault();
  const container = document.querySelector(`#${categoryId} .images`);
  if (draggedItem && container) {
    container.appendChild(draggedItem);
    draggedItem = null;
  }
}

// 페이지 로드 시 초기화
window.onload = () => {
  initGallery();
};
