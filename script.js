// 텍스트 작성과 삭제 즉시 실행 함수
(function(){
  const h1El = document.querySelector(".text-box h1");
  const txtArr = ['언제나 소통하고 노력하는', '세심하고 꼼꼼하게 일하는', '조금씩 발전하며 나아가는', '항상 배우고 성장하고 싶은', '센스 있게 디자인 하고 싶은'];
  let index = 0;
  let currentTxt = txtArr[0].split("");
  function writeTxt(){
    h1El.textContent += currentTxt.shift();
    if(currentTxt.length !== 0){
      setTimeout(writeTxt, Math.floor(Math.random() * 100 ));
    }else{
      currentTxt = h1El.textContent.split("");setTimeout(deleteTxt, 3000);
    }
  }
  function deleteTxt(){
    currentTxt.pop();
    h1El.textContent = currentTxt.join("");
    if(currentTxt.length !== 0){
      setTimeout(deleteTxt, Math.floor(Math.random() * 100));
    }else{
      index = (index + 1) % txtArr.length;
      currentTxt = txtArr[index].split("");
      writeTxt();
    }
  }
  writeTxt();

})();

// 수직 스크롤 하면 header에 active 클래스 추가 및 삭제
(function(){
  const headerEl = document.querySelector("header");
window.addEventListener("scroll", function(){
  requestAnimationFrame(scrollCheck);
  // 웹브라우저 감당 가능 범위 내에서
});

function scrollCheck(){
  if(window.scrollY > 0){
    headerEl.classList.add('active');
  }else{
    headerEl.classList.remove('active');
  }
}
})();

// 애니메이션 스크롤
(function(){
  const animationMove = function(selector){
  const target = document.querySelector(selector);
  const browserScrollY = window.pageYOffset;
  const targetScrollY = target.getBoundingClientRect().top + browserScrollY;

  window.scrollTo({top: targetScrollY, behavior:'smooth'});
}

const scrollMoveEl = document.querySelectorAll("[data-animation-scroll='true']");
for(let i = 0; i < scrollMoveEl.length; i++){
  scrollMoveEl[i].addEventListener("click", function(e){
    animationMove(this.dataset.target);
  });
}
})();
